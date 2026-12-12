// Typing animation
const roles = ['Web Developer', 'UI Enthusiast', 'Problem Solver', 'Fast Learner'];
const typed = document.getElementById('typed');
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  c += deleting ? -1 : 1;
  typed.textContent = word.slice(0, c);
  let delay = deleting ? 50 : 100;
  if (!deleting && c === word.length) { deleting = true; delay = 1200; }
  else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
  setTimeout(type, delay);
}
type();

// Reveal on scroll + skill bars + counters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('show');
    if (el.dataset.level) el.querySelector('.bar i').style.width = el.dataset.level + '%';
    el.querySelectorAll('[data-count]').forEach(counter);
    io.unobserve(el);
  });
}, { threshold: .2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

function counter(el) {
  const target = +el.dataset.count; let n = 0;
  const t = setInterval(() => { el.textContent = ++n; if (n >= target) clearInterval(t); }, 250);
}

// Active nav link
const links = document.querySelectorAll('nav a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

// Mobile menu
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

// Show the initials until a profile photo exists
const photo = document.querySelector('.avatar img');
const dropPhoto = () => photo.remove();
if (photo.complete && !photo.naturalWidth) dropPhoto();
else photo.addEventListener('error', dropPhoto);
