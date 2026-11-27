// Maya Publicities: site behaviour
(function () {
  'use strict';

  // >>> Change this number if your WhatsApp number changes (country code + number, no + or spaces)
  var WHATSAPP_NUMBER = '919885717464';

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero word rotator (skipped if the visitor prefers reduced motion)
  var rotator = document.getElementById('rotator');
  var words = ['Create.', 'Design.', 'Edit.', 'Promote.', 'Build.'];
  var i = 0;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () {
      rotator.classList.add('swap');
      setTimeout(function () {
        i = (i + 1) % words.length;
        rotator.textContent = words[i];
        rotator.classList.remove('swap');
      }, 250);
    }, 2200);
  }

  // Clicking a service card pre-selects it in the contact form
  var select = document.getElementById('service');
  document.querySelectorAll('.service[data-service]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      var wanted = card.getAttribute('data-service');
      Array.prototype.forEach.call(select.options, function (opt) {
        if (opt.text === wanted) select.value = opt.value || opt.text;
      });
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      document.getElementById('name').focus({ preventScroll: true });
    });
  });

  // Form validation + send to WhatsApp
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');

  function setError(field, msg) {
    var el = form.querySelector('.error[data-for="' + field.id + '"]');
    el.textContent = msg;
    field.classList.toggle('invalid', !!msg);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name;
    var phone = form.phone;
    var ok = true;

    if (name.value.trim().length < 2) { setError(name, 'Enter your name.'); ok = false; }
    else setError(name, '');

    var digits = phone.value.replace(/\D/g, '');
    if (digits.length < 10) { setError(phone, 'Enter a 10-digit phone number.'); ok = false; }
    else setError(phone, '');

    if (!ok) { note.textContent = ''; return; }

    var text =
      'Hello Maya Publicities,\n' +
      'Name: ' + name.value.trim() + '\n' +
      'Phone: ' + phone.value.trim() + '\n' +
      'Service: ' + form.service.value + '\n' +
      'About my business: ' + (form.message.value.trim() || '-');

    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    note.textContent = 'WhatsApp opened with your message. Press send there to reach us.';
    form.reset();
  });
})();
