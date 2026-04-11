(function () {
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  function setCurrentLinkByHash(hash) {
    const links = document.querySelectorAll('nav a[href]');
    links.forEach(function (a) {
      const href = a.getAttribute('href');
      if (!href) return;
      if (href === hash) a.setAttribute('aria-current', 'page');
      else if (href && href.startsWith('#')) a.removeAttribute('aria-current');
    });
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', function (e) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href]');
      if (!link) return;
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', function (e) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (nav.contains(target) || navToggle.contains(target)) return;
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const path = (window.location.pathname || '').split('/').pop() || 'index.html';
  const links = document.querySelectorAll('nav a[href]');

  const hasHashNav = Array.from(links).some(function (a) {
    const href = a.getAttribute('href');
    return !!href && href.startsWith('#');
  });

  if (!hasHashNav) {
    links.forEach(function (a) {
      const href = a.getAttribute('href');
      if (!href) return;
      const normalized = href.split('/').pop();
      if (normalized === path) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    return;
  }

  if (window.location.hash) {
    setCurrentLinkByHash(window.location.hash);
  } else {
    setCurrentLinkByHash('#hero');
  }

  window.addEventListener('hashchange', function () {
    setCurrentLinkByHash(window.location.hash || '#hero');
  });

  const sectionIds = Array.from(links)
    .map(function (a) {
      const href = a.getAttribute('href') || '';
      return href.startsWith('#') ? href.slice(1) : '';
    })
    .filter(Boolean);

  const sections = sectionIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        let best = null;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (!best) best = entry;
          else if (entry.intersectionRatio > best.intersectionRatio) best = entry;
        });
        if (!best) return;
        setCurrentLinkByHash('#' + best.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
