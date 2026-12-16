// This script runs deferred, after the sidebar and its toggle are in the DOM.
(() => {
  const toggle = document.querySelector('.sidebar-toggle');
  const panel = document.querySelector('.sidebar');
  if (!toggle || !panel) return;

  // Reuse Hexo's tag links, including the correct GitHub Pages base path.
  const tags = document.querySelectorAll('.post-footer .post-tags a[rel="tag"]');
  if (tags.length) {
    const section = document.createElement('section');
    section.className = 'sidebar-tags';
    const heading = document.createElement('h2');
    heading.textContent = 'TAG';
    section.append(heading);
    for (const tag of tags) {
      const link = tag.cloneNode(false);
      link.textContent = '{#' + tag.textContent.replace(/^\s*#\s*/, '').trim() + '}';
      section.append(link);
    }
    const target = panel.querySelector('.post-toc') || panel.querySelector('.site-overview-wrap');
    target.append(section);
  }

  const key = 'pxl-sidebar';
  panel.id = 'wiki-sidebar';
  toggle.tabIndex = 0;
  toggle.setAttribute('aria-controls', panel.id);

  function display(open) {
    document.body.classList.toggle('sidebar-active', open);
    panel.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close sidebar' : 'Open sidebar');
  }

  function restore() {
    let open = false;
    try { open = localStorage.getItem(key) === 'open'; } catch {}
    display(open);
  }
  restore();
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });

  toggle.addEventListener('click', () => {
    const open = !document.body.classList.contains('sidebar-active');
    display(open);
    try { localStorage.setItem(key, open ? 'open' : 'closed'); } catch {}
  });
  toggle.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) toggle.click();
    }
  });
})();
