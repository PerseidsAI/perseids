(() => {
  // Taille réelle du GIF sans réduction ni zoom, centrée dans l'arche et dans la fenêtre modale carrée.
  const dialog = document.createElement('dialog');
  dialog.className = 'animation-dialog';
  dialog.setAttribute('aria-label', 'Aperçu de l’animation');
  dialog.innerHTML =
    '<div class="animation-stage">' +
      '<button type="button" class="animation-close" aria-label="Fermer l’aperçu">Fermer ×</button>' +
      '<img alt="">' +
    '</div>';
  document.body.append(dialog);

  const preview = dialog.querySelector('img');
  let trigger;

  document.querySelectorAll('.niche-trigger, .card-preview').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img') || button.closest('.creature-niche')?.querySelector('img');
      if (!img) return;
      trigger = button;
      preview.removeAttribute('width');
      preview.removeAttribute('height');
      preview.style.width = 'auto';
      preview.style.height = 'auto';
      preview.style.maxWidth = 'none';
      preview.style.maxHeight = 'none';
      preview.style.transform = 'none';
      preview.src = button.dataset.gif || img.getAttribute('src');
      preview.alt = button.dataset.caption || img.alt;
      dialog.showModal();
    });
  });

  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('animation-stage')) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    if (trigger) trigger.focus();
  });
})();
