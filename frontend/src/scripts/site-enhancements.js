// Capture errors from lazy images, including any that finished before this module loaded.
function retryThumbnail(image) {
  const fallbacks = JSON.parse(image.dataset.thumbnailFallbacks);
  const [src, ...remaining] = fallbacks;
  if (remaining.length) {
    image.dataset.thumbnailFallbacks = JSON.stringify(remaining);
  } else {
    delete image.dataset.thumbnailFallbacks;
  }
  image.src = src;
}

document.addEventListener('error', ({ target }) => {
  if (target instanceof HTMLImageElement && target.dataset.thumbnailFallbacks) {
    retryThumbnail(target);
  }
}, true);

for (const image of document.querySelectorAll('img[data-thumbnail-fallbacks]')) {
  if (image.complete && !image.naturalWidth) retryThumbnail(image);
}

const menu = document.querySelector('.nav-mobile');
if (menu) {
  menu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) menu.open = false;
  });
}
