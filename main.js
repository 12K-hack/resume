/* ============================================================
   Saloni Koli Portfolio — main.js
   ============================================================ */

'use strict';

/* ── Data ─────────────────────────────────────────────────── */
const ROLES = [
  'Enthusiastic Learner',
  'Upcoming Cyber Security Tester',
  'Java Full Stack Developer',
  'Web Developer',
  'Wannabe Product Developer',
];

const EVENTS = [
  {
    img: 'assets/smartcops.jpg',
    date: '2025',
    title: 'SmartCops Hackathon',
    desc: 'Hackathon by Sangli Police at PVPIT College. Built the Visitor Management System for smart civic solutions.',
  },
  {
    img: 'assets/saree.jpg',
    date: '2025',
    title: 'Virangula — Traditional Day',
    desc: 'Vibrant cultural celebration at RIT. Dressed in traditional Maharashtrian attire alongside batchmates.',
  },
  {
    img: 'assets/csesa.jpg',
    date: '2025',
    title: 'CSESA Job Quest Event',
    desc: 'Aptitude tests, Group Discussions & Mock Interviews organized by the CS Engineering Student Association.',
  },
  {
    img: '',
    emoji: '🎤',
    date: '2025',
    title: 'Behind the Hack — Co-ordinator',
    desc: 'Served as Co-ordinator for the "Behind the Hack" workshop, managing logistics and participant experience.',
  },
  {
    img: 'assets/conference.jpg',
    date: 'March 2026',
    title: 'IC-SMART International Conference',
    desc: 'International Conference on Sustainable Management & Advanced Research Technologies at RIT, Rajaramnagar.',
  },
  {
    img: 'assets/ctf_event.jpg',
    date: 'April 10, 2026',
    title: 'All-Women CTF 2026 · IIIT Pune',
    desc: 'Competed in All-Women Capture The Flag hosted by IIIT Pune with IEEE Pune Section & IIT Bombay Trust Lab.',
  },
  {
    img: 'assets/walstar.jpg',
    date: '2025',
    title: 'Industrial Visit · Walstar Technologies',
    desc: 'Visited Walstar Technologies Pvt. Ltd., Kolhapur — hands-on exposure to enterprise software development.',
  },
];

/* ── Page switching ─────────────────────────────────────────── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link, .mobile-link').forEach(l => l.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll(`[data-page="${id}"]`).forEach(l => l.classList.add('active'));
  document.querySelector('.mobile-menu')?.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ── Mobile menu ────────────────────────────────────────────── */
function initNav() {
  document.querySelector('.hamburger')?.addEventListener('click', () => {
    document.querySelector('.mobile-menu')?.classList.toggle('open');
  });

  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', () => showPage(el.dataset.page));
  });
}

/* ── Typing effect ──────────────────────────────────────────── */
function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  let ri = 0, ci = 0, deleting = false;

  function tick() {
    const word = ROLES[ri];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);

    if (!deleting && ci > word.length) {
      deleting = true;
      return setTimeout(tick, 1800);
    }
    if (deleting && ci < 0) {
      deleting = false;
      ri = (ri + 1) % ROLES.length;
      ci = 0;
    }
    setTimeout(tick, deleting ? 45 : 80);
  }
  setTimeout(tick, 500);
}

/* ── Events slider ──────────────────────────────────────────── */
function buildSlider() {
  const track = document.getElementById('sliderTrack');
  if (!track) return;

  const makeCard = e => {
    const card = document.createElement('div');
    card.className = 'ev-card';

    const thumb = document.createElement('div');
    thumb.className = 'ev-thumb';
    if (e.img) {
      const img = document.createElement('img');
      img.src = e.img;
      img.alt = e.title;
      img.loading = 'lazy';
      thumb.appendChild(img);
    } else {
      thumb.textContent = e.emoji || '📸';
    }

    const body = document.createElement('div');
    body.className = 'ev-body';
    body.innerHTML = `
      <div class="ev-date">${e.date}</div>
      <div class="ev-title">${e.title}</div>
      <div class="ev-desc">${e.desc}</div>`;

    card.appendChild(thumb);
    card.appendChild(body);
    return card;
  };

  // Duplicate for seamless infinite scroll
  [...EVENTS, ...EVENTS].forEach(e => track.appendChild(makeCard(e)));
}

/* ── Intersection observer — fade-in on scroll ──────────────── */
function initFadeIn() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity = '1';
        en.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.acad-card, .proj-card, .hob-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    obs.observe(el);
  });
}

/* ── Boot ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTyping();
  buildSlider();
  showPage('home');

  // Trigger fade-in when switching to about/opportunity
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', () => {
      setTimeout(initFadeIn, 50);
    });
  });
});
