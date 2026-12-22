const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-nav');

const setMenu = (open) => {
  if (!navToggle || !primaryNav) {
    return;
  }

  navToggle.setAttribute('aria-expanded', String(open));
  primaryNav.classList.toggle('is-open', open);

  const label = navToggle.querySelector('[data-nav-label]');
  if (label) {
    label.textContent = open ? 'Sluiten' : 'Menu';
  }
};

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMenu(false);
    }
  });

  const desktop = window.matchMedia('(min-width: 901px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) {
      setMenu(false);
    }
  });
}

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const data = new FormData(contactForm);
    const name = String(data.get('naam') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('bedrijf') || '').trim();
    const message = String(data.get('bericht') || '').trim();
    const subject = `Website aanvraag van ${name}`;
    const body = [
      `Naam: ${name}`,
      `E-mail: ${email}`,
      `Bedrijf: ${company || 'Niet ingevuld'}`,
      '',
      message
    ].join('\n');
    const status = contactForm.querySelector('[data-form-status]');

    window.location.href = `mailto:alwinmonopoli@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (status) {
      status.textContent = 'Uw e-mailprogramma wordt geopend met een vooraf ingevuld bericht.';
    }
  });
}
