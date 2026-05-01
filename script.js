// Mobile menu
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Session type selector
function selectSession(el, type) {
  document.querySelectorAll('.session-type').forEach(s => s.classList.remove('active-session'));
  el.classList.add('active-session');
  const select = document.getElementById('sessionTypeSelect');
  const map = {
    'online': 'Online Session – $40',
    'in-person': 'In-Person Session – $60',
    'school': 'School Visit – Custom Quote'
  };
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].text === map[type]) {
      select.selectedIndex = i;
      break;
    }
  }
}

// Booking form
function submitBooking(e) {
  e.preventDefault();
  const msg = document.getElementById('bookingSuccess');
  msg.style.display = 'flex';
  e.target.reset();
  setTimeout(() => { msg.style.display = 'none'; }, 5000);
}

// Contact form
function submitContact(e) {
  e.preventDefault();
  const msg = document.getElementById('contactSuccess');
  msg.style.display = 'flex';
  e.target.reset();
  setTimeout(() => { msg.style.display = 'none'; }, 5000);
}

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 40 ? '0 4px 20px rgba(0,0,0,0.3)' : 'none';
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('navLinks').classList.remove('open');
    }
  });
});
