(() => {
  const dialog = document.getElementById('lightbox');
  if (!dialog) return;
  const image = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const closeButton = dialog.querySelector('.lightbox-close');
  const triggers = document.querySelectorAll('.gallery-item');

  const open = (button) => {
    image.src = button.dataset.full || '';
    image.alt = button.querySelector('img')?.alt || '';
    caption.textContent = button.dataset.caption || '';
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
      document.body.classList.add('lightbox-open');
    }
  };
  const close = () => {
    if (dialog.open) dialog.close();
  };

  triggers.forEach((button) => button.addEventListener('click', () => open(button)));
  closeButton?.addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => document.body.classList.remove('lightbox-open'));
})();
