const root=document.querySelector('.creative-editorial');
if(root){const dialog=root.querySelector('#ce-dialog'), full=root.querySelector('#ce-full'), caption=root.querySelector('#ce-caption');let current=null;
const available=()=>Array.from(root.querySelectorAll('[data-art]:not([disabled])'));
function show(button){current=button;const img=button.querySelector('img');full.src=img.src;full.alt=img.alt;caption.textContent=img.alt;}
function step(n){const list=available();if(list.length)show(list[(list.indexOf(current)+n+list.length)%list.length]);}
root.querySelectorAll('[data-creative-image]').forEach(img=>{img.addEventListener('load',()=>{img.hidden=false;const b=img.closest('[data-art]');if(b){b.disabled=false;b.querySelector(".ce-art-slot").hidden=true;}});img.addEventListener('error',()=>{img.hidden=true;});img.src=img.dataset.src;});
root.querySelectorAll('[data-art]').forEach(b=>b.addEventListener('click',()=>{show(b);dialog.showModal();dialog.querySelector('[data-ce=close]').focus();}));
dialog.querySelector('[data-ce=close]').addEventListener('click',()=>dialog.close());dialog.querySelector('[data-ce=prev]').addEventListener('click',()=>step(-1));dialog.querySelector('[data-ce=next]').addEventListener('click',()=>step(1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}if(e.key==='ArrowRight'){e.preventDefault();step(1);}});dialog.addEventListener('close',()=>current?.focus());new MutationObserver(()=>{if(dialog.open&&current)show(current);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
