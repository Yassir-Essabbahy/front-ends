// The id matches the template directory, gallery image and download.
const studio = [
  {id:'gaming', name:'Game developer', category:'Gaming', role:'Gameplay & engineering'},
  {id:'3d', name:'3D artist', category:'3D Art', role:'Modeling & look development'},
  {id:'design', name:'UI & graphic designer', category:'Design', role:'Product design & identity'},
  {id:'writer', name:'Writer & copywriter', category:'Writing', role:'Editorial & brand voice'}
];
const starters = [
  {id:'mira', name:'Mira Laurent', category:'Design', role:'Visual Designer'},
  {id:'north', name:'Elias North', category:'Photography', role:'Landscape Photographer'},
  {id:'flux', name:'Theo Park', category:'Development', role:'Creative Developer'},
  {id:'forma', name:'Forma Studio', category:'Architecture', role:'Architecture Studio'},
  {id:'muse', name:'Lena Vale', category:'Fashion', role:'Fashion Stylist'}
];

const templates = [...studio, ...starters];

const paths = {
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  heart:'M20.6 5.5a5.5 5.5 0 0 0-7.8 0l-.8.8-.8-.8a5.5 5.5 0 0 0-7.8 7.8L12 21l8.6-7.7a5.5 5.5 0 0 0 0-7.8Z',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  download:'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
  close:'M5 5l14 14M19 5 5 19',back:'M21 12H3m8-8-8 8 8 8',
  prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'
};
const $ = selector => document.querySelector(selector);
function addIcon(el){
  el.insertAdjacentHTML('afterbegin',`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[el.dataset.icon]}"/></svg>`);
}
document.querySelectorAll('[data-icon]').forEach(addIcon);
const collection = $('#collection'), viewer = $('#viewer');
let favorites = new Set(), savedOnly = false, category = 'All', active;
try { favorites = new Set(JSON.parse(localStorage.getItem('folio-saved'))); } catch {}
const visible = () => templates.filter(t => (!savedOnly || favorites.has(t.id)) && (category==='All'||(category.startsWith('Starters') ? starters.includes(t) && (category==='Starters' || category==='Starters / '+t.category) : studio.includes(t) && category===t.category)));
const file = t => 'templates/'+t.id+'/index.html';
const zip = t => 'downloads/'+t.id+'.zip';
const categories = $('#categories');
const starterFilter=document.createElement('select');
starterFilter.setAttribute('aria-label','Filter starter templates');
const starterChoices=['Starters',...starters.map(t=>'Starters / '+t.category)];
for(const cat of ['All',...studio.map(t=>t.category),...starterChoices]){
  const label=cat==='All'?'All templates':cat;
  categories.add(new Option(label,cat));
  if(starterChoices.includes(cat)){
    starterFilter.add(new Option(cat==='Starters'?'All starters':label,cat));
    continue;
  }
  const button=document.createElement('button');
  button.textContent=label;
  button.dataset.category=cat;
  button.onclick=()=>{category=cat;refresh()};
  $('#filters').append(button);
}
starterFilter.prepend(new Option('Starters',''));
starterFilter.options[0].disabled=true;
$('#filters').append(starterFilter);
starterFilter.onchange=()=>{category=starterFilter.value;refresh()};
categories.onchange=()=>{category=categories.value;refresh()};
for(const t of templates){
  const card=document.createElement('article');
  card.innerHTML=`
    <button class="preview" aria-label="Preview ${t.name}">
      <img src="gallery/previews/${t.id}.webp" loading="${templates.indexOf(t)<2?'eager':'lazy'}" alt="" width="1080" height="648">
      <span>Live preview ↗</span>
    </button>
    <div class="meta">
      <div><h2>${t.name}</h2><p>${t.role}</p></div>
      <button class="favorite" data-icon="heart" aria-label="Save ${t.name}"></button>
      <a href="${zip(t)}" download data-icon="download" title="Download ZIP" aria-label="Download ${t.name} ZIP"></a>
    </div>`;
  card.querySelectorAll('[data-icon]').forEach(addIcon);
  card.querySelector('.preview').onclick=()=>openTemplate(t);
  card.querySelector('.favorite').onclick=()=>{
    if(favorites.has(t.id)) favorites.delete(t.id);
    else favorites.add(t.id);
    try { localStorage.setItem('folio-saved', JSON.stringify([...favorites])); } catch {}
    refresh();
    if(card.hidden) $('#saved').focus();
  };
  collection.append(card);

  t.card=card;
}
function refresh(){
  categories.value=category;
  starterFilter.value=starterChoices.includes(category)?category:'';
  starterFilter.classList.toggle('active',!!starterFilter.value);
  const results=visible();
  $('#count').textContent=templates.filter(t=>favorites.has(t.id)).length;
  $('#saved').setAttribute('aria-pressed',savedOnly);
  $('#empty').hidden=results.length>0;
  for(const button of document.querySelectorAll('#filters button')) button.setAttribute('aria-pressed',button.dataset.category===category);
  for(const t of templates){
    t.card.hidden=!results.includes(t);
    t.card.querySelector('.favorite').setAttribute('aria-pressed',favorites.has(t.id));
  }
}
function openTemplate(t){
  active=t;
  $('#current').textContent=t.name;
  const choices=visible();
  $('#progress').textContent=(choices.indexOf(t)+1)+' / '+choices.length;
  for(const button of document.querySelectorAll('.pager button')) button.disabled=choices.length<2;
  $('#download').href=zip(t);
  const frame=document.createElement('iframe');
  frame.title=t.name+' portfolio';
  frame.src=file(t);

  $('#stage').replaceChildren(frame);
  if(!viewer.open) viewer.showModal();
}
function move(delta){
  const choices=visible();
  if(choices.length<2) return;
  openTemplate(choices[(choices.indexOf(active)+delta+choices.length)%choices.length]);
}
function keys(event){
  if(!viewer.open)return;
  if(event.key==='ArrowLeft') move(-1);
  if(event.key==='ArrowRight') move(1);
  if(event.key==='Escape') viewer.close();
}
document.addEventListener('keydown',keys);
$('#help').onclick=()=>$('#guide').showModal();
$('#saved').onclick=()=>{savedOnly=!savedOnly;category='All';refresh()};
$('#empty button').onclick=()=>{savedOnly=false;category='All';refresh();(categories.offsetWidth ? categories : $('#filters button')).focus()};
$('#back').onclick=()=>viewer.close();
viewer.onclose=()=>$('#stage').replaceChildren();
$('[data-icon=prev]').onclick=()=>move(-1);
$('[data-icon=next]').onclick=()=>move(1);
document.querySelectorAll('.views button').forEach(button=>button.onclick=()=>{
  collection.classList.toggle('list',button.dataset.icon==='list');
  for(const item of $('.views').children) item.setAttribute('aria-pressed',item===button);
});
refresh();
