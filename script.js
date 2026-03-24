document.addEventListener('DOMContentLoaded', () => {

  // Current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Custom Cursor
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate update for the dot
    if (cursor) {
      cursor.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0)`;
    }
  });

  // Smooth lerp for the ring
  function render() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    if (cursorRing) {
      cursorRing.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  // Add hover effects for interactive elements to enlarge cursor ring
  const interactives = document.querySelectorAll('a, .project-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursorRing) cursorRing.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(1.5)`;
      if (cursorRing) cursorRing.style.borderColor = 'var(--text)';
    });
    el.addEventListener('mouseleave', () => {
      if (cursorRing) cursorRing.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(1)`;
      if (cursorRing) cursorRing.style.borderColor = 'var(--accent)';
    });
  });

  // Scroll Reveal Animations using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

});
