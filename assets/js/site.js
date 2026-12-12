function setMobileMenuOpen(isOpen) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const toggle = document.getElementById('mobile-menu-toggle');
  const icon = document.getElementById('mobile-menu-icon');

  if (!drawer || !toggle || !icon) {
    return;
  }

  if (isOpen) {
    drawer.removeAttribute('hidden');
  } else {
    drawer.setAttribute('hidden', '');
  }
  toggle.setAttribute('aria-expanded', String(isOpen));
  icon.textContent = isOpen ? 'close' : 'menu';
}

function filterItems(button, category, itemSelector, categoryAttribute, selectedClass, inactiveClass) {
  const tabs = button.parentElement.querySelectorAll('button[role="tab"]');
  tabs.forEach(function (tab) {
    const isSelected = tab === button;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.className = isSelected ? selectedClass : inactiveClass;
  });

  document.querySelectorAll(itemSelector).forEach(function (item) {
    const isVisible = category === 'all' || item.getAttribute(categoryAttribute) === category;
    if (isVisible) {
      item.removeAttribute('hidden');
    } else {
      item.setAttribute('hidden', '');
    }
  });
}

document.addEventListener('click', function (event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const clicked = event.target;
  const actionElement = clicked.closest('[data-action]');
  const navLink = clicked.closest('#mobile-nav-drawer a');

  if (navLink) {
    setMobileMenuOpen(false);
  }

  if (actionElement) {
    switch (actionElement.dataset.action) {
      case 'toggle-mobile-menu': {
        const toggle = document.getElementById('mobile-menu-toggle');
        setMobileMenuOpen(toggle && toggle.getAttribute('aria-expanded') !== 'true');
        break;
      }
      case 'close-booking-modal': {
        const modal = document.getElementById('booking-modal');
        if (modal) {
          modal.setAttribute('hidden', '');
        }
        break;
      }
      case 'close-lightbox': {
        const modal = document.getElementById('lightbox-modal');
        if (modal) {
          modal.setAttribute('hidden', '');
        }
        break;
      }
      case 'filter-services':
        filterItems(
          actionElement,
          actionElement.dataset.filter,
          '[data-category]',
          'data-category',
          'service-tab px-gutter-lg py-gutter-sm rounded-sm bg-metallic-gold text-matte-black font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change',
          'service-tab px-gutter-lg py-gutter-sm rounded-sm border border-charcoal-gray bg-charcoal-gray text-warm-off-white font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change hover:border-metallic-gold'
        );
        break;
      case 'filter-gallery':
        filterItems(
          actionElement,
          actionElement.dataset.filter,
          '.gallery-item',
          'data-gallery-category',
          'gallery-tab px-gutter-lg py-gutter-sm rounded-sm bg-metallic-gold text-matte-black font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change',
          'gallery-tab px-gutter-lg py-gutter-sm rounded-sm border border-charcoal-gray bg-charcoal-gray text-warm-off-white font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change hover:border-metallic-gold'
        );
        break;
      case 'open-lightbox': {
        const image = document.getElementById('lightbox-img');
        image.src = actionElement.dataset.lightboxSrc;
        image.alt = actionElement.dataset.lightboxTitle;
        document.getElementById('lightbox-title').textContent = actionElement.dataset.lightboxTitle;
        document.getElementById('lightbox-caption').textContent = actionElement.dataset.lightboxCaption;
        document.getElementById('lightbox-modal').removeAttribute('hidden');
        break;
      }
    }
  }

  if (clicked.id === 'lightbox-modal') {
    clicked.setAttribute('hidden', '');
  } else if (clicked.id === 'booking-modal') {
    clicked.setAttribute('hidden', '');
  }
});

const inquiryForm = document.getElementById('studio-inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('inquiry-confirmation').removeAttribute('hidden');
  });
}
