/**
 * ========================================================
 * Jameel Nabeeamode — Portfolio Website
 * script.js — Main JavaScript File
 * ========================================================
 * Features:
 *   - Typing effect in hero section
 *   - Navbar scroll effect (background change)
 *   - Active nav link highlighting on scroll
 *   - Smooth scrolling for navigation
 *   - Mobile nav auto-close on link click
 *   - Back to top button
 *   - Contact form validation
 *   - Reveal-on-scroll animations (IntersectionObserver)
 * ========================================================
 */

document.addEventListener('DOMContentLoaded', function () {

  /* =====================================================
   * 1. TYPING EFFECT
   * ===================================================== */
  const typedTextEl = document.getElementById('typed-text');

  if (typedTextEl) {
    const phrases = [
      'a Packaged App Development Associate',
      'an Enterprise Integration Analyst',
      'an SQL & Oracle ERPC Apprentice',
      'a Process Improvement Advocate',
      'a Software Engineering Graduate'
    ];

    let phraseIndex = 0;   // Current phrase in the array
    let charIndex = 0;     // Current character position
    let isDeleting = false; // Whether we are deleting text
    let typingSpeed = 80;  // Base typing speed in ms

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        // Remove one character
        typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40; // Faster when deleting
      } else {
        // Add one character
        typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80; // Normal speed when typing
      }

      // Finished typing the full phrase
      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause before deleting
      }

      // Finished deleting the phrase
      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length; // Move to next phrase
        typingSpeed = 500; // Pause before typing next
      }

      setTimeout(typeEffect, typingSpeed);
    }

    // Start typing after a short initial delay
    setTimeout(typeEffect, 1000);
  }


  /* =====================================================
   * 2. NAVBAR SCROLL EFFECT
   * ===================================================== */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  // Run on load in case page is already scrolled
  handleNavbarScroll();


  /* =====================================================
   * 3. ACTIVE NAV LINK ON SCROLL
   * ===================================================== */
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveLink() {
    const scrollPos = window.scrollY + 120; // Offset for navbar height

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink);
  // Run on load
  highlightActiveLink();


  /* =====================================================
   * 4. SMOOTH SCROLLING FOR NAV LINKS
   * ===================================================== */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Only handle internal anchor links
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(href);

        if (targetSection) {
          const navbarHeight = navbar ? navbar.offsetHeight : 0;
          const targetPosition = targetSection.offsetTop - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });


  /* =====================================================
   * 5. MOBILE NAV — CLOSE ON LINK CLICK
   * ===================================================== */
  const navCollapse = document.getElementById('navMenu');
  const navToggler = document.querySelector('.navbar-toggler');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      // If mobile menu is open, close it
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        } else {
          // Fallback: manually remove 'show' class
          navCollapse.classList.remove('show');
        }
        // Update toggler aria state
        if (navToggler) {
          navToggler.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });


  /* =====================================================
   * 6. BACK TO TOP BUTTON
   * ===================================================== */
  const backToTopBtn = document.getElementById('backToTop');

  function handleBackToTop() {
    if (!backToTopBtn) return;
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* =====================================================
   * 7. CONTACT FORM VALIDATION
   * ===================================================== */
  // const contactForm = document.getElementById('contactForm');
  // const formSuccess = document.getElementById('formSuccess');

  // if (contactForm) {
  //   contactForm.addEventListener('submit', function (e) {
  //     e.preventDefault();

  //     // Get field values
  //     const nameVal = document.getElementById('name').value.trim();
  //     const emailVal = document.getElementById('email').value.trim();
  //     const subjectVal = document.getElementById('subject').value.trim();
  //     const messageVal = document.getElementById('message').value.trim();

  //     // Email regex pattern
  //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  //     // Reset custom validity
  //     const fields = contactForm.querySelectorAll('.form-control');
  //     fields.forEach(function (field) {
  //       field.classList.remove('is-invalid');
  //     });

  //     let isValid = true;

  //     // Validate Name
  //     if (!nameVal) {
  //       document.getElementById('name').classList.add('is-invalid');
  //       isValid = false;
  //     }

  //     // Validate Email
  //     if (!emailVal || !emailRegex.test(emailVal)) {
  //       document.getElementById('email').classList.add('is-invalid');
  //       isValid = false;
  //     }

  //     // Validate Subject
  //     if (!subjectVal) {
  //       document.getElementById('subject').classList.add('is-invalid');
  //       isValid = false;
  //     }

  //     // Validate Message
  //     if (!messageVal) {
  //       document.getElementById('message').classList.add('is-invalid');
  //       isValid = false;
  //     }

  //     if (!isValid) {
  //       // Mark form as validated to show Bootstrap feedback styles
  //       contactForm.classList.add('was-validated');
  //       return;
  //     }

  //     // Validation passed — show success message
  //     contactForm.style.display = 'none';
  //     if (formSuccess) {
  //       formSuccess.style.display = 'flex';
  //     }

  //     // Reset form after 4 seconds and show it again
  //     setTimeout(function () {
  //       contactForm.reset();
  //       contactForm.classList.remove('was-validated');
  //       fields.forEach(function (field) {
  //         field.classList.remove('is-invalid');
  //       });
  //       contactForm.style.display = 'block';
  //       if (formSuccess) {
  //         formSuccess.style.display = 'none';
  //       }
  //     }, 4000);
  //   });

  //   // Remove invalid state on input
  //   const formFields = contactForm.querySelectorAll('.form-control');
  //   formFields.forEach(function (field) {
  //     field.addEventListener('input', function () {
  //       this.classList.remove('is-invalid');
  //     });
  //   });
  // }

  /* =====================================================
 * 7.1 CONTACT FORM — VALIDATION & EMAILJS SUBMISSION
 * ===================================================== */

  // Initialize EmailJS
  // (function () {
  //   emailjs.init({
  //     publicKey: "44N3y0a2uhT-oGEMQ"
  //   });
  // })();

  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');

  if (contactForm) {
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Helper: validate one field
    function validateField(field, extraCheck) {
      const val = field.value.trim();
      const isOk = val !== '' && (extraCheck ? extraCheck(val) : true);

      field.classList.toggle('is-invalid', !isOk);
      field.classList.toggle('is-valid', isOk);

      return isOk;
    }

    // Real-time validation while typing
    const formFields = contactForm.querySelectorAll('.form-control');

    formFields.forEach(function (field) {
      field.addEventListener('input', function () {
        if (this.id === 'email') {
          validateField(this, function (v) {
            return emailRegex.test(v);
          });
        } else {
          validateField(this);
        }
      });
    });

    // Submit handler
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide previous messages
      if (formSuccess) formSuccess.style.display = 'none';
      if (formError) formError.style.display = 'none';

      // Grab fields
      const nameField = document.getElementById('name');
      const emailField = document.getElementById('email');
      const subjectField = document.getElementById('subject');
      const messageField = document.getElementById('message');

      // Validate all fields
      let isValid = true;

      if (!validateField(nameField)) isValid = false;
      if (!validateField(emailField, function (v) { return emailRegex.test(v); })) isValid = false;
      if (!validateField(subjectField)) isValid = false;
      if (!validateField(messageField)) isValid = false;

      contactForm.classList.add('was-validated');

      if (!isValid) return;

      // Disable submit button and show spinner
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      // EmailJS template parameters
      const templateParams = {
        name: nameField.value.trim(),
        email: emailField.value.trim(),
        subject: subjectField.value.trim(),
        message: messageField.value.trim(),
        to_email: 'jameel1564@gmail.com'
      };

      emailjs.send('service_JNA15642802', 'template_90aclyq', templateParams)
        .then(function () {
          // Success
          contactForm.style.display = 'none';
          if (formSuccess) formSuccess.style.display = 'flex';

          // Reset form after 6 seconds
          setTimeout(function () {
            contactForm.reset();
            contactForm.classList.remove('was-validated');

            formFields.forEach(function (field) {
              field.classList.remove('is-invalid', 'is-valid');
            });

            contactForm.style.display = 'block';
            if (formSuccess) formSuccess.style.display = 'none';

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }, 6000);
        })
        .catch(function (err) {
          // Failure
          console.error('EmailJS error:', err);

          if (formError) formError.style.display = 'flex';

          submitBtn.disabled = false;
          submitBtn.innerHTML = originalLabel;

          // Auto-hide error after 5 seconds
          setTimeout(function () {
            if (formError) formError.style.display = 'none';
          }, 5000);
        });
    });
  }


  /* =====================================================
   * 8. REVEAL ON SCROLL (Intersection Observer)
   * ===================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Unobserve after revealing for performance
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all elements if IntersectionObserver not supported
    revealElements.forEach(function (el) {
      el.classList.add('active');
    });
  }

}); // End DOMContentLoaded
