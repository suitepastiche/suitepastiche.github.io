document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('gallery-overlay');
  if (!overlay) return;

  const overlayImg = document.getElementById('gallery-overlay-img');
  const closeBtn = document.getElementById('gallery-close');
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const swipeThreshold = 50;
  let currentIndex = -1;
  let lastFocused = null;
  let touchStartX = null;
  let touchStartY = null;

  function goTo(index) {
    currentIndex = index;
    overlayImg.src = items[index].href;
    overlayImg.alt = 'Photo ' + (index + 1) + ' of ' + items.length;
  }

  function openOverlay(index, trigger) {
    lastFocused = trigger;
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('gallery-open');
    goTo(index);
    closeBtn.focus();
  }

  function closeOverlay() {
    overlay.classList.remove('is-open');
    document.body.classList.remove('gallery-open');
    overlayImg.src = '';
    overlayImg.alt = '';
    currentIndex = -1;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    overlay.setAttribute('aria-hidden', 'true');
    lastFocused = null;
  }

  function showPrevious() {
    if (currentIndex < 0) return;
    goTo((currentIndex - 1 + items.length) % items.length);
  }

  function showNext() {
    if (currentIndex < 0) return;
    goTo((currentIndex + 1) % items.length);
  }

  function trapFocus(event) {
    event.preventDefault();
    closeBtn.focus();
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function (event) {
      event.preventDefault();
      openOverlay(index, item);
    });
  });

  closeBtn.addEventListener('click', closeOverlay);

  overlayImg.addEventListener('click', function (event) {
    const bounds = overlayImg.getBoundingClientRect();
    if (event.clientX < bounds.left + bounds.width / 2) {
      showPrevious();
    } else {
      showNext();
    }
  });

  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) closeOverlay();
  });

  document.addEventListener('keydown', function (event) {
    if (!overlay.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeOverlay();
    } else if (event.key === 'ArrowLeft') {
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      showNext();
    } else if (event.key === 'Tab') {
      trapFocus(event);
    }
  });

  overlay.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1 || event.target.closest('button')) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  overlay.addEventListener('touchend', function (event) {
    if (touchStartX === null || event.changedTouches.length !== 1) return;

    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;

    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (event.cancelable) event.preventDefault();
    if (deltaX < 0) {
      showNext();
    } else {
      showPrevious();
    }
  }, { passive: false });

  overlay.addEventListener('touchcancel', function () {
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });
});
