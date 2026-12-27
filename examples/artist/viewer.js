const speaker = document.querySelector('#speaker');
const stage = speaker.querySelector('.stage');
const image = stage.querySelector('img');
const range = speaker.querySelector('input');
const spin = document.querySelector('#spin');
const passes = speaker.querySelectorAll('[data-pass]');
let pass = 'beauty', angle = 0, timer, drag;
function render(index) {
  angle = (index % 24 + 24) % 24;
  image.src = pass === 'beauty' && angle === 0 ? '../assets/hero-beauty.webp'
    : 'frames/'+pass+'/'+String(angle).padStart(2,'0')+'.webp';
  image.alt = 'Kestrel speaker, '+pass+' view at '+angle*15+' degrees';
  range.value = angle;
  range.setAttribute('aria-valuetext',angle*15+' degrees');
  document.querySelector('#angle').textContent = angle*15+'°';
  stage.classList.add('used');
}
function stop() {
  clearInterval(timer);
  timer = null;
  spin.textContent = '▷ Spin';
}
spin.onclick = () => {
  if(timer) return stop();
  spin.textContent = 'Ⅱ Pause';
  timer = setInterval(()=>render(angle+1),155);
};
range.oninput = () => {stop();render(Number(range.value))};
for(const option of passes) option.onclick = () => {
  pass = option.dataset.pass;
  for(const button of passes) button.setAttribute('aria-pressed',button===option);
  render(angle);
};
stage.onpointerdown = event => {
  stop();
  stage.setPointerCapture(event.pointerId);
  drag = {x:event.clientX,angle};
};
stage.onpointermove = event => {
  if(drag) render(drag.angle + Math.round((event.clientX-drag.x)*24/stage.clientWidth));
};
stage.onlostpointercapture = stage.onpointercancel = () => {drag=null};
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',stop));
document.addEventListener('visibilitychange',stop);
document.querySelector('.contact').addEventListener('click',stop);
