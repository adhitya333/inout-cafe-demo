// Hero drink picker
const pick=document.getElementById('pick');
if(pick){const cups=[...document.querySelectorAll('#cups img')],tabs=[...pick.children],stageEl=document.querySelector('.show');let now=0;
  const show=i=>{if(i===now)return;cups.forEach((c,n)=>{c.classList.toggle('on',n===i);c.classList.toggle('was',n===now);n===i?c.removeAttribute('aria-hidden'):c.setAttribute('aria-hidden','true');});tabs.forEach((t,n)=>t.setAttribute('aria-pressed',n===i));stageEl.dataset.drink=i;now=i;};
  tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i)));
  let x=null;const stage=document.querySelector('.hero'); // swipe the drink on a phone
  stage.addEventListener('touchstart',e=>{x=e.touches[0].clientX;},{passive:true});
  stage.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show((now+(d<0?1:cups.length-1))%cups.length);},{passive:true});}
