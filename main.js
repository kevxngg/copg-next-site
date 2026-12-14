(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const video = document.querySelector('.bg__video');
  if (reduced && video) { video.removeAttribute('autoplay'); video.pause(); }
  // A touch slower reads calmer as a background.
  if (video) video.playbackRate = 0.85;

  // Reveal each block once as it enters the view; small, uneven stagger within a group.
  const items = [...document.querySelectorAll('.reveal')];
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-in')); }
  else {
    const io = new IntersectionObserver(entries => {
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.style.transitionDelay = reduced ? '0ms' : `${Math.min(i, 5) * 55 + (i ? 20 : 0)}ms`;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
        i++;
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(el => io.observe(el));
  }

  // Latest version from GitHub (falls back to the static text if offline or rate-limited).
  fetch('https://api.github.com/repos/kevxngg/COPG-Next/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(r => (r.ok ? r.json() : null))
    .then(rel => {
      if (!rel || !/^v?[\d.]+$/.test(rel.tag_name || '')) return;
      const tag = rel.tag_name.startsWith('v') ? rel.tag_name : 'v' + rel.tag_name;
      document.querySelectorAll('[data-version]').forEach(el => { el.textContent = `${tag} available`; });
      const line = document.querySelector('[data-version-line]');
      if (line) line.textContent = `${tag} — free, open source and updated through your root manager.`;
    })
    .catch(() => {});
})();
