document.addEventListener('DOMContentLoaded', () => {
  // Sticky header state
  const header = document.getElementById('site-header');
  const toggleHeaderScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  toggleHeaderScroll();
  window.addEventListener('scroll', toggleHeaderScroll, { passive: true });

  // Mobile navigation toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active navigation highlight on scroll
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const updateActiveNav = () => {
    let current = 'home';
    sections.forEach((section) => {
      if (section.offsetParent === null) return;
      const top = section.offsetTop - 130;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // Pricing Monthly / Yearly toggle
  const billingBtns = document.querySelectorAll('.billing-btn');
  const priceBlocks = document.querySelectorAll('.plan-price');
  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      priceBlocks.forEach((priceEl) => {
        const amountEl = priceEl.querySelector('.amount');
        const periodEl = priceEl.querySelector('.period');
        if (mode === 'yearly') {
          amountEl.textContent = priceEl.dataset.yearly;
          periodEl.textContent = '/mo (billed yearly)';
        } else {
          amountEl.textContent = priceEl.dataset.monthly;
          periodEl.textContent = '/mo';
        }
      });
    });
  });

  // Testimonial carousel
  const testimonials = [
    {
      quote:
        '“Working with Varag IT Solutions transformed our digital footprint from day one. Their attention to layout detail, speed optimization, and strategic clarity doubled our inbound qualified leads within two months.”',
      name: 'Robert M. Smith',
      role: 'Marketing Director',
      avatar: 'assets/images/team-1.jpg',
    },
    {
      quote:
        '“The Varag IT Solutions team delivered our new platform ahead of schedule with razor-sharp UI consistency and measurable conversion lifts across every landing funnel.”',
      name: 'Elena Vance',
      role: 'VP of Product, Northstar',
      avatar: 'assets/images/team-2.jpg',
    },
    {
      quote:
        '“From brand architecture to interactive engineering, their craft stands out immediately. Our bounce rate dropped 34% in the first week after launch.”',
      name: 'Marcus Reed',
      role: 'Founder, Flux Labs',
      avatar: 'assets/images/team-3.jpg',
    },
  ];
  let tIdx = 0;
  const quoteEl = document.getElementById('testimonial-quote');
  const nameEl = document.getElementById('testimonial-name');
  const roleEl = document.getElementById('testimonial-role');
  const avatarEl = document.getElementById('testimonial-avatar');

  const renderTestimonial = (index) => {
    const item = testimonials[index];
    quoteEl.textContent = item.quote;
    nameEl.textContent = item.name;
    roleEl.textContent = item.role;
    avatarEl.src = item.avatar;
  };

  document.getElementById('t-prev')?.addEventListener('click', () => {
    tIdx = (tIdx - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(tIdx);
  });

  document.getElementById('t-next')?.addEventListener('click', () => {
    tIdx = (tIdx + 1) % testimonials.length;
    renderTestimonial(tIdx);
  });

  // Video modal
  const videoModal = document.getElementById('video-modal');
  const openVideoBtn = document.getElementById('open-video-modal');
  const closeVideoBtn = document.getElementById('close-video-modal');

  const closeModal = (modal) => {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  };

  openVideoBtn?.addEventListener('click', () => {
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
  });

  closeVideoBtn?.addEventListener('click', () => closeModal(videoModal));
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) closeModal(videoModal);
  });

  // Gallery Lightbox
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeLightboxBtn = document.getElementById('close-lightbox');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.full;
      lightboxImg.alt = item.dataset.caption || 'Gallery preview';
      lightboxCaption.textContent = item.dataset.caption || '';
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  closeLightboxBtn?.addEventListener('click', () => closeModal(lightboxModal));
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeModal(lightboxModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(videoModal);
      closeModal(lightboxModal);
    }
  });

  // Contact form submission via FormSubmit (GitHub Pages compatible)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  let formStatusTimer = null;

  const setFormStatus = (text, isError = false) => {
    if (!formStatus) return;
    clearTimeout(formStatusTimer);
    formStatus.textContent = text;
    formStatus.classList.toggle('is-error', isError);
    if (text && !isError) {
      formStatusTimer = setTimeout(() => {
        formStatus.textContent = '';
      }, 3000);
    }
  };

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (window.location.protocol === 'file:') {
      setFormStatus('Please open this page from https://varag.in/ or a local server (not file://) to send messages.', true);
      return;
    }

    const honey = contactForm.elements._honey?.value?.trim();
    if (honey) {
      contactForm.reset();
      setFormStatus('Thanks for contacting us, we will reach you soon.');
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const btnLabel = submitBtn?.querySelector('span');
    const originalLabel = btnLabel?.textContent || 'Send Now';

    if (submitBtn) submitBtn.disabled = true;
    if (btnLabel) btnLabel.textContent = 'Sending...';
    setFormStatus('');

    const payload = {
      name: contactForm.elements.name.value.trim(),
      email: contactForm.elements.email.value.trim(),
      service: contactForm.elements.service.value,
      message: contactForm.elements.message.value.trim(),
      _subject: 'New Contact Inquiry — Varag.in',
      _template: 'table',
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@varag.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const rawText = await response.text();
      let data = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        console.error('FormSubmit non-JSON response:', response.status, rawText);
      }
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (!isSuccess) {
        console.error('FormSubmit error:', response.status, data);
        throw new Error(
          data.message || `Submission failed (HTTP ${response.status}). Check info@varag.in for a FormSubmit activation email or try again.`
        );
      }

      contactForm.reset();
      setFormStatus('Thanks for contacting us, we will reach you soon.');
    } catch (err) {
      setFormStatus(err.message || 'Could not send your message right now. Please email us at info@varag.in.', true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnLabel) btnLabel.textContent = originalLabel;
    }
  });

  // Newsletter feedback
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input');
    if (input) {
      input.value = '';
      input.placeholder = 'Subscribed ✓';
    }
  });

  // Team Owl Carousel
  if (window.jQuery && window.jQuery.fn.owlCarousel) {
    window.jQuery('#team-carousel').owlCarousel({
      loop: true,
      margin: 22,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 3200,
      autoplayHoverPause: true,
      smartSpeed: 650,
      navText: ['<span aria-hidden="true">←</span>', '<span aria-hidden="true">→</span>'],
      responsive: {
        0: { items: 1 },
        640: { items: 2 },
        992: { items: 3 },
      },
    });
  }

  // Back to top button
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
