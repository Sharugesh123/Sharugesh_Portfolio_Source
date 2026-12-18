const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open?'Close navigation':'Open navigation'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=>closeMenu()));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
const navLinks = [...document.querySelectorAll('.nav-link')];
if ('IntersectionObserver' in window) {
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const active = entries.filter(e => e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if(active) navLinks.forEach(a => { const yes = a.hash === '#'+active.target.id; a.classList.toggle('active',yes); if(yes)a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
  },{rootMargin:'-15% 0px -55% 0px',threshold:0});
  sections.forEach(s=>observer.observe(s));
}
const copyBtn=document.querySelector('#copy-email');
copyBtn.addEventListener('click',async()=>{
  const status=document.querySelector('#copy-status');
  try { await navigator.clipboard.writeText('sharugesh17@gmail.com'); status.textContent='Email address copied.'; }
  catch { const range=document.createRange(); range.selectNodeContents(document.querySelector('.email-address')); const selection=window.getSelection(); selection.removeAllRanges(); selection.addRange(range); status.textContent='Email selected. Copy it using your device controls.'; }
});
document.querySelector('#year').textContent=new Date().getFullYear();
