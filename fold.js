// Research cards: click the title (or image area outside the zoom link) to show/hide the description
(function () {
  document.querySelectorAll('.interest.fold').forEach(function (card) {
    var h = card.querySelector('h3');
    if (!h) return;
    h.setAttribute('role', 'button');
    h.setAttribute('tabindex', '0');
    h.setAttribute('aria-expanded', 'false');
    function toggle() {
      var open = card.classList.toggle('open');
      h.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
})();
