document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('gallery-overlay');
  if (!overlay) return;

  const overlayImg = document.getElementById('gallery-overlay-img');
  const closeBtn = document.getElementById('gallery-close');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const swipeThreshold = 50;
  let currentIndex = -1;
  let lastFocused = null;
  let touchStartX = null;
  let touchStartY = null;

  function updateNav() {
    prevBtn.disabled = currentIndex <= 0;
    nextBtn.disabled = currentIndex >= items.length - 1;

    if (prevBtn.disabled && document.activeElement === prevBtn) closeBtn.focus();
    if (nextBtn.disabled && document.activeElement === nextBtn) closeBtn.focus();
  }

  function goTo(index) {
    currentIndex = index;
    overlayImg.src = items[index].href;
    overlayImg.alt = 'Photo ' + (index + 1) + ' of ' + items.length;
    updateNav();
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
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  function showNext() {
    if (currentIndex < items.length - 1) goTo(currentIndex + 1);
  }

  function trapFocus(event) {
    const focusable = [closeBtn, prevBtn, nextBtn].filter(function (button) {
      return !button.disabled;
    });
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!overlay.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function (event) {
      event.preventDefault();
      openOverlay(index, item);
    });
  });

  closeBtn.addEventListener('click', closeOverlay);
  prevBtn.addEventListener('click', showPrevious);
  nextBtn.addEventListener('click', showNext);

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
    if (deltaX < 0) {
      showNext();
    } else {
      showPrevious();
    }
  }, { passive: true });

  overlay.addEventListener('touchcancel', function () {
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });
});
