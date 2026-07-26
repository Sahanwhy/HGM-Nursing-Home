// ============ Footer year ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ Nav: scrolled state + mobile toggle ============
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const mobilePanel = document.getElementById('mobile-panel');

function updateNavScrollState() {
  if (window.scrollY > 60) {
    nav.classList.add('is-scrolled');
  } else {
    nav.classList.remove('is-scrolled');
  }
}
updateNavScrollState();
window.addEventListener('scroll', updateNavScrollState, { passive: true });

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(isOpen));
  burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

mobilePanel.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// ============ Scroll reveal ============
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

revealItems.forEach(item => revealObserver.observe(item));

// ============ Back to top ============
const toTop = document.getElementById('toTop');
function updateToTop() {
  if (window.scrollY > window.innerHeight) {
    toTop.classList.add('is-visible');
  } else {
    toTop.classList.remove('is-visible');
  }
}
updateToTop();
window.addEventListener('scroll', updateToTop, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ============ Appointment form -> WhatsApp ============
const WHATSAPP_NUMBER = '919876543210'; // TODO: replace with HGM's real WhatsApp business number

const form = document.getElementById('appt-form');
const successPanel = document.getElementById('appt-success');
const resetBtn = document.getElementById('appt-reset');

function setFieldValid(field, valid) {
  field.classList.toggle('is-invalid', !valid);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.querySelector('#f-name');
  const phone = form.querySelector('#f-phone');
  const dept = form.querySelector('#f-dept').value;
  const date = form.querySelector('#f-date').value;
  const message = form.querySelector('#f-msg').value;

  const nameValid = name.value.trim().length > 1;
  const phoneValid = /^[0-9+\s]{7,15}$/.test(phone.value.trim());

  setFieldValid(name, nameValid);
  setFieldValid(phone, phoneValid);

  if (!nameValid || !phoneValid) {
    (nameValid ? phone : name).focus();
    return;
  }

  let text = `Hi HGM Nursing Home, I'd like to request an appointment.\n`;
  text += `Name: ${name.value.trim()}\n`;
  text += `Phone: ${phone.value.trim()}\n`;
  text += `Department: ${dept}\n`;
  if (date) text += `Preferred Date: ${date}\n`;
  if (message.trim()) text += `Message: ${message.trim()}\n`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');

  form.hidden = true;
  successPanel.hidden = false;
});

resetBtn.addEventListener('click', () => {
  form.reset();
  form.querySelectorAll('.field').forEach(f => f.classList.remove('is-invalid'));
  form.hidden = false;
  successPanel.hidden = true;
});
