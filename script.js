 // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    document.querySelector('nav').style.background =
      window.scrollY > 40 ? 'rgba(4,13,33,0.92)' : 'rgba(4,13,33,0.7)';
  });