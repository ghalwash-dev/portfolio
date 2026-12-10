// Shared mini-framework for the portfolio demos: language switch (AR/EN, RTL/LTR), storage, toast, money.
window.App = (function () {
  var A = { lang: localStorage.getItem('demo_lang') || 'ar', dict: {}, cur: 'SAR' };
  A.init = function (o) {
    A.dict = o.dict || {}; A.onLang = o.onLang || function () {}; A.ns = o.ns || 'demo'; A.cur = o.cur || 'SAR';
    var b = document.createElement('button'); b.id = 'langsw'; b.type = 'button'; b.onclick = function () { A.set(A.lang === 'ar' ? 'en' : 'ar'); };
    var t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t);
    if (window.MutationObserver) new MutationObserver(function () { var el = document.getElementById('toast'); if (el && el.classList.contains('on')) el.classList.toggle('top', A.sheetOpen()); }).observe(document.body, { subtree: true, attributeFilter: ['class'] });
    var nv = document.createElement('div'); nv.className = 'demo-nav'; nv.id = 'demonav';
    var bl = document.createElement('a'); bl.className = 'bk'; bl.href = '../../'; nv.appendChild(bl);
    var tp = document.createElement('span'); tp.className = 'tip'; nv.appendChild(tp);
    nv.appendChild(b);
    var bn = document.getElementById('banner'); if (bn && bn.parentNode) bn.parentNode.insertBefore(nv, bn.nextSibling); else document.body.insertBefore(nv, document.body.firstChild);
    A.set(A.lang, true);
  };
  A.set = function (l, first) {
    A.lang = l; localStorage.setItem('demo_lang', l);
    var h = document.documentElement; h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr';
    var sw = document.getElementById('langsw'); if (sw) sw.textContent = l === 'ar' ? 'English' : 'العربية';
    var nb = document.querySelector('#demonav .bk'); if (nb) nb.textContent = l === 'ar' ? 'العودة إلى المعرض' : 'Back to portfolio';
    var nt = document.querySelector('#demonav .tip'), bd = document.body; if (nt && bd.dataset['tip' + (l === 'ar' ? 'Ar' : 'En')]) nt.textContent = (l === 'ar' ? 'جرّبه: ' : 'Try it: ') + bd.dataset['tip' + (l === 'ar' ? 'Ar' : 'En')];
    A.apply(document); if (A.onLang) A.onLang(l, first);
  };
  A.t = function (k) { var d = A.dict[k]; return d ? d[A.lang] || d.en : k; };
  A.tx = function (o) { return o == null ? '' : typeof o === 'string' ? o : (o[A.lang] || o.en || o.ar); };
  A.apply = function (root) {
    root.querySelectorAll('[data-al-ar]').forEach(function (e) { e.setAttribute('aria-label', A.lang === 'ar' ? e.dataset.alAr : e.dataset.alEn); });
    root.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = A.t(e.dataset.t); });
    root.querySelectorAll('[data-t-ph]').forEach(function (e) { e.placeholder = A.t(e.dataset.tPh); });
    root.querySelectorAll('[data-t-aria]').forEach(function (e) { e.setAttribute('aria-label', A.t(e.dataset.tAria)); });
    if (A.dict.title) document.title = A.t('title');
  };
  A.money = function (n) { var v = (Math.round(n * 100) / 100); var s = v % 1 ? v.toFixed(2) : String(v); return A.lang === 'ar' ? s + ' ر.س' : 'SAR ' + s; };
  A.get = function (k, d) { try { var v = localStorage.getItem(A.ns + ':' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  A.put = function (k, v) { localStorage.setItem(A.ns + ':' + k, JSON.stringify(v)); };
  A.sheetOpen = function () { return !!document.querySelector('.sheet.on, [aria-modal="true"].on'); };
  A.toast = function (m) { var t = document.getElementById('toast'); if (!t) return; t.classList.toggle('top', A.sheetOpen()); t.textContent = m; t.classList.add('on'); clearTimeout(A._tt); A._tt = setTimeout(function () { t.classList.remove('on'); }, 2200); };
  A.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  A.banner = { ar: '', en: '' };
  return A;
})();

/* keyboard access: make click-only elements focusable and Enter/Space operable */
(function(){
  function fix(){
    document.querySelectorAll('*').forEach(function(e){
      if(e.__kb||typeof e.onclick!=='function')return;
      if(e.matches('a[href],button,input,select,textarea,summary,label'))return;
      e.__kb=1;var nest=e.querySelector('a[href],button,input,select,textarea');
      if(nest){if(e.matches('article,li,[class~=card],[class~=c]')&&e.querySelectorAll('a[href],button,input,select,textarea').length<4){e.tabIndex=0}else return}
      else{e.tabIndex=0;if(!e.getAttribute('role'))e.setAttribute('role','button')}
      e.addEventListener('keydown',function(ev){if((ev.key==='Enter'||ev.key===' ')&&ev.target===e){ev.preventDefault();e.click()}});
    });
  }
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,60)}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',fix);
})();
