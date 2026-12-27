const contact=document.querySelector('dialog');
document.querySelectorAll('.contact').forEach(button=>button.addEventListener('click',()=>contact.showModal()));
const gallery=document.querySelector('[data-gallery]');
if(gallery){
 const pieces=[...gallery.querySelectorAll('figure')];
 let index=0;
 for(const button of gallery.querySelectorAll('[data-step]')){
   button.onclick=()=>{
     pieces[index].hidden=true;
     index=(index+Number(button.dataset.step)+pieces.length)%pieces.length;
     pieces[index].hidden=false;
     gallery.querySelector('output').textContent=(index+1)+' / '+pieces.length;
   };
 }
}
