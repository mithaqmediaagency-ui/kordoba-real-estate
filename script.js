const langToggle=document.getElementById('langToggle');
let lang='ar';
function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.body.classList.toggle('en',lang==='en');
  document.querySelectorAll('[data-ar][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang];});
  langToggle.textContent=lang==='ar'?'EN':'عربي';
}
langToggle.addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));


const leadForm=document.getElementById('leadForm');
if(leadForm){
  leadForm.addEventListener('submit',event=>{
    event.preventDefault();
    const name=document.getElementById('leadName').value.trim();
    const phone=document.getElementById('leadPhone').value.trim();
    const project=document.getElementById('leadProject').value;
    if(!name||!phone){return;}
    const message=`استفسار جديد من الموقع%0Aالاسم: ${encodeURIComponent(name)}%0Aرقم الهاتف: ${encodeURIComponent(phone)}%0Aالمشروع: ${encodeURIComponent(project)}`;
    window.open(`https://wa.me/201013480967?text=${message}`,'_blank','noopener,noreferrer');
  });
}
