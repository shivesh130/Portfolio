// reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // resume preview modal
  function openResume(){
    document.getElementById('resume-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeResume(){
    document.getElementById('resume-modal').classList.remove('open');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeResume();
  });

  document.querySelectorAll('#mobile-menu a').forEach(a=>{
    a.addEventListener('click', ()=> document.getElementById('mobile-menu').classList.remove('open'));
  });

  const burger = document.querySelector('.burger');
  burger?.addEventListener('click', ()=>{
    document.getElementById('mobile-menu').classList.toggle('open');
  });

  document.querySelector('.resume-open')?.addEventListener('click', openResume);
  document.querySelector('.resume-modal .backdrop')?.addEventListener('click', closeResume);
  document.querySelector('.resume-actions .icon-btn:last-child')?.addEventListener('click', closeResume);

  window.addEventListener('resize', ()=>{
    if(window.innerWidth > 860){
      document.getElementById('mobile-menu').classList.remove('open');
    }
  });
