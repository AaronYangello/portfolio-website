(() => {
  const base = '/working-with-agents/';
  const panels = [...document.querySelectorAll('[data-project]')];
  const projectIds = new Set(panels.map(panel => panel.dataset.project));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = document.querySelector('.project-tabs');
  const dialog = document.getElementById('media-dialog');
  const dialogBody = document.getElementById('media-dialog-content');
  const dialogCaption = document.getElementById('media-dialog-caption');
  let opener;

  function projectFromPath() { const id = location.pathname.replace(/\/$/, '').split('/').pop(); return projectIds.has(id) ? id : 'malpais'; }
  function showProject(id, { scroll = false } = {}) {
    if (!projectIds.has(id)) return;
    panels.forEach(panel => {
      const hidden = panel.dataset.project !== id;
      if (hidden) panel.querySelectorAll('video').forEach(video => video.pause());
      panel.hidden = hidden;
    });
    document.querySelectorAll('.project-tabs [data-project-link]').forEach(link => {
      if(link.dataset.projectLink === id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (scroll) tabs.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
  }
  function openHash() {
    if(!location.hash) return;
    const claim = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!claim || !claim.matches('[data-claim], .skill-story')) return;
    const id = claim.closest('[data-project]').dataset.project;
    showProject(id); if (claim.matches('[data-claim]')) claim.open = true;
    requestAnimationFrame(() => claim.scrollIntoView({ block:'start', behavior:'instant' }));
  }
  document.querySelectorAll('[data-project-link]').forEach(link => link.addEventListener('click', event => {
    if(event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = link.dataset.projectLink;
    const destination = new URL(link.href, location.href);
    history.pushState(null, '', base + id + destination.hash);
    showProject(id, { scroll: !destination.hash });
    if (destination.hash) openHash();
    const tab = document.querySelector(`.project-tabs [data-project-link="${id}"]`);
    tab?.focus({preventScroll:true});
  }));
  window.addEventListener('popstate', () => { showProject(projectFromPath()); openHash(); });
  window.addEventListener('hashchange', openHash);
  document.querySelectorAll('[data-collapse]').forEach(button => button.addEventListener('click', () => {
    document.querySelector(`[data-project="${button.dataset.collapse}"]`).querySelectorAll('[data-claim]').forEach(claim => { claim.open = false; });
  }));
  document.querySelectorAll('[data-claim]').forEach(claim => claim.addEventListener('toggle', () => {
    if(!claim.open) claim.querySelectorAll('video').forEach(video => video.pause());
  }));
  document.querySelectorAll('video').forEach(video => video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if(other !== video) other.pause(); });
  }));
  function openDialog(button, title, content, caption) {
    opener = button;
    document.getElementById('media-dialog-title').textContent = title;
    dialogBody.replaceChildren(content); dialogCaption.textContent = caption;
    document.querySelectorAll('video').forEach(video => video.pause());
    dialog.showModal(); document.body.style.overflow='hidden';
  }
  document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
    const img = new Image(); img.src=button.dataset.image; img.alt=button.querySelector('img')?.alt || 'Supporting evidence';
    openDialog(button, 'Supporting evidence', img, button.dataset.caption);
  }));
  document.querySelectorAll('[data-context]').forEach(button => button.addEventListener('click', () => {
    const content=document.getElementById(`context-${button.dataset.context}`).content.cloneNode(true);
    const caption=content.querySelector('[data-context-caption]').textContent;
    content.querySelector('[data-context-caption]').remove();
    openDialog(button, 'Product context', content, caption);
  }));
  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if(event.target !== dialog) return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialogBody.querySelectorAll('video').forEach(video => video.pause());
    dialogBody.replaceChildren(); document.body.style.overflow=''; opener?.focus({preventScroll:true});
  });
  showProject(projectFromPath()); openHash();
})();
