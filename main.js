(function () {
  var root = document.documentElement;
  var nav = document.querySelector('.nav');
  var links = document.getElementById('nav-links');
  var themeBtn = document.querySelector('.theme-toggle');
  var themeMeta = document.querySelectorAll('meta[name="theme-color"]');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function paintMeta() {
    var color = currentTheme() === 'dark' ? '#121212' : '#ffffff';
    themeMeta.forEach(function (m) { m.setAttribute('content', color); });
  }

  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    paintMeta();
  });
  if (root.getAttribute('data-theme')) paintMeta();

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var chart = document.querySelector('.telemetry');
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

  var sections = ['career', 'portfolio', 'work', 'contact'].map(function (id) {
    return document.getElementById(id);
  });
  var navAnchors = links.querySelectorAll('a');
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

  var jobs = document.querySelector('.jobs');
  var moreBtn = document.querySelector('.jobs-more');
  if (jobs && moreBtn) {
    var earlier = Array.prototype.slice.call(jobs.children, 3);
    if (earlier.length) {
      earlier.forEach(function (row) { row.hidden = true; });
      moreBtn.textContent = 'Show ' + earlier.length + ' earlier job' + (earlier.length === 1 ? '' : 's');
      moreBtn.hidden = false;
      moreBtn.addEventListener('click', function () {
        earlier.forEach(function (row) { row.hidden = false; });
        moreBtn.hidden = true;
        var first = earlier[0].querySelector('summary');
        if (first) first.focus({ preventScroll: true });
      });
    }
  }

  var copyBtn = document.querySelector('.copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy');
      var label = copyBtn.querySelector('span');
      function done() {
        copyBtn.classList.add('copied');
        label.textContent = 'Copied';
        setTimeout(function () {
          copyBtn.classList.remove('copied');
          label.textContent = 'Copy email';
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
