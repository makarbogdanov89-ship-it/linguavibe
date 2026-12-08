/* ===== Linguavibe Stats: streak + цель дня + поиск в словаре ===== */
(function () {
  'use strict';
  var KEY = 'linguavibe_stats';
  var GOAL = 15;
  var today = function () { return new Date().toISOString().slice(0, 10); };

  var stats;
  try { stats = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { stats = {}; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(stats)); } catch (e) {}
  }

  function initDay() {
    var t = today();
    if (stats.lastDate !== t) {
      var yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      stats.streak = stats.lastDate === yesterday ? (stats.streak || 0) : 0;
      stats.lastDate = t;
      stats.todayCount = 0;
      save();
    }
  }
  initDay();

  var panel = document.createElement('div');
  panel.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;' +
    'margin:10px auto;padding:8px 14px;max-width:960px;border-radius:12px;' +
    'background:var(--card, #fff);border:1px solid var(--border, #e0e0e0);' +
    'font-size:14px;color:var(--muted, #666);';

  var streakEl = document.createElement('span');
  streakEl.style.cssText = 'font-weight:600;white-space:nowrap;';

  var wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;align-items:center;gap:8px;flex:1;min-width:200px;';
  var barOuter = document.createElement('div');
  barOuter.style.cssText = 'flex:1;height:8px;border-radius:4px;overflow:hidden;' +
    'background:var(--border, #e0e0e0);';
  var barInner = document.createElement('div');
  barInner.style.cssText = 'height:100%;width:0;border-radius:4px;transition:width .3s;' +
    'background:linear-gradient(90deg, #4caf50, #8bc34a);';
  barOuter.appendChild(barInner);
  var countEl = document.createElement('span');
  countEl.style.cssText = 'white-space:nowrap;';
  wrap.appendChild(barOuter);
  wrap.appendChild(countEl);

  panel.appendChild(streakEl);
  panel.appendChild(wrap);
  document.body.appendChild(panel);

  var header = document.querySelector('header');
  if (header && header.parentNode) header.parentNode.insertBefore(panel, header.nextSibling);
  else document.body.insertBefore(panel, document.body.firstChild);

  var goalPlayed = false;

  function renderStats() {
    streakEl.textContent = '🔥 Дней подряд: ' + (stats.streak || 0);
    var n = Math.min(stats.todayCount || 0, GOAL);
    barInner.style.width = (n / GOAL * 100) + '%';
    countEl.textContent = stats.todayCount >= GOAL ? 'Цель выполнена! 🎉' : 'Сегодня: ' + (stats.todayCount || 0) + ' / ' + GOAL;
    countEl.style.color = stats.todayCount >= GOAL ? '#4caf50' : 'var(--muted, #666)';
  }

  function bump() {
    initDay();
    stats.todayCount = (stats.todayCount || 0) + 1;
    if (stats.todayCount === GOAL && !goalPlayed) {
      goalPlayed = true;
      stats.streak = (stats.streak || 0) + 1;
      if (window.AppSounds && AppSounds.playSuccess) AppSounds.playSuccess();
    }
    save();
    renderStats();
  }

  if (window.AppSounds && typeof AppSounds.playSuccess === 'function') {
    var origSuccess = AppSounds.playSuccess.bind(AppSounds);
    AppSounds.playSuccess = function () { bump(); return origSuccess.apply(null, arguments); };
  }

  window.answerCard = (function (orig) {
    return function (isKnown) {
      if (isKnown) bump();
      return orig ? orig.apply(this, arguments) : undefined;
    };
  })(window.answerCard);

  renderStats();

  function initVocabUI() {
    var list = document.getElementById('vocab-list');
    if (!list || document.getElementById('vocab-search')) return;

    var toolbar = document.createElement('div');
    toolbar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;';

    var search = document.createElement('input');
    search.id = 'vocab-search';
    search.type = 'search';
    search.placeholder = 'Поиск по слову или переводу…';
    search.style.cssText = 'flex:1;min-width:160px;padding:8px 12px;border-radius:8px;' +
      'border:1px solid var(--border, #ccc);background:var(--card, #fff);' +
      'color:inherit;font-size:14px;outline:none;';

    var filter = document.createElement('select');
    filter.id = 'vocab-filter';
    filter.style.cssText = 'padding:8px 10px;border-radius:8px;border:1px solid var(--border, #ccc);' +
      'background:var(--card, #fff);color:inherit;font-size:14px;cursor:pointer;';
    [
      ['all', 'Все'],
      ['known', 'Выучено'],
      ['learning', 'В процессе'],
      ['hard', 'Сложное']
    ].forEach(function (pair) {
      var opt = document.createElement('option');
      opt.value = pair[0];
      opt.textContent = pair[1];
      filter.appendChild(opt);
    });

    toolbar.appendChild(search);
    toolbar.appendChild(filter);
    list.parentNode.insertBefore(toolbar, list);

    function applyFilter() {
      var q = search.value.trim().toLowerCase();
      var f = filter.value;
      list.querySelectorAll('.vocab-item').forEach(function (item) {
        var text = (item.textContent || '').toLowerCase();
        var okText = !q || text.indexOf(q) !== -1;
        var cls = item.className.toLowerCase();
        var okStatus = f === 'all' ||
          (f === 'known' && (cls.indexOf('known') !== -1 || cls.indexOf('выуч') !== -1)) ||
          (f === 'learning' && (cls.indexOf('learning') !== -1 || cls.indexOf('процесс') !== -1)) ||
          (f === 'hard' && (cls.indexOf('hard') !== -1 || cls.indexOf('сложн') !== -1));
        item.style.display = okText && okStatus ? '' : 'none';
      });
    }

    search.addEventListener('input', applyFilter);
    filter.addEventListener('change', applyFilter);

    if (typeof window.renderVocabList === 'function' && !window.renderVocabList.__patched) {
      var orig = window.renderVocabList;
      window.renderVocabList = function () {
        var res = orig.apply(this, arguments);
        applyFilter();
        return res;
      };
      window.renderVocabList.__patched = true;
    }
  }

  initVocabUI();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVocabUI);
  }
})();
