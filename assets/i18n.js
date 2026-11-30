/* أمان — مبدّل اللغة (عربي / English)
   Loaded in <head> so the page direction is set before it renders.
   English text comes from window.AMAN_EN (assets/i18n-en.js): a map from the exact Arabic text to its English version.
   Every Arabic text node and placeholder / aria-label / alt / title is swapped, including content added later by scripts. */
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'ar') localStorage.setItem('aman-lang', q);
  const lang = localStorage.getItem('aman-lang') === 'en' ? 'en' : 'ar';
  window.AMAN_LANG = lang;
  const root = document.documentElement;
  root.lang = lang; root.dir = lang === 'en' ? 'ltr' : 'rtl';

  // the "English / العربية" link in the top strip
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-lang-switch]'); if (!a) return;
    e.preventDefault(); localStorage.setItem('aman-lang', lang === 'en' ? 'ar' : 'en');
    const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u);
  });
  if (lang !== 'en') return;

  const AR = /[؀-ۿ]/, norm = s => s.replace(/\s+/g, ' ').trim();
  const missing = window.AMAN_MISSING = new Set();
  const tr = s => { const k = norm(s); if (!k || !AR.test(k)) return null; let v = (window.AMAN_EN || {})[k];
    if (v == null) for (const [re, f] of (window.AMAN_EN_RULES || [])) { const m = k.match(re); if (m) { v = f(m, k2 => (window.AMAN_EN || {})[k2] ?? k2); break; } }
    if (v == null) { missing.add(k); return null; } return v; };
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  const run = node => {
    if (node.nodeType === 3) { const v = tr(node.nodeValue); if (v != null) { const m = node.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/); node.nodeValue = m[1] + v + m[2]; } return; }
    if (node.nodeType !== 1 || node.nodeName === 'SCRIPT' || node.nodeName === 'STYLE') return;
    ATTRS.forEach(a => { if (node.hasAttribute(a)) { const v = tr(node.getAttribute(a)); if (v != null) node.setAttribute(a, v); } });
    node.childNodes.forEach(run);
  };
  const go = () => {
    document.querySelectorAll('[data-lang-switch] span').forEach(s => s.textContent = 'العربية');
    run(document.body); document.title = tr(document.title) ?? document.title;
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(run))).observe(document.body, { childList: true, subtree: true });
    // document.title is set by page scripts after load in some pages
    new MutationObserver(() => { const v = tr(document.title); if (v != null) document.title = v; }).observe(document.querySelector('title'), { childList: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
