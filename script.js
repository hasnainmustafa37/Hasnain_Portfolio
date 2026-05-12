/* ============================================
   HASNAIN MUSTAFA — PORTFOLIO SCRIPT
   ============================================ */

/* ========== TYPING ANIMATION ========== */
(function () {
  const phrases = [
    'Flutter Developer',
    'Computer Science Student',
    'Mobile App Engineer',
    'Firebase & API Specialist'
  ];
  const el = document.getElementById('typed');
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const cur = phrases[pi];
    el.textContent = cur.slice(0, ci);

    if (!deleting && ci < cur.length) {
      ci++;
      setTimeout(tick, 75);
    } else if (!deleting && ci === cur.length) {
      deleting = true;
      setTimeout(tick, 1700);
    } else if (deleting && ci > 0) {
      ci--;
      setTimeout(tick, 40);
    } else {
      deleting = false;
      pi = (pi + 1) % phrases.length;
      setTimeout(tick, 300);
    }
  }
  tick();
})();

/* ========== NAVBAR SCROLL + MOBILE TOGGLE ========== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  })
);

/* ========== ACTIVE LINK ON SCROLL ========== */
const sections = document.querySelectorAll('section[id]');
const linkMap = {};
document.querySelectorAll('.nav-links a').forEach(a => {
  linkMap[a.getAttribute('href').slice(1)] = a;
});

window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(s => {
    if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
      Object.values(linkMap).forEach(a => a.classList.remove('active'));
      linkMap[s.id]?.classList.add('active');
    }
  });
});

/* ========== REVEAL ON SCROLL + COUNTERS + SKILL BARS ========== */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');

      // Animate skill bars
      e.target.querySelectorAll('.skill-fill').forEach(f => {
        f.style.width = f.dataset.pct + '%';
      });

      // Animate counters
      e.target.querySelectorAll('.counter').forEach(c => {
        if (c.dataset.done) return;
        c.dataset.done = '1';
        const target = +c.dataset.target;
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const iv = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(iv); }
          c.textContent = cur;
        }, 35);
      });

      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
io.observe(document.querySelector('.stats-band'));

/* ========== PARTICLE BACKGROUND ========== */
(function () {
  const c = document.getElementById('particles');
  const ctx = c.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const N = Math.min(70, Math.floor(window.innerWidth / 22));
  for (let i = 0; i < N; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.6 + 0.4,
      color: Math.random() > 0.5 ? 'rgba(34,211,238,' : 'rgba(236,72,153,',
      a: Math.random() * 0.5 + 0.2
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.fillStyle = p.color + p.a + ')';
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) {
          ctx.strokeStyle = 'rgba(34,211,238,' + (0.08 * (1 - d / 110)) + ')';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ========== CONTACT FORM ========== */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  msg.classList.add('show');
  this.reset();
  setTimeout(() => msg.classList.remove('show'), 5000);
});

/* ========== DOWNLOAD CV (placeholder) ========== */
function downloadCV(e) {
  e.preventDefault();
  alert("📄 CV download — replace this with the link to your actual PDF (e.g. /Hasnain_Mustafa_CV.pdf).");
}
document.getElementById('downloadCV').addEventListener('click', downloadCV);
document.getElementById('footerCV').addEventListener('click', downloadCV);

/* ========== YEAR IN FOOTER ========== */
document.getElementById('year').textContent = new Date().getFullYear();
