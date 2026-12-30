const languageButton = document.getElementById('langToggle');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
function applyLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('en', lang === 'en');
  document.querySelectorAll('[data-ar][data-en]').forEach(element => {
    element.textContent = element.dataset[lang];
  });
  document.querySelectorAll('[data-placeholder-ar]').forEach(element => {
    element.placeholder = lang === 'ar' ? element.dataset.placeholderAr : element.dataset.placeholderEn;
  });
  const title = document.querySelector('[data-title-ar]');
  document.title = title.dataset[lang === 'ar' ? 'titleAr' : 'titleEn'] + ' | KORTOBA REAL ESTATE';
  languageButton.textContent = lang === 'ar' ? 'EN' : 'عربي';
  menuButton.setAttribute('aria-label', lang === 'ar' ? 'فتح القائمة' : 'Open menu');
  navigation.setAttribute('aria-label', lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation');
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.dataset.baseHref || link.getAttribute('href');
    if (!/^[a-z0-9-]+\.html(?:\?|$)/i.test(href)) return;
    link.dataset.baseHref = href;
    const url = new URL(href, location.href);
    url.searchParams.set('lang', lang);
    link.setAttribute('href', url.href);
  });
  const currentUrl = new URL(location.href);
  currentUrl.searchParams.set('lang', lang);
  try { history.replaceState(null, '', currentUrl.href); } catch (_) {}
  try { localStorage.setItem('kordoba-language', lang); } catch (_) {}
}
let savedLanguage = 'ar';
try { savedLanguage = localStorage.getItem('kordoba-language') || 'ar'; } catch (_) {}
const requestedLanguage = new URLSearchParams(location.search).get('lang');
if (requestedLanguage === 'ar' || requestedLanguage === 'en') savedLanguage = requestedLanguage;
applyLanguage(savedLanguage);
languageButton.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const form = document.getElementById('leadForm');
if (form) {
  const select = document.getElementById('leadProject');
  const project = new URLSearchParams(location.search).get('project');
  if (['k1','k2','hars','general'].includes(project)) select.value = project;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('leadName').value.trim();
    const phone = document.getElementById('leadPhone').value.trim();
    if (!name || !phone) return;
    const english = document.documentElement.lang === 'en';
    const message = english
      ? `Website inquiry\nName: ${name}\nPhone: ${phone}\nProject: ${select.selectedOptions[0].textContent}`
      : `استفسار من الموقع\nالاسم: ${name}\nرقم الهاتف: ${phone}\nالمشروع: ${select.selectedOptions[0].textContent}`;
    window.open('https://wa.me/201013480967?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });
}
