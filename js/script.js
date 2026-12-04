// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Scrollspy for main nav =====
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// ===== TOC scrollspy (case study) =====
const caseBlocks = document.querySelectorAll('.case-block[id]');
const tocLinks = document.querySelectorAll('.toc a');
const tocSpy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-20% 0px -65% 0px' });
caseBlocks.forEach(b => tocSpy.observe(b));

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll('.reveal');
const revealer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealer.unobserve(entry.target);
    }
  });
}, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
revealEls.forEach(el => revealer.observe(el));

// ===== Blog expand/collapse =====
function openBlog(id) {
  document.querySelectorAll('.blog-full').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }
}
function closeBlog(id) {
  document.getElementById(id)?.classList.remove('active');
}
document.querySelectorAll('.blog-card').forEach(card => {
  card.addEventListener('click', () => openBlog(card.dataset.target));
});
document.querySelectorAll('.close-blog').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeBlog(btn.dataset.close);
  });
});

// ===== News filter =====
const filterBtns = document.querySelectorAll('.filter-btn');
const newsCards = document.querySelectorAll('.news-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    newsCards.forEach(card => {
      card.style.display = (cat === 'all' || card.dataset.cat === cat) ? 'flex' : 'none';
    });
  });
});

// ===== Footer year =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
