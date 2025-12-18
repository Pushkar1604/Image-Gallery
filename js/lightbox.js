const imgs = Array.from(document.querySelectorAll('.grid img'));
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let idx=0;
imgs.forEach((img,i)=>img.addEventListener('click',()=>open(i)));
function open(i){ idx=i; lbImg.src = imgs[i].src; lb.classList.remove('hidden'); document.body.style.overflow='hidden'; }
document.getElementById('close').addEventListener('click', close);
function close(){ lb.classList.add('hidden'); document.body.style.overflow=''; }
document.getElementById('prev').addEventListener('click', ()=>open((idx-1+imgs.length)%imgs.length));
document.getElementById('next').addEventListener('click', ()=>open((idx+1)%imgs.length));
document.addEventListener('keydown', e=>{ if(e.key==='Escape') close(); if(e.key==='ArrowRight') document.getElementById('next').click(); if(e.key==='ArrowLeft') document.getElementById('prev').click();});
