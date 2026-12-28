// Drag-to-turn building in the banner. It swaps ready-made pictures, so the page
// opens with one still image and fetches the rest only once it has finished loading.
const COUNT = 25, START = 16, DRAG_SPAN = 0.9; // a drag across 90% of the picture turns it fully
const box = document.querySelector('.turn');
const still = box.querySelector('img');
const canvas = box.querySelector('canvas');
const hint = box.querySelector('.hint');
const ctx = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const size = still.currentSrc.includes('/720-') ? 720 : 1400; // match the still picture the browser chose

const frames = new Array(COUNT);
let shown = -1, position = START, target = START, ticking = false, drag = null, started = false;

const load = async i => {
  const img = new Image();
  img.src = `images/building-turn/${size}-${String(i).padStart(2, '0')}.webp`;
  try { await img.decode(); frames[i] = img; } catch { /* the nearest loaded picture is used instead */ }
};

function draw() {
  const want = Math.round(position);
  let best = -1;
  for (let i = 0; i < COUNT; i++)
    if (frames[i] && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i;
  if (best < 0 || best === shown) return;
  shown = best;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(frames[best], 0, 0, canvas.width, canvas.height);
}

function tick() {
  position += (target - position) * (calm.matches ? 1 : 0.2);
  if (Math.abs(target - position) < 0.02) position = target;
  draw();
  ticking = position !== target;
  if (ticking) requestAnimationFrame(tick);
}

function turnTo(value) {
  target = Math.min(COUNT - 1, Math.max(0, value));
  const degrees = Math.round((target - START) * 3);
  canvas.setAttribute('aria-valuenow', degrees);
  canvas.setAttribute('aria-valuetext', degrees === 0 ? 'Opening view'
    : `${Math.abs(degrees)} degrees towards the ${degrees > 0 ? 'right' : 'left'} side`);
  if (!ticking) { ticking = true; requestAnimationFrame(tick); }
}

canvas.addEventListener('pointerdown', e => {
  if (e.button) return;
  drag = { x: e.clientX, from: target };
  canvas.setPointerCapture(e.pointerId);
  box.classList.add('dragging');
});
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  const moved = e.clientX - drag.x;
  if (Math.abs(moved) > 6) hint.classList.add('used');
  turnTo(drag.from - moved / (canvas.clientWidth * DRAG_SPAN) * (COUNT - 1));
});
for (const end of ['pointerup', 'pointercancel', 'lostpointercapture'])
  canvas.addEventListener(end, () => { drag = null; box.classList.remove('dragging'); });

canvas.addEventListener('keydown', e => {
  const to = { ArrowLeft: target - 1, ArrowDown: target - 1, ArrowRight: target + 1, ArrowUp: target + 1,
    Home: 0, End: COUNT - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  hint.classList.add('used');
  turnTo(to);
});

async function start() {
  if (started) return;
  started = true;
  await load(START);
  if (!frames[START]) return; // keep the still picture
  canvas.width = frames[START].naturalWidth;
  canvas.height = frames[START].naturalHeight;
  draw();
  // Nearest views first, four at a time.
  const order = [...Array(COUNT).keys()].filter(i => i !== START)
    .sort((a, b) => Math.abs(a - START) - Math.abs(b - START));
  await Promise.all(order.splice(0, 4).map(load));
  canvas.hidden = false;
  box.classList.add('ready');
  while (order.length) { await Promise.all(order.splice(0, 4).map(load)); draw(); }
}

const whenIdle = window.requestIdleCallback ?? (run => setTimeout(run, 300));
const begin = () => new IntersectionObserver((entries, seen) => {
  if (!entries.some(e => e.isIntersecting)) return;
  seen.disconnect();
  whenIdle(start);
}).observe(box);
// On data-saver connections the building stays a still picture.
if (!navigator.connection?.saveData) {
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin);
}
