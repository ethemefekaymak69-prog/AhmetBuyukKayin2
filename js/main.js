// Shared site JS
(function(){
  // Navbar scroll
  const nav = document.querySelector('.nav');
  if(nav){
    const onScroll = () => {
      if(window.scrollY > 30) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');
  if(hamburger && mobileMenu){
    hamburger.addEventListener('click', ()=>mobileMenu.classList.add('open'));
    mobileClose && mobileClose.addEventListener('click', ()=>mobileMenu.classList.remove('open'));
    mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileMenu.classList.remove('open')));
  }

  // Hero word stagger
  document.querySelectorAll('.hero-title').forEach(el=>{
    if(el.dataset.split) return;
    el.dataset.split = '1';
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w,i)=>`<span class="word" style="animation-delay:${i*0.15}s">${w}</span>`).join(' ');
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.reveal,.reveal-left').forEach((el,i)=>{
    if(el.classList.contains('reveal-left')) el.style.setProperty('--i', i%9);
    io.observe(el);
  });

  // Counter animation
  const counterIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = (el.dataset.count.includes('.'))?1:0;
      const dur = 1400; const start = performance.now();
      function tick(now){
        const p = Math.min(1,(now-start)/dur);
        const eased = 1-Math.pow(1-p,3);
        const val = (target*eased).toFixed(decimals);
        el.textContent = val + suffix;
        if(p<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  },{threshold:.4});
  document.querySelectorAll('[data-count]').forEach(el=>counterIO.observe(el));

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click',()=>{
      const item = q.parentElement;
      item.classList.toggle('open');
    });
  });

  // Page fade-in on load
  document.body.style.opacity = 0;
  requestAnimationFrame(()=>{
    document.body.style.transition = 'opacity .4s ease';
    document.body.style.opacity = 1;
  });
})();
