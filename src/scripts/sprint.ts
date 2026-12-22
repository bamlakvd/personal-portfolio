const dialog = document.querySelector<HTMLDialogElement>('#sprint')!;
const canvas = dialog.querySelector('canvas')!;
const ctx = canvas.getContext('2d')!;
ctx.scale(2, 2);
const button = (id: string) => dialog.querySelector<HTMLButtonElement>('#' + id)!;
const hop = button('hop'), duck = button('duck'), pause = button('pause-run');
const status = dialog.querySelector('#run-status')!, points = dialog.querySelector('#points')!;
type State = 'ready' | 'running' | 'paused' | 'over';
type Hazard = { x: number; width: number; height: number; bottom: number };
let state: State = 'ready';
let hazards: Hazard[] = [];
let distance = 0, altitude = 0, velocity = 0, next = 0, last = 0, frame = 0;
let low = false, best = 0;
const key = 'circuit-sprint-best';
try { best = Number(localStorage.getItem(key)) || 0; } catch {}
const score = () => Math.floor(distance / 25);
const pad = (n: number) => String(n).padStart(5, '0');
const crouched = () => low && altitude === 0;

function setLow(value: boolean) {
  low = value && state === 'running';
  duck.setAttribute('aria-pressed', String(low));
}
function change(mode: State) {
  cancelAnimationFrame(frame);
  state = mode;
  setLow(false);
  if (mode === 'over' && score() > best) {
    best = score();
    try { localStorage.setItem(key, String(best)); } catch {}
  }
  status.textContent = { ready:'Ready', running:'Running', paused:'Paused', over:'Game over' }[mode];
  hop.textContent = { ready:'Start', running:'Jump ↑', paused:'Resume', over:'Restart' }[mode];
  duck.disabled = pause.disabled = mode !== 'running';
  if (mode === 'running') {
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }
  draw();
}
function reset() {
  hazards = [];
  altitude = velocity = distance = 0;
  next = 110;
}
function action() {
  if (state !== 'running') {
    if (state !== 'paused') reset();
    change('running');
  } else if (!altitude && !low) velocity = 650;
}
function step(dt: number) {
  const speed = Math.min(580, 270 + distance / 55);
  const dx = dt * speed;
  distance += dx;
  velocity -= dt * (low ? 4400 : 2100);
  altitude += velocity * dt;
  if (altitude <= 0) velocity = altitude = 0;
  next -= dx;
  if (next <= 0) {
    const drone = distance > 2600 && Math.random() < .32;
    hazards.push({ x:720, width:drone ? 48 : Math.random() < .4 ? 46 : 26,
      height:drone ? 22 : 32 + Math.floor(Math.random()*11), bottom:drone ? 28 : 0 });
    // Leave room for a full jump and recovery even at top speed.
    next = speed * (1.08 + Math.random() * .63);
  }
  for (const h of hazards) {
    h.x -= dx;
    if (h.x + 4 < 121 && h.x + h.width - 4 > 83 &&
        altitude + 3 < h.bottom + h.height && altitude + (crouched() ? 20 : 42) > h.bottom) {
      change('over');
      return;
    }
  }
  if (hazards[0]?.x < -60) hazards.shift();
}
function loop(now: number) {
  let elapsed = Math.min(.08, (now - last) / 1000);
  last = now;
  while (elapsed > 0 && state === 'running') {
    const dt = Math.min(elapsed, 1/120);
    step(dt);
    elapsed -= dt;
  }
  if (state === 'running') {
    draw();
    frame = requestAnimationFrame(loop);
  }
}

function draw() {
  const night = (document.documentElement.dataset.mode === 'dark') !== Boolean(Math.floor(distance/5000)%2);
  const sky = night ? '#102833' : '#e0f5ef', ink = night ? '#92f2dc' : '#00695f';
  const faint = night ? '#214451' : '#bee5db', orange = night ? '#ffb993' : '#b84125';
  const rect = (x:number,y:number,w:number,h:number,color=ink) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const scene = pad(score()) + '  ·  BEST ' + pad(best);
  if (points.textContent !== scene) points.textContent = scene;
  rect(0,0,720,240,sky);
  ctx.fillStyle = night ? '#fff0c5' : '#ffcd70';
  ctx.beginPath(); ctx.arc(616,50,22,0,Math.PI*2); ctx.fill();
  if (night) {
    ctx.fillStyle = sky;
    ctx.beginPath(); ctx.arc(607,43,20,0,Math.PI*2); ctx.fill();
  }
  for (let i=0;i<24;i++) {
    const x = (i*137+820-distance*.07%820)%820;
    const y = 20+i*43%87;
    if (night) rect(x,y,3,3,'#ace1df');
    else if (i%4===0) { rect(x,y,64,7,faint); rect(x+13,y-8,28,9,faint); }
  }
  for (let i=0;i<32;i++) {
    const x=i*24-distance*.23%24;
    const height=12+Math.round(24*(1+Math.cos((i+Math.floor(distance*.23/24))*.55)));
    rect(x,194-height,25,height,faint);
  }
  rect(0,194,720,3);
  for (let i=0;i<32;i++) rect((i*53+760-distance%760)%760,203+i*7%27,4+i%10,2,faint);
  // Pixel stegosaurus with three bright plates and alternating feet.
  ctx.save();
  ctx.translate(66,194-Math.round(altitude));
  if (crouched()) ctx.scale(1,.49);
  rect(0,-29,6,9); rect(6,-24,12,9); rect(15,-30,34,22);
  rect(42,-38,12,24); rect(46,-44,18,19); rect(56,-38,12,13);
  rect(54,-40,5,5,sky); rect(58,-30,10,2,sky);
  for (const x of [16,27,38]) { rect(x,-36,8,6,orange); rect(x+2,-39,4,4,orange); }
  const stride = altitude ? 3 : Math.floor(distance/26)%2*6;
  rect(18,-11,9,11-stride); rect(39,-11,9,5+stride);
  ctx.restore();
  for (const h of hazards) {
    const x = Math.round(h.x), y = 194-h.bottom-h.height;
    if (h.bottom) {
      rect(x+3,y+4,42,14,orange); rect(x+12,y+17,24,5,orange);
      rect(x+10,y+8,10,5,sky);
      for (const offset of [8,40]) rect(x+offset-9,y-2,18,4,ink);
    } else {
      for (let j=0;j<h.width-6;j+=20) {
        for (let k=0;k<5;k++) rect(x+j+10-2*k,y+k*6,6+4*k,h.height-k*6,orange);
        rect(x+j+10,y+10,3,16,sky);
      }
    }
  }
  if (state !== 'running') {
    ctx.fillStyle=ink; ctx.font='bold 30px monospace'; ctx.textAlign='center';
    ctx.fillText(state==='ready'?'Tap to start':state==='over'?'Game over':'Paused',360,102);
  }
}

document.querySelector('.jump')!.addEventListener('click', () => {
  reset();
  dialog.showModal();
  change('ready');
});
button('exit-run').onclick = () => dialog.close();
dialog.onclose = () => change('ready');
hop.onclick = action;
canvas.onpointerdown = action;
pause.onclick = () => { change('paused'); hop.focus(); };
duck.onpointerdown = event => { duck.setPointerCapture(event.pointerId); setLow(true); };
duck.onlostpointercapture = () => setLow(false);
duck.oncontextmenu = event => event.preventDefault();
dialog.onkeydown = event => {
  if (!['Space','ArrowUp','ArrowDown','KeyP'].includes(event.code)) return;
  event.preventDefault();
  if (event.repeat) return;
  if (event.code === 'ArrowDown') setLow(true);
  else if (event.code === 'KeyP') {
    if (state === 'running') change('paused');
    else if (state === 'paused') change('running');
  } else action();
};
dialog.onkeyup = event => { if (event.code === 'ArrowDown') setLow(false); };
function autoPause() { if (state === 'running') change('paused'); }
window.addEventListener('blur', autoPause);
document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });
export {};
