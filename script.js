const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const menuLabels = { fr: { open: 'Ouvrir le menu', close: 'Fermer le menu' }, en: { open: 'Open menu', close: 'Close menu' }, ht: { open: 'Louvri meni an', close: 'Fèmen meni an' } };
const labels = menuLabels[document.documentElement.lang] || menuLabels.fr;
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? labels.open : labels.close);
    nav.classList.toggle('is-open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', labels.open);
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

/* WhatsApp stays hidden until a parent/guardian-approved number is configured.
   Format: country code + number only, without plus sign or punctuation. */
const WHATSAPP_NUMBER = "";
if (/^[1-9][0-9]{7,14}$/.test(WHATSAPP_NUMBER)) {
  document.querySelectorAll("[data-whatsapp]").forEach(link => {
    const message = link.dataset.whatsappMessage || "Bonjour Vitrin Lakay.";
    link.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    link.hidden = false;
    link.target = "_blank";
    link.rel = "noopener";
  });
}
