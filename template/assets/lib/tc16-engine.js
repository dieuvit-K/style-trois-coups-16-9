/* tc16-engine.js : moteur du style Trois Coups 16:9 (1920x1080, 60 i/s, HyperFrames).
   Tout est une fonction pure du temps t : update(t) recalcule chaque image (rendu image par image sûr).
   Validé sur « Le Raconteur v3 » (2026-12-17). API dans SKILL.md. */
(function(){
const TC = window.TC = {};
const $ = TC.$ = s => document.querySelector(s);
const clamp = TC.clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const lerp = TC.lerp = (a,b,p) => a+(b-a)*p;
const E = TC.E = { lin:p=>p, o3:p=>1-Math.pow(1-p,3), i2:p=>p*p, io3:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
  expo:p=>p>=1?1:1-Math.pow(2,-10*p), ioq:p=>p<.5?16*p*p*p*p*p:1-Math.pow(-2*p+2,5)/2,
  back:p=>{const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2);} };
const prog = TC.prog = (t,a,b,e) => (e||E.lin)(clamp((t-a)/(b-a),0,1));
// courbe lisse monotone (Fritsch-Carlson) à travers des clés [[t,v],...] : caméras, positions
TC.curve = function(keys){
  const n = keys.length, xs = keys.map(k=>k[0]), ys = keys.map(k=>k[1]), d = [], m = new Array(n).fill(0);
  for (let i=0;i<n-1;i++) d.push((ys[i+1]-ys[i])/(xs[i+1]-xs[i]));
  for (let i=1;i<n-1;i++) m[i] = (d[i-1]*d[i] <= 0) ? 0 : 3*(xs[i+1]-xs[i-1]) / ((2*xs[i+1]-xs[i]-xs[i-1])/d[i-1] + (xs[i+1]+xs[i]-2*xs[i-1])/d[i]);
  return t => { if (t<=xs[0]) return ys[0]; if (t>=xs[n-1]) return ys[n-1]; let i=0; while (t>xs[i+1]) i++;
    const h=xs[i+1]-xs[i], s=(t-xs[i])/h, s2=s*s, s3=s2*s; return (2*s3-3*s2+1)*ys[i]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*ys[i+1]+(s3-s2)*h*m[i+1]; };
};
TC.el = (tag, cls, parent, style, html) => { const d = document.createElement(tag); if (cls) d.className = cls; if (style) d.style.cssText = style; if (html!=null) d.innerHTML = html; parent.appendChild(d); return d; };
TC.show = (e, o) => { e.style.opacity = o; e.style.visibility = o > 0.003 ? 'visible' : 'hidden'; return o > 0.003; };

/* ---- flou : directionnel (SVG) + profondeur de champ (blur) ---- */
const FIL = {};
function filt(id){ if (!FIL[id]) { let defs = $('#tc-defs'); if (!defs){ document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute"><defs id="tc-defs"></defs></svg>'); defs = $('#tc-defs'); }
  defs.insertAdjacentHTML('beforeend', `<filter id="f_${id}" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur id="g_${id}" stdDeviation="0 0"/></filter>`); FIL[id] = $('#g_'+id); } return FIL[id]; }
// dx : flou horizontal (px). RÈGLE : seulement pendant les transitions, jamais sur un texte en cours de lecture.
// iso : flou de profondeur (mise au point, objet loin). extra : autre filtre CSS.
TC.fx = function(e, id, dx, iso, extra){
  dx = clamp(Math.abs(dx||0),0,70); iso = Math.max(0, iso||0); let f = '';
  if (dx > 0.4){ filt(id).setAttribute('stdDeviation', dx.toFixed(2)+' '+(dx*0.06).toFixed(2)); f += `url(#f_${id}) `; }
  if (iso > 0.3) f += `blur(${iso.toFixed(2)}px) `;
  if (extra) f += extra;
  e.style.filter = f.trim() || 'none';
};
// vitesse d'une fonction de position (px par image à 60 i/s)
TC.vel = (f,t) => Math.abs(f(t) - f(t-1/60));

/* ---- texte mot à mot ----
   spec : "Une bonne vidéo, | c'est une [histoire]."  | = retour ligne, *mot* = clé (lavande vive),
   _mot_ = clé soulignée, [mot] = capsule lumineuse, ~ = espace dans un même mot (Le~Raconteur).
   times : une heure par mot (voix + décalage). o : {y, fs, left (mode travelling), lag}. */
const WORDS = TC.WORDS = [];
TC.phrase = function(parent, spec, times, o){
  const fs = o.fs || 92;
  const ph = TC.el('div','ph',parent,`top:${o.y}px;font-size:${fs}px;line-height:${fs*1.17}px;letter-spacing:${-fs*0.026}px;${o.left!=null?`left:${o.left}px;width:auto;`:''}`);
  let i = 0; const list = [];
  spec.split('|').forEach(line => {
    const ln = TC.el('span','ln',ph);
    line.trim().split(/\s+/).forEach((tok,k) => {
      let kind = '', txt = tok, tail = '';
      const m = tok.match(/^([\*_\[])(.+?)([\*_\]])([.,?!:;]*)$/); if (m){ kind = m[1]; txt = m[2]; tail = m[4]; }
      if (k) ln.appendChild(document.createTextNode(' '));
      const s = TC.el('span','w'+(kind==='['?' cap':''),ln,'',null); s.textContent = txt.replace(/~/g,' ');
      if (tail){ const p = document.createElement('span'); p.textContent = tail; s.appendChild(p); }
      const ul = kind === '_' ? TC.el('div','ul',s,'',null) : null;
      // ponctuation seule (« ? », « : ») : même heure que le mot d'avant, ne consomme pas d'heure
      const punct = !/[0-9A-Za-zÀ-ÿ]/.test(txt);
      if (!punct && times[i] == null) console.error('phrase: heure manquante pour', txt);
      const w = {s, ul, t: (punct ? (times[Math.max(0,i-1)]||0) : times[i++]) + (o.lag||0), key: !!kind};
      list.push(w); WORDS.push(w);
    });
  });
  if (i !== times.length) console.error('phrase: ', times.length, 'heures pour', i, 'mots :', spec);
  ph._words = list; return ph;
};
TC.wordFrame = function(t){
  for (const w of WORDS){
    const p = prog(t, w.t-0.04, w.t+0.3, E.expo), pc = prog(t, w.t+0.1, w.t+0.55, E.io3);
    if (p <= 0){ if (w.s.style.opacity !== '0') w.s.style.opacity = 0; continue; }
    w.s.style.opacity = p.toFixed(3);
    w.s.style.transform = p < 1 ? `translateY(${(14*(1-p)).toFixed(2)}px)` : 'none';
    w.s.style.filter = p < 0.98 ? `blur(${(11*(1-p)).toFixed(2)}px)` : 'none';
    const c0 = [125,134,216], c1 = w.key ? [168,180,255] : [241,243,248];
    w.s.style.color = `rgb(${c0.map((v,k)=>Math.round(lerp(v,c1[k],pc)))})`;
    if (w.ul) w.ul.style.transform = `scaleX(${prog(t,w.t+0.25,w.t+0.7,E.expo)})`;
  }
};
// sortie d'une phrase : monte, floute, disparaît (0,26 s)
TC.phExit = (ph, t, t0) => { const p = prog(t,t0,t0+0.26,E.i2); ph.style.opacity = 1-p; ph.style.transform = p>0 ? `translateY(${-18*p}px)` : 'none'; ph.style.filter = p>0.01 ? `blur(${14*p}px)` : 'none'; };

/* ---- travelling sur une longue phrase, puis recul (vue d'ensemble) ----
   world : div absolu (transform-origin 0 0) ; ph : phrase créée avec o.left=0, o.y=-110.
   o : {t0, tz (début du recul), dz (durée), width (largeur finale à l'écran), cy (centre y en gros plan),
        cy1 (centre y vue d'ensemble), x0 (x écran du 1er mot), right (bord droit du mot dit), layer (calque optionnel)}
   Le calque (cartes, puces) se dessine en coordonnées ÉCRAN de la vue d'ensemble ; en gros plan il est
   agrandi et flou (profondeur de champ). Retourne cam(t) -> {ox, oy, s, z}. */
TC.travel = function(world, ph, o){
  let L = null;
  function lay(){
    const W = ph.offsetWidth, H = ph.offsetHeight, sz = (o.width||1600) / W;
    const ox1 = 960 - W*sz/2, oy1 = (o.cy1||470) - (-110 + H/2)*sz;
    if (o.layer) o.layer.style.transform = `translate(${-ox1/sz}px,${-oy1/sz}px) scale(${1/sz})`;
    const x0 = o.x0 != null ? o.x0 : 300, R = o.right || 1480, cy = o.cy || 520;
    const w0 = ph._words[0].s, kx = [[o.t0, x0]], ky = [[o.t0, cy - (-110 + w0.offsetTop + w0.offsetHeight/2)]];
    ph._words.forEach(w => { kx.push([w.t + 0.3, Math.min(x0, R - (w.s.offsetLeft + w.s.offsetWidth))]);
      ky.push([w.t + 0.3, cy - (-110 + w.s.offsetTop + w.s.offsetHeight/2)]); });
    L = { sz, ox1, oy1, cx: TC.curve(kx), cy: TC.curve(ky) };
  }
  const cam = t => { if (!L) lay(); const z = prog(t, o.tz, o.tz + (o.dz||0.4), E.ioq);
    return { ox: lerp(L.cx(t), L.ox1, z), oy: lerp(L.cy(t), L.oy1, z), s: lerp(1, L.sz, z), z }; };
  cam.reset = () => { L = null; };
  cam.apply = t => { const c = cam(t); world.style.transform = `translate(${c.ox}px,${c.oy}px) scale(${c.s})`;
    if (o.layer){ o.layer.style.filter = `blur(${lerp(20, 0, prog(t,o.tz+0.05,o.tz+(o.dz||0.4)+0.05,E.o3)).toFixed(1)}px)`; } return c; };
  return cam;
};

/* ---- orbe de lumière (transition) : segments [{t0,t1,x0,y0,x1,y1,s0,s1,fade}] ---- */
TC.orb = function(e, t, segs){
  for (const g of segs){ const o = prog(t,g.t0,g.t0+0.1) * (1 - prog(t,g.t1-(g.fade||0.25),g.t1));
    if (o > 0){ TC.show(e,o); const p = prog(t,g.t0,g.t1-(g.fade||0.25),E.io3);
      e.style.transform = `translate(${lerp(g.x0,g.x1,p)}px,${lerp(g.y0,g.y1,p)}px) scale(${lerp(g.s0||.2,g.s1||1.2,p)})`;
      e.style.filter = `blur(${lerp(4,18,prog(t,g.t1-(g.fade||0.25),g.t1)).toFixed(1)}px)`; return; } }
  TC.show(e,0);
};

/* ---- décor unique éclairé (canvas) ---- */
let cx = null;
TC.bgInit = canvas => { cx = canvas.getContext('2d'); };
function glow(x,y,r,col){ const c = cx || document.querySelector('#bgc').getContext('2d'); const g = c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(1, col.replace(/[\d.]+\)\s*$/, '0)')); c.fillStyle = g; c.fillRect(x-r,y-r,2*r,2*r); }
TC.glow = (...a) => glow(...a);
const SPARK = [];
// gerbe d'étincelles déterministe (cartes qui tombent : down=true ; coche, puce : down=false)
TC.sparks = (x,y,t0,n,spread,down,seed) => { for (let k=0;k<n;k++){ const r = Math.sin(seed*91.7+k*12.9898)*43758.5453, u = r-Math.floor(r), r2 = Math.sin(seed*31.3+k*78.233)*12345.678, v = r2-Math.floor(r2);
  SPARK.push({x, y, t0: t0+u*0.15, vx:(u-.5)*spread, vy: down ? 120+260*v : -(120+260*v), g: down ? 520 : -30, life: 0.7+0.6*v, s: 1.5+2.5*u}); } };
function arc(t, a, base, head){
  cx.save(); cx.globalAlpha = a; const yAt = X => base - 150*Math.exp(-Math.pow((X-1150)/820,2));
  cx.lineWidth = 2.2; cx.strokeStyle = 'rgba(95,105,230,0.45)'; cx.beginPath(); for (let X=-20;X<=1940;X+=10){ const Y=yAt(X); X<0?cx.moveTo(X,Y):cx.lineTo(X,Y);} cx.stroke();
  cx.globalCompositeOperation = 'lighter';
  for (let pass=0; pass<2; pass++){ cx.lineWidth = pass ? 3.2 : 34; cx.shadowBlur = pass ? 18 : 60; cx.shadowColor = 'rgba(120,120,255,0.9)';
    for (let k=0;k<40;k++){ const X0 = head-620+k*15.5, X1 = X0+16, q = Math.pow(k/40,1.6); cx.strokeStyle = pass ? `rgba(200,205,255,${q})` : `rgba(115,95,255,${q*0.42})`; cx.beginPath(); cx.moveTo(X0,yAt(X0)); cx.lineTo(X1,yAt(X1)); cx.stroke(); } }
  cx.restore();
}
function waves(t, a, cy){
  cx.save(); cx.globalAlpha = a; cx.globalCompositeOperation = 'lighter'; cx.setLineDash([2.5,3.5]); cx.lineWidth = 2.4;
  for (let k=0;k<30;k++){ const ph = k*.37, A = 34+22*Math.sin(k*1.7), lam = 900+140*Math.sin(k*.9), sp = .55+.08*(k%5);
    cx.strokeStyle = `rgba(${115+(k%3)*14},${105+(k%4)*10},255,${0.34+0.14*((k*7)%3)})`; cx.beginPath();
    for (let X=-20;X<=1940;X+=8){ const Y = cy + A*Math.sin(2*Math.PI*X/lam+ph+t*sp*2.2) + 14*Math.sin(2*Math.PI*X/430-t*1.3+k); X<0?cx.moveTo(X,Y):cx.lineTo(X,Y); }
    cx.stroke(); }
  cx.setLineDash([]); glow(960, cy, 700, 'rgba(90,80,255,0.16)'); cx.restore();
}
function smoke(t, a, off){
  cx.save(); cx.globalAlpha = a; cx.lineWidth = 3;
  [250,720,1180,1560,1860].forEach((x0,k) => { const g = cx.createLinearGradient(0,-10,0,620); g.addColorStop(0,'rgba(125,175,240,0.85)'); g.addColorStop(1,'rgba(125,175,240,0)');
    cx.strokeStyle = g; cx.beginPath(); for (let Y=-20;Y<=640;Y+=8){ const X = x0 + off + 70*Math.sin(Y/150+t*.8+k*1.3) + 10*Math.sin(Y/60-t*1.1+k); Y<-10?cx.moveTo(X,Y):cx.lineTo(X,Y); } cx.stroke(); });
  cx.restore();
}
/* st = { gx, gy, gi : halo (position, intensité 0..1.2) ; arc:{a, base, head} ; waves:{a, y} ; smoke:{a, off} ; particles : alpha } */
TC.drawBG = function(t, st){
  cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
  const g0 = cx.createLinearGradient(0,0,0,1080); g0.addColorStop(0,'#070914'); g0.addColorStop(1,'#0b0f22'); cx.fillStyle = g0; cx.fillRect(0,0,1920,1080);
  const gi = st.gi == null ? 1 : st.gi;
  glow(st.gx, st.gy, 900, `rgba(40,58,168,${0.58*gi})`); glow(st.gx, st.gy+30, 420, `rgba(60,84,210,${0.40*gi})`);
  glow(260, 60, 900, 'rgba(36,44,112,0.36)'); glow(1760, 1000, 700, 'rgba(30,34,90,0.25)');
  if (st.arc && st.arc.a > 0.003) arc(t, st.arc.a, st.arc.base || 990, st.arc.head);
  if (st.waves && st.waves.a > 0.003) waves(t, st.waves.a, st.waves.y || 960);
  if (st.smoke && st.smoke.a > 0.003) smoke(t, st.smoke.a, st.smoke.off || 0);
  if (st.particles > 0.003){ cx.save(); cx.globalCompositeOperation = 'lighter';
    for (let k=0;k<40;k++){ const sx = ((k*397.13)%1920), sp = 30 + (k*37)%60, y = 1120 - ((t*sp + k*211) % 1250), r = 2 + (k%4)*1.6, a = st.particles*(0.15 + 0.25*((k*7)%3)/2);
      glow(sx + 30*Math.sin(t*0.5+k), y, r*6, `rgba(170,185,255,${a})`); } cx.restore(); }
  cx.save(); cx.globalCompositeOperation = 'lighter';
  for (const p of SPARK){ const dt = t - p.t0; if (dt < 0 || dt > p.life) continue; const a = 1 - dt/p.life;
    const x = p.x + p.vx*dt, y = p.y + p.vy*dt + 0.5*p.g*dt*dt;
    glow(x, y, p.s*5, `rgba(220,228,255,${0.9*a})`); cx.fillStyle = `rgba(255,255,255,${a})`; cx.fillRect(x-p.s/2, y-p.s*2, p.s, p.s*4); }
  cx.restore();
  const v = cx.createRadialGradient(960,540,520,960,540,1250); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,10,0.55)'); cx.fillStyle = v; cx.fillRect(0,0,1920,1080);
};

/* ---- icônes ---- */
TC.ICO = {
  check: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play: '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="#fff"/></svg>',
  zap: '<svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  wave: '<svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10"/></svg>',
  bell: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  star: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  clock: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  user: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  heart: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
  chart: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  msg: '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
};

/* ---- lancement : une seule timeline HyperFrames, update(t) à chaque image ---- */
TC.run = function(DUR, update, onFonts){
  const proxy = {t:0};
  const tl = gsap.timeline({ paused: true });
  tl.to(proxy, {t:DUR, duration:DUR, ease:'none', onUpdate:() => update(proxy.t)}, 0);
  window.__timelines = window.__timelines || {}; window.__timelines['main'] = tl;
  document.fonts && document.fonts.ready.then(() => { if (onFonts) onFonts(); update(proxy.t); });
  update(0);
  return tl;
};
})();

/* =====================================================================
   v2 (2026-12-17) : modules tirés de l'analyse de la référence 124 s
   (« Le pouvoir du motion design », voir references/analyse-reference-gemini.md)
   ===================================================================== */
(function(){
const TC = window.TC, {clamp, lerp, prog, E} = TC;

/* ---- 3 états de décor : nuit/soie noire, lavande, bleu roi (+ soie bleue) ----
   st.mix = {navy, silk, lav, royal} (poids 0..1, on passe d'un état à l'autre par un raccord, jamais sec)
   st.silkTint : 0 = soie noire, 1 = soie bleu nuit (scène ordinateur) */
let cx2 = null;
const glow = (...a) => TC.glow(...a);
function silk(t, tint){
  const c = cx2; const g = c.createLinearGradient(0,0,0,1080);
  g.addColorStop(0, tint ? '#020617' : '#020308'); g.addColorStop(1, tint ? '#071033' : '#0B0B13'); c.fillStyle = g; c.fillRect(0,0,1920,1080);
  if (tint) glow(1100, 520, 900, 'rgba(40,70,220,0.30)');
  c.save();
  for (let k=0;k<7;k++){
    const ph = t*0.09 + k*1.1, y0 = -380 + k*230, amp = 210 + 40*Math.sin(k*1.7), wdt = 150 + 40*Math.sin(k*2.3);
    const yA = X => y0 + X*0.32 + amp*Math.sin(X/520 + ph), yB = X => yA(X) + wdt + 50*Math.sin(X/300 + ph*1.3 + k);
    const band = new Path2D(); band.moveTo(-200, yA(-200));
    for (let X=-200; X<=2120; X+=30) band.lineTo(X, yA(X));
    for (let X=2120; X>=-200; X-=30) band.lineTo(X, yB(X));
    band.closePath();
    const gy = c.createLinearGradient(0, y0 - 100, 0, y0 + 700);
    gy.addColorStop(0, tint ? 'rgba(60,85,190,0.55)' : 'rgba(70,72,88,0.55)'); gy.addColorStop(0.5, tint ? 'rgba(14,24,70,0.8)' : 'rgba(16,16,24,0.85)'); gy.addColorStop(1, tint ? 'rgba(8,14,44,0.9)' : 'rgba(6,6,10,0.9)');
    c.filter = 'blur(3px)'; c.fillStyle = gy; c.fill(band);
    const rim = new Path2D(); rim.moveTo(-200, yA(-200)); for (let X=-200; X<=2120; X+=30) rim.lineTo(X, yA(X));
    c.filter = 'blur(1.2px)'; c.lineWidth = 2; c.strokeStyle = tint ? 'rgba(140,165,255,0.6)' : 'rgba(255,255,255,0.45)'; c.stroke(rim);
    c.filter = 'blur(12px)'; c.lineWidth = 22; c.strokeStyle = tint ? 'rgba(90,120,255,0.14)' : 'rgba(255,255,255,0.08)'; c.stroke(rim);
  }
  c.restore(); c.filter = 'none';
}
function lav(t){
  const c = cx2, g = c.createRadialGradient(960,540,100,960,540,1200); g.addColorStop(0,'#F3F5FA'); g.addColorStop(1,'#E6EBF5'); c.fillStyle = g; c.fillRect(0,0,1920,1080);
  glow(560+80*Math.sin(t*.2), 380, 640, 'rgba(220,227,248,0.9)'); glow(1450, 760+40*Math.sin(t*.25), 700, 'rgba(205,214,246,0.7)'); glow(960, 980, 900, 'rgba(255,255,255,0.6)');
}
function royal(t, streaks){
  const c = cx2, g = c.createRadialGradient(960,540,80,960,540,1150); g.addColorStop(0,'#2B3E99'); g.addColorStop(1,'#1B2B8A'); c.fillStyle = g; c.fillRect(0,0,1920,1080);
  glow(960, 540, 700, 'rgba(70,100,230,0.35)');
  if (streaks){ c.save(); c.globalCompositeOperation = 'lighter';
    for (let k=0;k<40;k++){ const y = (k*97.3)%1080, len = 160+(k*53)%420, sp = 700+(k*131)%800, x = 2300 - ((t*sp + k*733) % 2900);
      const gg = c.createLinearGradient(x,0,x+len,0); gg.addColorStop(0,'rgba(255,255,255,0)'); gg.addColorStop(1,`rgba(220,228,255,${0.06+0.08*((k*7)%3)})`);
      c.strokeStyle = gg; c.lineWidth = 1.5+(k%3); c.beginPath(); c.moveTo(x,y); c.lineTo(x+len,y); c.stroke(); } c.restore(); }
}
const drawV1 = TC.drawBG;
TC.drawBG = function(t, st){
  if (!st.mix) return drawV1(t, st);
  if (!cx2) cx2 = document.querySelector('#bgc').getContext('2d');
  const m = st.mix, L = [['navy',()=>drawV1(t, Object.assign({}, st, {mix:null}))],['silk',()=>silk(t, st.silkTint||0)],['lav',()=>lav(t)],['royal',()=>royal(t, st.streaks)]];
  let acc = 0; cx2.globalAlpha = 1;
  for (const [k,fn] of L){ const w = m[k]||0; if (w < 0.002) continue; acc += w; cx2.save(); cx2.globalAlpha = clamp(w/acc,0,1); fn(); cx2.restore(); }
  cx2.globalAlpha = 1;
};

/* ---- thèmes de texte : TC.phrase(..., {theme:'light'|'dark'|'royal'}) ---- */
const THEMES = { dark: [[125,134,216],[241,243,248],[168,180,255]], light: [[165,174,206],[11,19,43],[37,62,172]], royal: [[154,167,240],[255,255,255],[255,255,255]] };
const phraseV1 = TC.phrase;
TC.phrase = function(parent, spec, times, o){ const ph = phraseV1(parent, spec, times, o); const th = THEMES[o.theme||'dark']; ph._words.forEach(w => { w.c0 = th[0]; w.c1 = w.key ? th[2] : th[1]; }); if (o.theme) ph.classList.add('th-'+o.theme); return ph; };
TC.wordFrame = function(t){
  for (const w of TC.WORDS){
    const p = prog(t, w.t-0.04, w.t+0.3, E.expo), pc = prog(t, w.t+0.1, w.t+0.55, E.io3);
    if (p <= 0){ if (w.s.style.opacity !== '0') w.s.style.opacity = 0; continue; }
    w.s.style.opacity = p.toFixed(3);
    w.s.style.transform = p < 1 ? `translateY(${(12*(1-p)).toFixed(2)}px)` : 'none';
    w.s.style.filter = p < 0.98 ? `blur(${(10*(1-p)).toFixed(2)}px)` : 'none';
    const c0 = w.c0 || [125,134,216], c1 = w.c1 || (w.key ? [168,180,255] : [241,243,248]);
    w.s.style.color = `rgb(${c0.map((v,k)=>Math.round(lerp(v,c1[k],pc)))})`;
    if (w.ul) w.ul.style.transform = `scaleX(${prog(t,w.t+0.25,w.t+0.7,E.o3)})`;
  }
};
// sortie « rétrécit + flou » (0,2 s) : alternative à phExit
TC.phShrink = (ph, t, t0) => { const p = prog(t,t0,t0+0.2,E.i2); ph.style.opacity = 1-p; ph.style.transform = p>0 ? `scale(${1-0.06*p})` : 'none'; ph.style.filter = p>0.01 ? `blur(${12*p}px)` : 'none'; };

/* ---- texte tapé avec curseur (35 à 50 ms par lettre) ---- */
TC.typer = function(el, text, t0, msPerChar){
  el.innerHTML = '<span class="tx"></span><span class="caret"></span>'; const tx = el.firstChild, ca = el.lastChild, d = (msPerChar||42)/1000;
  return t => { const n = clamp(Math.floor((t - t0)/d), 0, text.length); const s = text.slice(0, n); if (tx.textContent !== s) tx.textContent = s;
    const typing = t >= t0 - 0.2 && t <= t0 + text.length*d + 0.15; ca.style.opacity = t < t0 - 0.6 ? 0 : (typing ? 1 : (Math.floor(t/0.5)%2 ? 0 : 1)); return n; };
};

/* ---- compteur à rouleaux (odomètre) ---- */
TC.odometer = function(el, digits, fs){
  el.classList.add('odo'); el.innerHTML = ''; const cols = [];
  for (let i=0;i<digits;i++){ const c = TC.el('span','odc',el,`height:${fs*1.1}px;width:${fs*0.62}px`,null); const s = TC.el('span','ods',c,'',null);
    s.innerHTML = '0123456789'.split('').concat(['0']).map(d=>`<span style="height:${fs*1.1}px;line-height:${fs*1.1}px">${d}</span>`).join(''); cols.push(s); }
  let last = 0;
  return (v) => { const sp = Math.abs(v - last); last = v;
    cols.forEach((s,i) => { const p = digits-1-i, q = v/Math.pow(10,p); let pos = Math.floor(q)%10;
      if (p === 0) pos += q - Math.floor(q); else { const low = v % Math.pow(10,p), top = Math.pow(10,p) - 1; pos += clamp(low - top, 0, 1); }
      s.style.transform = `translateY(${-pos*fs*1.1}px)`; s.style.filter = sp > 0.05 ? `blur(0px ${Math.min(6, sp*3/Math.pow(10,p)).toFixed(1)}px)` : 'none';
      s.parentNode.style.visibility = (p > 0 && v < Math.pow(10,p) - 0.5 && i === 0 && digits > 1) ? 'hidden' : 'visible'; }); };
};

/* ---- retournement de carte en 2D (pas de 3D sous un filtre) : renvoie la face visible ---- */
TC.flip = function(card, front, back, t, t0, dur){ dur = dur||0.33; const p = prog(t,t0,t0+dur,E.io3);
  const sx = Math.abs(Math.cos(p*Math.PI)); const showBack = p >= 0.5;
  front.style.display = showBack ? 'none' : ''; back.style.display = showBack ? '' : 'none';
  card.style.transform = `scaleX(${Math.max(0.02, sx)})`; return {p, blur: Math.sin(p*Math.PI)*18}; };

/* ---- traînées fantômes (3 copies : 2, 4, 6 images de retard) ---- */
TC.ghosts = function(parent, cls, n){ const g = []; for (let i=0;i<(n||3);i++) g.push(TC.el('div',cls+' ghost',parent,`opacity:0`,null)); return (posFn, t, on) => {
  g.forEach((e,i) => { const d = (i+1)*2/30, p = posFn(t-d); e.style.transform = `translate(${p[0]}px,${p[1]}px) scale(${1-0.08*(i+1)})`; e.style.opacity = on ? [0.45,0.25,0.12][i]||0.08 : 0; }); }; };

/* ---- nuage de cartes en profondeur : items [{el, x, y, z}] ; z de -300 (loin) à +120 (près) ---- */
TC.cloud = function(items){ return (t, push, focusZ, cx, cy) => { cx = cx||960; cy = cy||540; focusZ = focusZ||0;
  items.forEach(it => { const k = 1 + push*(1 + it.z/300); const x = cx + (it.x-cx)*k, y = cy + (it.y-cy)*k;
    it.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${(0.75 + it.z/600)*k}) rotate(${it.r||0}deg)`;
    it.el.style.filter = `blur(${(Math.abs(it.z - focusZ)*0.03 + Math.max(0,push-0.6)*8).toFixed(1)}px)`; it.el.style.zIndex = Math.round(it.z+400); }); }; };

/* ---- appareils 3D (CSS) : téléphone et ordinateur ; renvoie {el, screen} ---- */
TC.phone = function(parent, w){ w = w||420; const h = w*2.05;
  const el = TC.el('div','dev-phone',parent,`width:${w}px;height:${h}px;border-radius:${w*0.16}px`,null);
  TC.el('div','dev-rim',el,`border-radius:${w*0.16}px`,null);
  const screen = TC.el('div','dev-screen',el,`left:${w*0.04}px;top:${w*0.04}px;right:${w*0.04}px;bottom:${w*0.04}px;border-radius:${w*0.13}px`,null);
  TC.el('div','dev-island',el,`width:${w*0.3}px;height:${w*0.075}px;left:${w*0.35}px;top:${w*0.07}px`,null);
  TC.el('div','dev-status',screen,`font-size:${w*0.045}px;padding:${w*0.06}px ${w*0.1}px`,'<span>9:41</span><span>▮▮▮ ◉ ▬</span>');
  return {el, screen}; };
TC.laptop = function(parent, w){ w = w||1000; const sh = w*0.63;
  const el = TC.el('div','dev-laptop',parent,`width:${w}px;height:${sh + w*0.05}px`,null);
  const lid = TC.el('div','dev-lid',el,`width:${w}px;height:${sh}px;border-radius:${w*0.025}px`,null);
  const screen = TC.el('div','dev-screen',lid,`left:${w*0.02}px;top:${w*0.02}px;right:${w*0.02}px;bottom:${w*0.02}px;border-radius:${w*0.012}px`,null);
  TC.el('div','dev-base',el,`width:${w*1.12}px;left:${-w*0.06}px;height:${w*0.035}px;top:${sh}px`,null);
  return {el, screen}; };

/* ---- composants d'interface ---- */
TC.pill = (parent, txt, light, style) => TC.el('div','pill '+(light?'pill-l':'pill-d'),parent,style||'',`<span class="pdot"></span><span class="ptx">${txt}</span><span class="pstrike"></span>`);
TC.strike = (pill, t, t0) => { const p = prog(t,t0,t0+0.25,E.o3); pill.querySelector('.pstrike').style.transform = `scaleX(${p})`; pill.querySelector('.ptx').style.opacity = lerp(1,.45,p); };
TC.toggle = (parent, on, style) => { const e = TC.el('div','tg',parent,style||'','<div class="tgk"></div>'); e._set = v => { e.querySelector('.tgk').style.transform = `translateX(${24*v}px)`; e.style.background = `rgba(${lerp(214,37,v)},${lerp(218,64,v)},${lerp(228,200,v)},1)`; }; e._set(on?1:0); return e; };
TC.wave = (parent, n, style) => { const e = TC.el('div','wv',parent,style||'',null); const bars = []; for (let i=0;i<(n||36);i++) bars.push(TC.el('div','wvb',e,'',null));
  e._frame = (t, amp) => bars.forEach((b,i) => { const g = Math.exp(-Math.pow((i-(bars.length-1)/2)/(bars.length/4),2)); b.style.height = (6 + (amp==null?1:amp)*g*(40+50*Math.abs(Math.sin(t*6+i*0.7))))+'%'; }); return e; };
// courbe de vitesse dessinée (SVG) : TC.curveSVG(parent, w, h, d) -> path ; tracer avec strokeDashoffset
TC.curveSVG = (parent, w, h, d, style) => { const s = TC.el('div','',parent,style||'',`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none"><path d="${d}" stroke="#2442D8" stroke-width="4" stroke-linecap="round"/></svg>`);
  const p = s.querySelector('path'); const L = p.getTotalLength ? p.getTotalLength() : 2000; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; s._draw = q => p.style.strokeDashoffset = L*(1-q); return s; };

/* ---- raccord « l'objet devient le fond » : el couvre l'écran depuis rect ---- */
TC.flood = (el, t, t0, dur, r, color) => { const p = prog(t,t0,t0+(dur||0.37),E.i2), o = prog(t,t0,t0+0.05);
  TC.show(el, o * (1 - prog(t, t0+(dur||0.37)+0.02, t0+(dur||0.37)+0.3)));
  el.style.background = color; el.style.left = lerp(r[0],-40,p)+'px'; el.style.top = lerp(r[1],-40,p)+'px'; el.style.width = lerp(r[2],2000,p)+'px'; el.style.height = lerp(r[3],1160,p)+'px'; el.style.borderRadius = lerp(r[4]||30,0,p)+'px'; return p; };
})();
