// ----- Mobile menu toggle -----
      const menu = document.querySelector('.menu');
      const links = document.querySelector('.navlinks');

      menu.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
      });

      // Close the menu after tapping a link
      links.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', () => {
          links.classList.remove('open');
          menu.setAttribute('aria-expanded', 'false');
        })
      );

      // ----- Highlight the nav link of the section in view -----
      const sections = [...document.querySelectorAll('main section[id]')];
      const navAnchors = [...document.querySelectorAll('.navlinks a')];

      const observer = new IntersectionObserver(
        entries =>
          entries.forEach(e => {
            if (e.isIntersecting) {
              navAnchors.forEach(a =>
                a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
              );
            }
          }),
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach(s => observer.observe(s));

      // ----- Fade-in on scroll -----
      const revealObserver = new IntersectionObserver(
        entries =>
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add('visible');
              revealObserver.unobserve(e.target);
            }
          }),
        { threshold: 0.08 }
      );
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

      // ----- Back-to-top button -----
      const topButton = document.querySelector('.toplink');

      window.addEventListener(
        'scroll',
        () => topButton.classList.toggle('show', window.scrollY > 600),
        { passive: true }
      );

      topButton.addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: 'smooth' })
      );
