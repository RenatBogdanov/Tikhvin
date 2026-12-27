(() => {
  'use strict';
  document.querySelectorAll('.layer-image').forEach(element => {
    const background = getComputedStyle(element).backgroundImage;
    const match = background.match(/url\(["']?(.*?)["']?\)/);
    if (!match) return;
    const image = new Image();
    image.onerror = () => {
      element.classList.add('image-unavailable');
      element.style.backgroundImage = 'linear-gradient(135deg,#d8cfba,#b8c0b2)';
    };
    image.src = match[1];
  });
})();