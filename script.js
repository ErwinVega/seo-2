(function () {
  'use strict';

  // WhatsApp configuration
  var PHONE = '51918250118';
  var MESSAGE = encodeURIComponent(
    'Hola! Quiero información sobre camisetas personalizadas.'
  );
  var WHATSAPP_LINK = 'https://wa.me/' + PHONE + '?text=' + MESSAGE;

  // Set WhatsApp links
  var whatsappAnchors = document.querySelectorAll('[data-whatsapp]');
  for (var i = 0; i < whatsappAnchors.length; i++) {
    whatsappAnchors[i].href = WHATSAPP_LINK;
  }

  // Smooth scroll for anchor links
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var j = 0; j < anchorLinks.length; j++) {
    anchorLinks[j].addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = 96;
        var elementPosition = target.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  }

  // Hamburger menu toggle
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileNav = document.getElementById('mobileNav');

  function toggleMenu(open) {
    var isOpen = open !== undefined ? open : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      toggleMenu();
    });

    var mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
    for (var k = 0; k < mobileLinks.length; k++) {
      mobileLinks[k].addEventListener('click', function () {
        toggleMenu(false);
      });
    }
  }

  // Header background on scroll
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(43, 52, 53, 0.95)';
      } else {
        header.style.backgroundColor = 'rgba(43, 52, 53, 0.8)';
      }
    });
  }
})();
