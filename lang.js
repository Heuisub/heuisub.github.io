/* Language toggle (English / 한국어).
   Elements with data-ko="..." swap their content; .en / .ko blocks are shown per language.
   The choice is kept in localStorage so it carries across pages. */
(function () {
  var KEY = 'lang';
  var root = document.documentElement;

  function apply(lang) {
    var ko = lang === 'ko';
    root.classList.toggle('lang-ko', ko);
    root.lang = ko ? 'ko' : 'en';
    var els = document.querySelectorAll('[data-ko]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.getAttribute('data-en') === null) e.setAttribute('data-en', e.innerHTML);
      e.innerHTML = ko ? e.getAttribute('data-ko') : e.getAttribute('data-en');
    }
    if (btn) {
      btn.textContent = ko ? 'EN' : '한국어';
      btn.setAttribute('aria-label', ko ? 'Switch to English' : '한국어로 보기');
    }
  }

  var btn = null;
  var ul = document.querySelector('.nav > ul');
  if (ul) {
    var li = document.createElement('li');
    li.className = 'lang-li';
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    li.appendChild(btn);
    ul.appendChild(li);
    btn.addEventListener('click', function () {
      var next = root.classList.contains('lang-ko') ? 'en' : 'ko';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
  }

  var saved = 'en';
  try { saved = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  var m = /[?&]lang=(ko|en)\b/.exec(location.search);   // e.g. index.html?lang=ko
  if (m) { saved = m[1]; try { localStorage.setItem(KEY, saved); } catch (e) {} }
  apply(saved);
})();
