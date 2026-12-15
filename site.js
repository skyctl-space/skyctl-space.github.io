/* Two small enhancements, no libraries: copy buttons on command blocks, and the Raspberry Pi / Linux tabs. */
(function () {
  document.querySelectorAll('pre.cmd').forEach(function (pre) {
    if (!navigator.clipboard) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cp'; b.textContent = 'Copy';
    b.setAttribute('aria-label', 'Copy these commands');
    b.addEventListener('click', function () {
      var code = pre.querySelector('code');
      navigator.clipboard.writeText((code || pre).innerText.replace(/\n$/, '')).then(function () {
        b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1800);
      });
    });
    pre.classList.add('has-cp'); pre.appendChild(b);
  });
  var tabs = document.querySelectorAll('[data-tab]');
  if (!tabs.length) return;
  function show(name) {
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function (e) { e.preventDefault(); var n = t.getAttribute('data-tab'); show(n); history.replaceState(null, '', '#' + n); });
  });
  show(location.hash === '#linux' ? 'linux' : 'pi');
})();
