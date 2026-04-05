window.addEventListener('load', () => document.body.classList.add('loaded'));

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile menu
  function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
  }

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('open');
    });
  });

  // Intersection Observer for reveal + skill bars
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill bars inside revealed elements
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.classList.add('animated');
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

  // Also observe skill categories directly for bar animation
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach((bar, i) => {
          setTimeout(() => bar.classList.add('animated'), i * 120);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

  // Form submission - show success state
  function handleSubmit(e) {
    e.preventDefault();
    const fname   = document.getElementById('fname').value.trim();
    const lname   = document.getElementById('lname').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const btn     = document.querySelector('.btn-submit');

    // Validate required fields: email + subject
    if (!email || !subject) {
      btn.textContent = '⚠️ Email & Subject are required';
      btn.style.background = '#e74c3c';
      setTimeout(() => {
        btn.textContent = 'Send Message ✉️';
        btn.style.background = '';
      }, 2500);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      btn.textContent = '⚠️ Invalid email address';
      btn.style.background = '#e74c3c';
      setTimeout(() => {
        btn.textContent = 'Send Message ✉️';
        btn.style.background = '';
      }, 2500);
      return;
    }

    // Show loading state
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate send delay then show success
    setTimeout(() => {
      document.getElementById('contactForm').style.display = 'none';
      const success = document.getElementById('contactSuccess');
      success.classList.add('visible');
    }, 800);
  }

  // Reset form back to initial state
  function resetForm() {
    document.getElementById('contactForm').style.display = '';
    document.getElementById('contactSuccess').classList.remove('visible');
    // Clear fields
    ['fname','lname','email','subject','message'].forEach(id => {
      document.getElementById(id).value = '';
    });
    const btn = document.querySelector('.btn-submit');
    if (btn) { btn.textContent = 'Send Message ✉️'; btn.disabled = false; }
  }