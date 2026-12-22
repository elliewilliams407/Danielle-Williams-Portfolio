/*
  Art lightbox: click any gallery image to open it large, with its caption
  and (optionally) your thoughts about the piece.

  To add your thoughts to a piece, put a data-thoughts attribute on its
  .gallery-item, e.g.
    <div class="gallery-item" data-thoughts="I made this when...">
*/
document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  if (!items.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = `
    <button class="lb-close" type="button" aria-label="Close">&times;</button>
    <button class="lb-nav lb-prev" type="button" aria-label="Previous piece">&#8249;</button>
    <figure>
      <img class="lb-img" alt="">
      <figcaption>
        <p class="lb-caption"></p>
        <p class="lb-thoughts"></p>
        <p class="lb-count"></p>
      </figcaption>
    </figure>
    <button class="lb-nav lb-next" type="button" aria-label="Next piece">&#8250;</button>`;
  document.body.appendChild(dialog);

  const img = dialog.querySelector('.lb-img');
  const caption = dialog.querySelector('.lb-caption');
  const thoughts = dialog.querySelector('.lb-thoughts');
  const count = dialog.querySelector('.lb-count');
  let current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    const item = items[current];
    const source = item.querySelector('img');
    img.src = source.src;
    img.alt = source.alt;
    caption.textContent = item.querySelector('.caption')?.textContent.trim() || '';
    thoughts.textContent = item.dataset.thoughts || '';
    thoughts.hidden = !item.dataset.thoughts;
    count.textContent = `${current + 1} / ${items.length}`;
  }

  items.forEach((item, i) => {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', 'Open larger: ' + (item.querySelector('.caption')?.textContent.trim() || 'artwork'));
    const open = () => { show(i); dialog.showModal(); };
    item.addEventListener('click', open);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // let other scripts (e.g. the Wonders map) open a specific piece
  window.openArtwork = index => { show(index); dialog.showModal(); };
});
