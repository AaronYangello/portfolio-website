(() => {
  const panel = document.querySelector('[data-project="skills"]');
  if (!panel) return;
  function selectStage(workflow, id) {
    workflow.querySelectorAll('[data-stage-panel]').forEach(el => { el.hidden = el.dataset.stagePanel !== id; });
    workflow.querySelectorAll('[data-role-panel]').forEach(el => { el.hidden = true; });
    workflow.querySelectorAll('[data-stage]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === id)));
    workflow.querySelectorAll('[data-station]').forEach(el => el.classList.toggle('is-selected', el.dataset.station === id));
    workflow.querySelectorAll('[data-reviewer]').forEach(button => button.setAttribute('aria-pressed', 'false'));
  }
  panel.querySelectorAll('[data-stage]').forEach(button => button.addEventListener('click', () => selectStage(button.closest('[data-workflow]'), button.dataset.stage)));
  const council = panel.querySelector('[data-workflow="council"]');
  function selectReviewer(id) {
    selectStage(council, 'specialists');
    council.querySelectorAll('[data-stage-panel]').forEach(el => { el.hidden = true; });
    const button = council.querySelector(`[data-reviewer="${id}"]`);
    const detail = council.querySelector(`[data-role-panel="${id}"]`);
    button.setAttribute('aria-pressed', 'true');
    detail.querySelector('[data-role-selection]').textContent = button.classList.contains('is-routed') ? '· selected in this scope' : '· not selected in this scope';
    detail.hidden = false;
  }
  council.querySelectorAll('[data-reviewer]').forEach(button => button.addEventListener('click', () => selectReviewer(button.dataset.reviewer)));
  council.querySelectorAll('[data-review-scenario]').forEach(button => button.addEventListener('click', () => {
    const active = new Set(button.dataset.roles.split(' '));
    council.querySelectorAll('[data-review-scenario]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    council.querySelectorAll('[data-reviewer]').forEach(role => {
      const included = active.has(role.dataset.reviewer);
      role.classList.toggle('is-routed', included);
      role.querySelector('.role-route-label').textContent = included ? ' — selected in this scope' : ' — not selected in this scope';
    });
    const note = panel.querySelector(`[data-scenario-note="${button.dataset.reviewScenario}"]`);
    council.querySelector('[data-routing-note]').textContent = note.content.textContent;
    selectStage(council, 'specialists');
  }));
  const ux = panel.querySelector('[data-workflow="ux"]');
  ux.querySelectorAll('[data-ux-path]').forEach(button => button.addEventListener('click', () => {
    const approved = button.dataset.uxPath === 'approve';
    ux.classList.toggle('show-approval', approved);
    ux.querySelectorAll('[data-ux-path]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    ux.querySelector('[data-ux-path-note]').textContent = approved ? 'Explicit approval → record the decision → preserve the accepted state → next surface.' : 'Feedback → scoped fix → live test → fresh evidence → review again.';
    selectStage(ux, approved ? 'record' : 'exercise');
  }));
})();
