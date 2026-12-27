const $ = selector => document.querySelector(selector);
const config = window.ROAM_ATLAS_OFFERS;
const photo = id => 'assets/images/'+id+'.webp';
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const slides = [
  ['sahara','Erg Chebbi, Merzouga','Camels crossing the orange dunes of Erg Chebbi'],
  ['blue','Chefchaouen, Rif Mountains','Blue and white houses on a mountainside'],
  ['square','Jemaa el-Fnaa, Marrakech','The crowded main square at sunset'],
  ['port','Essaouira, Atlantic coast','Fishing boats inside the harbor walls']
];
let slide = 0;
function change(delta){
  slide = (slide+delta+slides.length)%slides.length;
  const [id,label,alt] = slides[slide];
  $('#scene').srcset=photo(id+'-small')+' 900w, '+photo(id)+' '+(id==='sahara'?2400:2200)+'w';
  $('#scene').src=photo(id);
  $('#scene').alt=alt;
  $('#caption').textContent=label;
  $('#index').textContent=String(slide+1).padStart(2,'0');
}
$('.bottom .next').onclick=()=>change(1);
$('.bottom .prev').onclick=()=>change(-1);
const menu=$('#menu');
function toggle(open){
  menu.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
menu.onclick=()=>toggle(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')){toggle(false);menu.focus()}
});

const places=[
  ['marrakech','Marrakech','Medina & gardens','Begin at the Koutoubia minaret and wander into the souks. Save the square for dusk. Give the gardens and design museum a separate morning, and check entry times before you go.',['exp-jardin-majorelle','exp-musee-ysl','stay-el-fenn']],
  ['chefchaouen','Chefchaouen','Rif Mountains','Follow the blue lanes uphill from the main square, then stop for mint tea on the way back down. Leave enough daylight for the walk toward Ras El Maa and ask before photographing doorways.',['exp-chefchaouen-medina','stay-lina-ryad']],
  ['merzouga','Merzouga','Sahara Desert','Make Merzouga your base for Erg Chebbi. Walk out onto the first ridge as the shadows lengthen. For a night in the dunes, agree on the pickup point and return time before leaving town.',['exp-erg-chebbi','resource-supratours']],
  ['essaouira','Essaouira','Atlantic coast','Start with a walk along the ramparts. Watch the blue boats return to the port, then turn inland for a leisurely lunch. Bring a light layer for the wind off the Atlantic.',['exp-essaouira-medina','stay-heure-bleue']],
  ['fes','Fes','Historic medina','Enter through Bab Bou Jeloud and follow the workshops down Talaa Kebira. Pick one craft to linger over. A local guide can help you find the small courtyards behind the busy lanes.',['exp-fes-medina','stay-riad-fes']],
  ['atlas','High Atlas','Mountain valleys','Head south from Marrakech into the Ourika Valley. Pick a village as your base, check the weather and arrange the return ride before starting a walk.',['stay-kasbah-bab-ourika','resource-visit-morocco']]
];
const saved=new Set();
try{for(const id of JSON.parse(localStorage.getItem('roam-saved')||'[]'))if(places.some(p=>p[0]===id))saved.add(id)}catch{}
function bookmark(id,name){
  return `<button class="bookmark" aria-label="Save ${name}" aria-pressed="${saved.has(id)}" data-id="${id}">${icon('mark')}</button>`;
}
function sync(){
  $('#total').textContent=saved.size||'';
  document.querySelectorAll('.bookmark').forEach(b=>b.setAttribute('aria-pressed',saved.has(b.dataset.id)));
}
function links(ids){
  const div=document.createElement('div');
  div.className='links';
  for(const id of ids){
    const item=config.offers[id];
    const active=item.affiliateActive===true && /^https:\/\/[^/\s]+/i.test(item.affiliateUrl);
    const a=document.createElement('a');
    a.dataset.offerId=id;
    a.href=active?item.affiliateUrl:item.directUrl;
    a.rel=active?config.rel.affiliate:config.rel.direct;
    a.target='_blank';
    a.textContent=active?(item.affiliateLabel||item.name)+' · '+config.disclosure.inlineNote:item.directLabel;
    div.append(a);
    if(active && !div.querySelector('.notice')){
      const note=document.createElement('p');
      note.className='notice';
      note.textContent=config.disclosure.sectionNotice;
      div.prepend(note);
    }
  }
  return div;
}
const dialog=$('dialog');
function show(id){
  const panel=$('#panel');
  if(id){
    const [,name,region,description,offers]=places.find(p=>p[0]===id);
    panel.innerHTML=`<img src="${photo(id)}" alt=""><div class="inside"><small>${region}</small><div class="row"><h2 id="title">${name}</h2>${bookmark(id,name)}</div><p>${description}</p></div>`;
    panel.querySelector('.inside').append(links(offers));
  }else{
    panel.innerHTML='<div class="inside"><h2 id="title">Saved places</h2>'+ (saved.size?places.filter(p=>saved.has(p[0])).map(([key,name])=>`<div class="row"><button data-open="${key}">${name} ↗</button>${bookmark(key,name)}</div>`).join(''):'<p>Tap the bookmark on a destination to keep it here on this device.</p><a class="cta" href="#places">Browse destinations ↓</a>')+'</div>';
    if(!saved.size)panel.querySelector('a').onclick=()=>dialog.close();
  }
  dialog.dataset.view=id||'saved';
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('form button').focus({preventScroll:true});
}
$('.saved').onclick=()=>show();
$('#cards').innerHTML=places.map(([id,name,region])=>`<article><button class="place" data-open="${id}"><img loading="lazy" src="${photo(id)}" alt=""><strong>${name} ${icon('arrow')}</strong><small>${region}</small></button>${bookmark(id,name)}</article>`).join('');
sync();
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  if(button.dataset.open)show(button.dataset.open);
  if(button.dataset.id){
    const id=button.dataset.id;
    if(saved.has(id))saved.delete(id);else saved.add(id);
    try{localStorage.setItem('roam-saved',JSON.stringify([...saved]))}catch{}
    sync();
    if(dialog.open && dialog.dataset.view==='saved')show();
  }
});
function scrollCards(dir){
  const el=$('#cards');
  const end=el.scrollWidth-el.clientWidth;
  const step=el.children[1].offsetLeft-el.children[0].offsetLeft;
  const left=dir>0 && el.scrollLeft>=end-3?0:dir<0 && el.scrollLeft<3?end:el.scrollLeft+step*dir;
  el.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('.heading .prev').onclick=()=>scrollCards(-1);
$('.heading .next').onclick=()=>scrollCards(1);

const routes=[
 ['3 days','A long weekend in Marrakech','square',[
 ['Day 1 · The old city','Walk from Koutoubia to the souks and watch the food stalls come to life at dusk.'],
 ['Day 2 · Gardens and design','Pair Jardin Majorelle with the nearby Yves Saint Laurent museum. Save the afternoon for a hammam.'],
 ['Day 3 · A slower morning','Visit Bahia Palace, then settle into a courtyard for lunch before heading home.']]],
 ['7 days','From the medina to the Atlantic','port',[
 ['Days 1–3 · Marrakech','Take the long weekend route at a relaxed pace. Leave time to return to a favorite artisan’s workshop.'],
 ['Day 4 · Ourika Valley','Arrange a round trip into the High Atlas foothills. Spend the afternoon by the river and return to Marrakech.'],
 ['Days 5–7 · Essaouira','Take a morning coach to the coast. Spend two nights exploring the harbor and ramparts. Allow a full travel day for the return.']]],
 ['10 days','Across the Atlas to the dunes','dunes',[
 ['Days 1–2 · Marrakech','Visit the gardens and the medina before the road trip east. Arrange a driver for the mountain crossing.'],
 ['Days 3–4 · Aït Ben Haddou and Dades','Break the drive with an overnight near the earthen ksar, then follow the valley toward the gorges.'],
 ['Days 5–6 · Merzouga','Spend two nights by Erg Chebbi for sunset on the dunes and an unhurried morning.'],
 ['Days 7–10 · Midelt and Fes','Split the northbound drive with a night in Midelt. Finish with the workshops and courtyards of Fes.']]]
];
function route(i){
 const [,title,image,days]=routes[i];
 $('#days').innerHTML='<h3>'+title+'</h3>'+days.map(([when,what])=>`<p><strong>${when}</strong>${what}</p>`).join('');
 $('#routeImage').src=photo(image);
 [...$('.choices').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
routes.forEach(([label],i)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>route(i);$('.choices').append(b);
});
route(1);
for(const [image,title,area,ids] of [
 ['courtyard','Courtyard riads','Marrakech & Fes',['stay-el-fenn','stay-riad-yasmine','stay-riad-fes']],
 ['atlas','Valley retreats','Ourika Valley',['stay-kasbah-bab-ourika']],
 ['essaouira','Medina hideaways','Chefchaouen & Essaouira',['stay-lina-ryad','stay-heure-bleue']]
]){
 const card=document.createElement('div');
 card.innerHTML=`<img loading="lazy" src="${photo(image)}" alt=""><small>${area}</small><h3>${title}</h3>`;
 card.append(links(ids));$('#hotels').append(card);
}
$('#transport').append(links(['resource-oncf','resource-ctm','resource-supratours']));
$('#tourism').append(links(['resource-visit-morocco']));
