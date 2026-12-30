document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('site-menu');
  if (!toggle || !menu) return;

  const media = window.matchMedia('(max-width: 600px)');
  const links = Array.from(menu.querySelectorAll('.page-link'));

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open, returnFocus, suppressFocusRing) {
    const expanded = media.matches && open;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', expanded);

    if (media.matches && !expanded) {
      menu.setAttribute('inert', '');
    } else {
      menu.removeAttribute('inert');
    }

    if (!expanded && returnFocus) {
      toggle.classList.toggle('focus-ring-suppressed', Boolean(suppressFocusRing));
      toggle.focus();
    } else {
      toggle.classList.remove('focus-ring-suppressed');
    }
  }

  function trapFocus(event) {
    const first = toggle;
    const last = links[links.length - 1] || toggle;

    if (!menu.contains(document.activeElement) && document.activeElement !== toggle) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(!isOpen(), false);
  });

  toggle.addEventListener('blur', function () {
    toggle.classList.remove('focus-ring-suppressed');
  });

  document.addEventListener('keydown', function (event) {
    if (!isOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true, true);
    } else if (event.key === 'Tab') {
      trapFocus(event);
    }
  });

  media.addEventListener('change', function () {
    setOpen(false, false);
  });

  setOpen(false, false);
});
