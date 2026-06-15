// 1. BOTÓN TUTORIAL
const btnTutorial = document.getElementById('btn-tutorial');
if (btnTutorial) {
  btnTutorial.addEventListener('click', () => {
    document.getElementById('guia-navegacion')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// 2. BANNER DE COOKIES
const cookieBanner = document.getElementById('cookie-banner');
const cookieBtn = document.getElementById('cookie-accept');
if (localStorage.getItem('creatify_cookies_accepted') === 'true') {
  cookieBanner?.classList.add('hidden');
}
cookieBtn?.addEventListener('click', () => {
  localStorage.setItem('creatify_cookies_accepted', 'true');
  cookieBanner?.classList.add('hidden');
});

// 3. NAVEGACIÓN ACTIVA al scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
sections.forEach(s => sectionObserver.observe(s));

// 4. WIDGET DE ACCESIBILIDAD
const accPanel = document.getElementById('acc-panel');
const fontSizes = { small: '14px', normal: '16px', large: '19px', xlarge: '22px' };
let panelOpen = false;

window.togglePanel = function () {
  panelOpen = !panelOpen;
  accPanel?.classList.toggle('open', panelOpen);
};

window.setFont = function (size) {
  document.body.style.fontSize = fontSizes[size];
  document.querySelectorAll('.acc-btn[id^="fs-"]').forEach(b => b.classList.remove('active'));
  document.getElementById('fs-' + size)?.classList.add('active');
  localStorage.setItem('creatify_font', size);
};

window.toggleDark = function (on) {
  document.body.classList.toggle('acc-dark-mode', on);
  localStorage.setItem('creatify_dark', on ? '1' : '0');
  const root = document.documentElement;
  if (on) {
    root.style.setProperty('--bg-app', '#111');
    root.style.setProperty('--bg-card', '#1a1a1a');
    root.style.setProperty('--text-primary', '#F0ECE8');
    root.style.setProperty('--text-muted', '#A89080');
    root.style.setProperty('--border', '#2E2E2E');
    root.style.setProperty('--accent-dark', '#D7CCC8');
  } else {
    root.style.setProperty('--bg-app', '#FDFBF7');
    root.style.setProperty('--bg-card', '#FFFFFF');
    root.style.setProperty('--text-primary', '#211512');
    root.style.setProperty('--text-muted', '#5D4037');
    root.style.setProperty('--border', '#EFEBE9');
    root.style.setProperty('--accent-dark', '#3E2723');
  }
};

// Restaurar preferencias guardadas
(function initAcc() {
  const f = localStorage.getItem('creatify_font');
  if (f) window.setFont(f);
  const d = localStorage.getItem('creatify_dark');
  if (d === '1') {
    const sw = document.getElementById('dark-toggle');
    if (sw) sw.checked = true;
    window.toggleDark(true);
  }
})();