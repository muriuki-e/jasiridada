
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('nav');
 if(toggle&&nav){
  nav.id=nav.id||'site-navigation';
  toggle.setAttribute('aria-controls',nav.id);
  const setOpen=(open)=>{
   nav.classList.toggle('open',open);
   toggle.setAttribute('aria-expanded',String(open));
  };
  toggle.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click',(event)=>{
   if(event.target instanceof Element&&event.target.closest('a'))setOpen(false);
  });
  document.addEventListener('keydown',(event)=>{
   if(event.key==='Escape')setOpen(false);
  });
 }
 const year=document.querySelector('#year');
 if(year)year.textContent=String(new Date().getFullYear());

 const heroImages=[
  '/images/WhatsApp%20Image%202026-12-12%20at%208.20.13%20PM%20(1).jpeg',
  '/images/WhatsApp%20Image%202026-12-12%20at%208.20.15%20PM%20(1).jpeg',
  '/images/WhatsApp%20Image%202026-12-12%20at%208.20.16%20PM%20(1).jpeg',
  '/images/WhatsApp%20Image%202026-12-12%20at%208.20.16%20PM.jpeg'
 ];
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('.hero').forEach((hero)=>{
  const art=document.createElement('div');
  art.className='hero-art';
  art.setAttribute('aria-hidden','true');
  heroImages.forEach((src,index)=>{
   const image=document.createElement('img');
   image.src=src;
   image.alt='';
   if(index===0)image.classList.add('is-active');
   art.appendChild(image);
  });
  hero.prepend(art);
  if(reduceMotion)return;
  const slides=art.querySelectorAll('img');
  let activeIndex=0;
  window.setInterval(()=>{
   slides[activeIndex].classList.remove('is-active');
   activeIndex=(activeIndex+1)%slides.length;
   slides[activeIndex].classList.add('is-active');
  },6500);
 });
});
