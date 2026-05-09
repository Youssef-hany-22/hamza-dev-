(function(){
  'use strict';
  const H=document.documentElement;

  /* scroll progress */
  const spb=document.getElementById('spb');
  const btt=document.getElementById('btt');
  const nav=document.getElementById('nav');
  const secs=[...document.querySelectorAll('section[id]')];
  const nls=[...document.querySelectorAll('.n-links a')];

  function onScroll(){
    const sy=window.scrollY;
    const max=document.body.scrollHeight-window.innerHeight;
    spb.style.width=(sy/max*100)+'%';
    nav.classList.toggle('stuck',sy>50);
    btt.classList.toggle('vis',sy>400);
    let cur='';
    secs.forEach(s=>{if(sy>=s.offsetTop-120) cur=s.id});
    nls.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
  }
  window.addEventListener('scroll',onScroll,{passive:true});

  /* mobile drawer */
  const burg=document.getElementById('burg');
  const drw=document.getElementById('drw');
  const drwX=document.getElementById('drwX');
  function openDrw(){drw.classList.add('open');burg.classList.add('open');
    burg.setAttribute('aria-expanded','true');document.body.style.overflow='hidden'}
  function closeDrw(){drw.classList.remove('open');burg.classList.remove('open');
    burg.setAttribute('aria-expanded','false');document.body.style.overflow=''}
  burg.addEventListener('click',()=>drw.classList.contains('open')?closeDrw():openDrw());
  drwX.addEventListener('click',closeDrw);
  drw.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeDrw));

  /* theme */
  const themeBtn=document.getElementById('themeBtn');
  let dark=localStorage.getItem('theme')==='dark';
  function applyTheme(){
    H.setAttribute('data-theme',dark?'dark':'light');
    themeBtn.textContent=dark?'☀️':'🌙';
  }
  applyTheme();
  themeBtn.addEventListener('click',()=>{
    dark=!dark;localStorage.setItem('theme',dark?'dark':'light');applyTheme();
    showToast(dark?'تم تفعيل الوضع الليلي 🌙':'تم تفعيل الوضع النهاري ☀️','🎨');
  });

  /* language */
  const langBtn=document.getElementById('langBtn');
  let ar=localStorage.getItem('lang')!=='en';
  function applyLang(lng){
    H.setAttribute('data-lang',lng);H.setAttribute('lang',lng);
    H.setAttribute('dir',lng==='ar'?'rtl':'ltr');
    document.body.style.fontFamily=lng==='ar'?"'Cairo','Poppins',sans-serif":"'Poppins','Inter',sans-serif";
    document.querySelectorAll('[data-ar][data-en]').forEach(el=>{
      const t=lng==='ar'?el.dataset.ar:el.dataset.en;
      if(el.tagName==='INPUT'||el.tagName==='TEXTAREA') el.placeholder=t;
      else el.textContent=t;
    });
    document.getElementById('cn').placeholder=lng==='ar'?'مثال: أحمد محمد':'e.g. John Smith';
    document.getElementById('ce').placeholder='you@example.com';
    document.getElementById('cm').placeholder=lng==='ar'?'أخبرنا عن مشروعك...':'Tell us about your project...';
  }
  applyLang(ar?'ar':'en');
  langBtn.addEventListener('click',()=>{
    ar=!ar;localStorage.setItem('lang',ar?'ar':'en');
    applyLang(ar?'ar':'en');
    showToast(ar?'تم التبديل للعربية 🌐':'Switched to English 🌐','🌐');
  });

  /* reveal */
  const ro=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}});
  },{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

  /* skill bars */
  const so=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');so.unobserve(e.target)}});
  },{threshold:.3});
  document.querySelectorAll('.skb-fl').forEach(s=>so.observe(s));

  /* form */
  const cf=document.getElementById('cf');
  const fb=document.getElementById('fb');
  const fw=document.getElementById('fw');
  const fo=document.getElementById('fo');
  const cn=document.getElementById('cn'),ce=document.getElementById('ce'),cm=document.getElementById('cm');
  const ne=document.getElementById('ne'),ee=document.getElementById('ee'),me=document.getElementById('me');

  function se(i,e){i.classList.add('err');e.classList.add('show')}
  function ce2(i,e){i.classList.remove('err');e.classList.remove('show')}

  cn.addEventListener('input',()=>{if(cn.value.trim().length>=3) ce2(cn,ne)});
  ce.addEventListener('input',()=>{if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ce.value)) ce2(ce,ee)});
  cm.addEventListener('input',()=>{if(cm.value.trim().length>=20) ce2(cm,me)});

  cf.addEventListener('submit',ev=>{
    ev.preventDefault();
    let ok=true;
    if(cn.value.trim().length<3){se(cn,ne);ok=false} else ce2(cn,ne);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ce.value)){se(ce,ee);ok=false} else ce2(ce,ee);
    if(cm.value.trim().length<20){se(cm,me);ok=false} else ce2(cm,me);
    if(!ok) return;
    fb.classList.add('loading');fb.disabled=true;
    setTimeout(()=>{
      fb.classList.remove('loading');fb.disabled=false;
      fw.style.display='none';fo.classList.add('show');
      showToast(H.getAttribute('data-lang')==='ar'?'تم إرسال رسالتك ✅':'Message sent! ✅','🎉');
    },1800);
  });

  /* smooth scroll */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const t=document.querySelector(a.getAttribute('href'));
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}
    });
  });

  /* back to top */
  btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  /* toast */
  function showToast(msg,ico='✅'){
    const el=document.getElementById('toast');
    document.getElementById('tTxt').textContent=msg;
    document.getElementById('tIco').textContent=ico;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t=setTimeout(()=>el.classList.remove('show'),3600);
  }
})();