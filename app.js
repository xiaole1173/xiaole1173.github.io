(() => {
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const gallery = window.matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference)');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-media img');
  const work = document.querySelector('#work');
  const about = document.querySelector('#about');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const steps = Array.from(document.querySelectorAll('[data-project-index]'));
  const screens = Array.from(document.querySelectorAll('[data-stage-index]'));
  const tabs = Array.from(document.querySelectorAll('[data-select-project]'));
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  let activeProject = -1;
  let pendingFrame = 0;

  function setActiveProject(index) {
    if (activeProject === index) return;
    activeProject = index;
    steps.forEach((step, stepIndex) => {
      step.classList.toggle('is-active', stepIndex === index);
    });
    screens.forEach((screen, screenIndex) => {
      const active = screenIndex === index;
      screen.classList.toggle('is-active', active);
      screen.setAttribute('aria-hidden', String(!active));
      const button = screen.querySelector('button');
      if (button) button.tabIndex = active ? 0 : -1;
    });
    tabs.forEach((tab, tabIndex) => {
      tab.setAttribute('aria-pressed', String(tabIndex === index));
    });
  }

  function updateNavigation() {
    const guide = window.innerHeight * .42;
    let current = '';
    if (about.getBoundingClientRect().top <= guide) {
      current = '#about';
    } else if (work.getBoundingClientRect().top <= guide) {
      current = '#work';
    }
    navLinks.forEach(link => {
      if (link.hash === current) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateScroll() {
    pendingFrame = 0;
    const y = window.scrollY;
    const available = document.documentElement.scrollHeight - window.innerHeight;
    const progressValue = available > 0 ? Math.max(0, Math.min(1, y / available)) : 0;
    progress.style.transform = 'scaleX(' + progressValue + ')';
    header.classList.toggle('is-scrolled', y > 28);
    updateNavigation();

    if (!motion.matches && window.innerWidth > 780 && y < hero.offsetHeight) {
      heroImage.style.setProperty('--hero-shift', Math.min(27, y * .045) + 'px');
    } else {
      heroImage.style.removeProperty('--hero-shift');
    }

    if (gallery.matches && steps.length) {
      const focusLine = window.innerHeight * .48;
      let nearest = 0;
      let distance = Infinity;
      steps.forEach((step, index) => {
        const bounds = step.getBoundingClientRect();
        const center = bounds.top + bounds.height / 2;
        const nextDistance = Math.abs(center - focusLine);
        if (nextDistance < distance) {
          distance = nextDistance;
          nearest = index;
        }
      });
      setActiveProject(nearest);
    }
  }

  function queueScrollUpdate() {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(updateScroll);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      setActiveProject(index);
      steps[index].scrollIntoView({ behavior: motion.matches ? 'auto' : 'smooth', block: 'center' });
    });
  });

  root.classList.add('enhanced');
  setActiveProject(0);

  if (!motion.matches) {
    root.classList.add('animate-hero');
    if ('IntersectionObserver' in window) {
      root.classList.add('animate-reveals');
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: .12 });
      revealItems.forEach(item => observer.observe(item));
    }
  }

  motion.addEventListener('change', () => {
    if (motion.matches) {
      root.classList.remove('animate-hero', 'animate-reveals');
      revealItems.forEach(item => item.classList.add('is-visible'));
    }
    queueScrollUpdate();
  });
  gallery.addEventListener('change', queueScrollUpdate);
  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  window.addEventListener('resize', queueScrollUpdate, { passive: true });
  queueScrollUpdate();

  const lightbox = document.querySelector('#lightbox');
  const lightboxTitle = document.querySelector('#lightbox-title');
  const lightboxImage = lightbox.querySelector('.lightbox-image');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  let returnFocus = null;

  document.querySelectorAll('[data-shot-title]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const image = trigger.querySelector('img');
      if (typeof lightbox.showModal !== 'function') {
        window.open(image.currentSrc || image.src, '_blank', 'noopener');
        return;
      }
      returnFocus = trigger;
      lightboxTitle.textContent = trigger.dataset.shotTitle;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightbox.showModal();
      lightboxClose.focus();
    });
  });

  lightboxClose.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    lightboxImage.removeAttribute('src');
    if (returnFocus) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });
})();
