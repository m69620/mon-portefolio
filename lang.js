// Language toggle - SIMPLE VERSION
let currentLang = localStorage.getItem('lang') || 'fr';

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  // Update all elements with data-fr and data-en
  const elements = document.querySelectorAll('[data-fr][data-en]');
  
  elements.forEach(el => {
    if (lang === 'fr') {
      el.innerHTML = el.getAttribute('data-fr');
    } else {
      el.innerHTML = el.getAttribute('data-en');
    }
  });

  // Update button text
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.textContent = lang === 'fr' ? 'EN' : 'FR';
  }
}

function toggleLang() {
  const newLang = currentLang === 'fr' ? 'en' : 'fr';
  applyLang(newLang);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  
  // Attach click event to the button
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.onclick = toggleLang;
  }
  
  const menuBtn = document.getElementById('menuToggle');
  if (menuBtn) {
    menuBtn.onclick = toggleMenu;
  }
});

// Make functions global
window.toggleLang = toggleLang;
window.toggleMenu = toggleMenu;