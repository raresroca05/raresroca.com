(function () {
  var root = document.documentElement;
  var nav = document.querySelector('.nav');
  var links = document.getElementById('nav-links');
  var themeBtn = document.querySelector('.theme-toggle');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  var otherLanguage = document.querySelector('.lang a');
  if (otherLanguage) {
    otherLanguage.addEventListener('click', function () {
      try { localStorage.setItem('lang', otherLanguage.getAttribute('hreflang')); } catch (e) {}
    });
  }

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var chart = document.querySelector('.career-line');
  if (chart) {
    if ('IntersectionObserver' in window) {
      var chartIo = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          chart.classList.add('play');
          chartIo.disconnect();
        }
      }, { threshold: 0.35 });
      chartIo.observe(chart);
    } else {
      chart.classList.add('play');
    }
  }

  var navAnchors = Array.prototype.slice.call(links.querySelectorAll('a'));
  var sections = navAnchors.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  function fold(rows, button) {
    rows = Array.prototype.slice.call(rows, 3);
    if (!button || !rows.length) return;
    rows.forEach(function (row) { row.hidden = true; });
    var words = button.getAttribute(rows.length === 1 ? 'data-one' : 'data-many');
    if (words) button.textContent = words.replace('{n}', rows.length);
    button.hidden = false;
    button.addEventListener('click', function () {
      rows.forEach(function (row) { row.hidden = false; });
      button.hidden = true;
      var first = rows[0].matches('a') ? rows[0] : rows[0].querySelector('summary');
      if (first) first.focus({ preventScroll: true });
    });
  }

  fold(document.querySelectorAll('.jobs > li'), document.querySelector('.jobs-more'));
  fold(document.querySelectorAll('.work-grid-shots > .work:not(.work-gh)'), document.querySelector('.work-more'));

  function showJob(scroll) {
    var job = document.getElementById(location.hash.slice(1));
    if (!job || !job.matches('details.job')) return;
    var more = document.querySelector('.jobs-more');
    if (more && job.closest('li[hidden]')) more.click();
    job.open = true;
    job.querySelector('summary').focus({ preventScroll: true });
    if (scroll) job.scrollIntoView();
  }

  ['hashchange', 'load'].forEach(function (name) {
    window.addEventListener(name, function () { showJob(true); });
  });
  showJob(false);

  var copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    var label = copyBtn.querySelector('span');
    var idle = label.textContent;
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy');
      function done() {
        copyBtn.classList.add('copied');
        label.textContent = copyBtn.getAttribute('data-done');
        setTimeout(function () {
          copyBtn.classList.remove('copied');
          label.textContent = idle;
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          window.location.href = 'mailto:' + text;
        });
      } else {
        window.location.href = 'mailto:' + text;
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
