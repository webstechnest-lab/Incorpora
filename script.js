// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('nav-hamburger');
  const navMobile = document.getElementById('nav-mobile');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      navMobile.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    const mobileLinks = navMobile.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
      });
    });
  }

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    if (hamburger && navMobile && !hamburger.contains(event.target) && !navMobile.contains(event.target)) {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
    }
  });

  // Scroll effect on navigation
  window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (nav) {
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
  });

  // Reveal animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // Make reveal elements visible immediately if already in viewport on page load
  setTimeout(() => {
    revealElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        element.classList.add('visible');
      }
    });
  }, 100);
});
