/* ==========================================================================
   SariScan Landing Website Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Sticky Navbar & Mobile Navigation
     ========================================================================== */
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle Mobile Menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close Mobile Menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ==========================================================================
     2. Active Navbar Links Highlighting on Scroll
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a.nav-item');

  const activeLinkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '-15% 0px -45% 0px' // offset for header height and screen scroll
  });

  sections.forEach(section => {
    activeLinkObserver.observe(section);
  });


  /* ==========================================================================
     3. Intersection Observer (Scroll Reveal)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to track again
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08, // trigger when 8% of element is visible
    rootMargin: '0px 0px -40px 0px' // offset trigger point slightly
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* ==========================================================================
     4. Draggable Before vs After Slider
     ========================================================================== */
  const comparisonWrapper = document.querySelector('.comparison-wrapper');
  const comparisonInput = document.querySelector('.comparison-slider-input');

  if (comparisonInput && comparisonWrapper) {
    comparisonInput.addEventListener('input', (e) => {
      const val = e.target.value;
      comparisonWrapper.style.setProperty('--clip-percent', `${val}%`);
    });
  }


  /* ==========================================================================
     5. App Screen Carousel
     ========================================================================== */
  const track = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevButton = document.querySelector('.carousel-arrow-prev');
  const nextButton = document.querySelector('.carousel-arrow-next');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let itemsPerView = window.innerWidth > 768 ? 2 : 1;
    let maxIndex = Math.max(0, slides.length - itemsPerView);

    // Create pagination dots
    const makeDots = () => {
      dotsContainer.innerHTML = '';
      const totalDots = slides.length - itemsPerView + 1;
      for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dotsContainer.appendChild(dot);
      }
    };

    makeDots();
    let dots = document.querySelectorAll('.carousel-dot');

    const updateCarousel = () => {
      itemsPerView = window.innerWidth > 768 ? 2 : 1;
      maxIndex = Math.max(0, slides.length - itemsPerView);
      
      // Keep index in bounds
      if (currentIndex > maxIndex) currentIndex = maxIndex;

      // Translate the track
      const slidePercentWidth = 100 / itemsPerView;
      track.style.transform = `translateX(-${currentIndex * slidePercentWidth}%)`;

      // Update dots
      dots = document.querySelectorAll('.carousel-dot');
      dots.forEach((dot, idx) => {
        if (idx === currentIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const attachDotListeners = () => {
      dots = document.querySelectorAll('.carousel-dot');
      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          currentIndex = idx;
          updateCarousel();
        });
      });
    };

    attachDotListeners();

    // Next Button click
    nextButton.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0; // wrap around
      }
      updateCarousel();
    });

    // Prev Button click
    prevButton.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex; // wrap to end
      }
      updateCarousel();
    });

    // Handle Window Resize
    window.addEventListener('resize', () => {
      const oldItemsPerView = itemsPerView;
      itemsPerView = window.innerWidth > 768 ? 2 : 1;
      if (oldItemsPerView !== itemsPerView) {
        // Re-initialize dots on view size threshold change
        currentIndex = 0;
        makeDots();
        attachDotListeners();
        updateCarousel();
      }
    });

    // Touch Swipe Support
    let startX = 0;
    let endX = 0;

    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
      const threshold = 50; // swipe threshold in pixels
      if (startX - endX > threshold) {
        // Swiped left, go next
        if (currentIndex < maxIndex) {
          currentIndex++;
          updateCarousel();
        }
      } else if (endX - startX > threshold) {
        // Swiped right, go prev
        if (currentIndex > 0) {
          currentIndex--;
          updateCarousel();
        }
      }
    };
  }


  /* ==========================================================================
     6. Pricing Tiers Switcher
     ========================================================================== */
  const pricingSwitch = document.querySelector('.pricing-switch');
  const switchLabels = document.querySelectorAll('.pricing-switch-label');
  const pricingAmounts = document.querySelectorAll('.pricing-card .amount');
  const pricingPeriods = document.querySelectorAll('.pricing-card .period');

  if (pricingSwitch) {
    const plans = {
      monthly: [
        { amount: '0', period: '/month' },
        { amount: '99', period: '/month' },
        { amount: '249', period: '/month' }
      ],
      yearly: [
        { amount: '0', period: '/year' },
        { amount: '999', period: '/year' },
        { amount: '2,499', period: '/year' }
      ]
    };

    const togglePricing = (isYearly) => {
      if (isYearly) {
        pricingSwitch.classList.add('yearly');
        switchLabels[0].classList.remove('active');
        switchLabels[1].classList.add('active');
        
        // Update amounts with transition effect
        pricingAmounts.forEach((el, index) => {
          el.style.opacity = 0;
          el.style.transform = 'scale(0.8)';
          setTimeout(() => {
            el.textContent = plans.yearly[index].amount;
            el.style.opacity = 1;
            el.style.transform = 'scale(1)';
          }, 200);
        });

        // Update periods
        pricingPeriods.forEach((el, index) => {
          el.textContent = plans.yearly[index].period;
        });
      } else {
        pricingSwitch.classList.remove('yearly');
        switchLabels[0].classList.add('active');
        switchLabels[1].classList.remove('active');

        // Update amounts
        pricingAmounts.forEach((el, index) => {
          el.style.opacity = 0;
          el.style.transform = 'scale(0.8)';
          setTimeout(() => {
            el.textContent = plans.monthly[index].amount;
            el.style.opacity = 1;
            el.style.transform = 'scale(1)';
          }, 200);
        });

        // Update periods
        pricingPeriods.forEach((el, index) => {
          el.textContent = plans.monthly[index].period;
        });
      }
    };

    // Toggle switch click
    pricingSwitch.addEventListener('click', () => {
      const isYearly = !pricingSwitch.classList.contains('yearly');
      togglePricing(isYearly);
    });

    // Label clicks
    switchLabels[0].addEventListener('click', () => togglePricing(false));
    switchLabels[1].addEventListener('click', () => togglePricing(true));
  }
});
