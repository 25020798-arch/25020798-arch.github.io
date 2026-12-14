/* Hieu ung nho cho wiki: gon nuoc khi bam nut, va trang vao nhe khi doi trang. Khong dung thu vien. */
(function () {
  'use strict';
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var BTN = '.iconbtn,.copy,.more,.seg button';
  document.addEventListener('pointerdown', function (e) {
    if (mq.matches || e.button !== 0 || typeof Element.prototype.animate !== 'function') return;
    var b = e.target.closest && e.target.closest(BTN);
    if (!b || b.disabled) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 1.8;
    if (!s) return;
    var d = document.createElement('span');
    d.className = 'fx-ripple'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(d);
    var a = d.animate([{ transform: 'scale(.08)', opacity: .6 }, { transform: 'scale(1)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
    a.onfinish = a.oncancel = function () { d.remove(); };
  }, { passive: true });
  window.addEventListener('hashchange', function () {
    var m = document.getElementById('main');
    if (!m || mq.matches) return;
    m.removeAttribute('data-fx'); void m.offsetWidth; m.setAttribute('data-fx', 'in');
  });
})();
