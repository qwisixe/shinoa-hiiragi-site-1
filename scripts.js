// scripts.js — language toggle, navigation, lightbox
(function(){
  const langSelect = document.getElementById('lang-select');
  const sections = Array.from(document.querySelectorAll('.section'));
  const buttons = Array.from(document.querySelectorAll('.nav button'));
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbClose = document.getElementById('lb-close');

  function setLang(lang){
    document.querySelectorAll('[data-lang]').forEach(el=>{
      const v = el.getAttribute('data-lang');
      el.style.display = (v===lang)?'block':'none';
    });
  }

  langSelect.addEventListener('change',e=>setLang(e.target.value));
  setLang(langSelect.value);

  buttons.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const target = btn.getAttribute('data-section');
      sections.forEach(s=>s.id===target? s.removeAttribute('hidden') : s.setAttribute('hidden',''));
      window.scrollTo({top:0,behavior:'smooth'});
    });
  });

  // lightbox
  document.querySelectorAll('.gallery-grid img').forEach(img=>{
    img.addEventListener('click',()=>{
      lbImg.src = img.dataset.full || img.src;
      lb.removeAttribute('hidden');
    });
  });
  lbClose.addEventListener('click',()=>lb.setAttribute('hidden',''));
  lb.addEventListener('click',(e)=>{ if(e.target===lb) lb.setAttribute('hidden','') });
})();
