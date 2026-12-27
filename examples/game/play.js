const get = id => document.getElementById(id);
const game = get('game');
const canvas = game.querySelector('canvas');
let engine;
function update(state) {
  if (state.mode !== 'play') return;
  const score = 'Relays ' + state.beaconsLit + '/' + state.totalBeacons;
  if (get('score').textContent !== score) get('score').textContent = score;
  get('pause').textContent = state.paused ? 'Resume' : 'Pause';
  get('resume').hidden = !state.paused && !state.completed;
  get('resume').textContent = state.completed ? 'All relays lit! Play again' : 'Resume';
}
function start() {
  engine.startPlay();
  canvas.focus();
}
get('play').onclick = () => {
  game.showModal();
  if (!engine) engine = new FrostlineEngine(canvas, {onStateChange:update});
  else engine._resize();
  start();
};
get('pause').onclick = () => {engine.togglePause(); canvas.focus()};
get('resume').onclick = () => engine.completed ? start() : get('pause').click();
get('restart').onclick = start;
get('sound').onclick = e => {
  const on = e.target.getAttribute('aria-pressed') !== 'true';
  engine.setAudioEnabled(on);
  e.target.setAttribute('aria-pressed',on);
  e.target.textContent = on ? 'Sound on' : 'Sound off';
  canvas.focus();
};
get('exit').onclick = () => game.close();
game.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopImmediatePropagation();
    game.close();
  }
},true);
game.onclose = () => {
  engine.setPaused(true);
  engine.keys.left = engine.keys.right = engine.keys.jump = engine.keys.dash = false;
  for (const key in engine.touch) engine.setTouchInput(key,false);
  get('play').focus({preventScroll:true});
};
document.addEventListener('visibilitychange',()=>{if(document.hidden && game.open) engine.setPaused(true)});
for (const key of game.querySelectorAll('[data-key]')) {
  key.onpointerdown = event => {
    event.preventDefault();
    key.setPointerCapture(event.pointerId);
    engine.setTouchInput(key.dataset.key,true);
  };
  key.onlostpointercapture = key.onpointercancel = () => engine.setTouchInput(key.dataset.key,false);
}
