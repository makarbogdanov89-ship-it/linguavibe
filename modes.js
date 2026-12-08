/* ===== modes.js: Аудирование + Блиц на 60 секунд ===== */

var trainerArea = document.getElementById('trainer-area');

function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function speak(text, rate) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate || 1;
  window.speechSynthesis.speak(u);
}

function pickOptions(correct, key) {
  var pool = words.filter(function (w) { return w[key] !== correct[key]; });
  var wrong = shuffle(pool).slice(0, 3);
  return shuffle([correct].concat(wrong));
}

/* ---------- 🎧 Аудирование ---------- */

var listenStreak = 0;

function startListening() {
  listenStreak = 0;
  if (typeof clearInterval === 'function' && window.__blitzTimer) {
    clearInterval(window.__blitzTimer);
    window.__blitzTimer = null;
  }
  nextListeningWord();
}

function nextListeningWord() {
  if (!trainerArea) return;
  if (!words || words.length < 4) {
    trainerArea.innerHTML = '<p style="color:var(--muted,#888)">Нужно минимум 4 слова в словаре.</p>';
    return;
  }
  var word = words[Math.floor(Math.random() * words.length)];
  var options = pickOptions(word, 'ru');

  trainerArea.innerHTML = '';

  var streakEl = document.createElement('div');
  streakEl.style.cssText = 'margin-bottom:10px;color:var(--muted,#888);font-size:14px;';
  streakEl.textContent = 'Серия: ' + listenStreak;

  var bigBtn = document.createElement('button');
  bigBtn.className = 'btn btn-speak';
  bigBtn.style.cssText = 'font-size:20px;padding:16px 24px;';
  bigBtn.textContent = '🔊 Прослушать ещё раз';
  bigBtn.addEventListener('click', function () { speak(word.en, 1); });

  var slowBtn = document.createElement('button');
  slowBtn.className = 'btn';
  slowBtn.style.cssText = 'margin-left:8px;font-size:16px;';
  slowBtn.textContent = '🐢 Медленно';
  slowBtn.addEventListener('click', function () { speak(word.en, 0.65); });

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:16px 0;';
  btnRow.appendChild(bigBtn);
  btnRow.appendChild(slowBtn);

  var optsWrap = document.createElement('div');
  optsWrap.style.cssText = 'display:grid;gap:8px;max-width:420px;margin:0 auto;';

  var answered = false;

  options.forEach(function (opt) {
    var b = document.createElement('button');
    b.className = 'btn';
    b.style.cssText = 'padding:12px;font-size:16px;';
    b.textContent = opt.ru;
    b.addEventListener('click', function () {
      if (answered) return;
      if (opt.ru === word.ru) {
        answered = true;
        if (typeof playCorrect === 'function') playCorrect();
        b.style.background = '#4caf50';
        b.style.borderColor = '#4caf50';
        b.style.color = '#fff';
        streakEl.textContent = 'Серия: ' + (++listenStreak);
        revealEn.textContent = 'Это слово: ' + word.en;
        speak(word.en, 1);
        setTimeout(nextListeningWord, 1000);
      } else {
        if (typeof playWrong === 'function') playWrong();
        b.style.background = '#e53935';
        b.style.borderColor = '#e53935';
        b.style.color = '#fff';
      }
    });
    optsWrap.appendChild(b);
  });

  var revealEn = document.createElement('div');
  revealEn.style.cssText = 'text-align:center;font-size:22px;font-weight:600;margin:12px 0;min-height:28px;';

  trainerArea.appendChild(streakEl);
  trainerArea.appendChild(btnRow);
  trainerArea.appendChild(revealEn);
  trainerArea.appendChild(optsWrap);

  speak(word.en, 1);
}

/* ---------- ⚡ Блиц на 60 секунд ---------- */

var BLITZ_TOTAL = 60;
var blitzScore = 0;
var blitzTimeLeft = 0;
var blitzCorrect = null;

function startBlitz() {
  if (typeof clearInterval === 'function' && window.__blitzTimer) {
    clearInterval(window.__blitzTimer);
    window.__blitzTimer = null;
  }
  blitzScore = 0;
  blitzTimeLeft = BLITZ_TOTAL;
  nextBlitzQuestion();
  window.__blitzTimer = setInterval(function () {
    blitzTimeLeft--;
    if (blitzTimeLeft <= 0) {
      blitzTimeLeft = 0;
      updateBlitzHud();
      clearInterval(window.__blitzTimer);
      window.__blitzTimer = null;
      endBlitz();
    } else {
      updateBlitzHud();
    }
  }, 1000);
}

function updateBlitzHud() {
  var timeEl = document.getElementById('blitz-time');
  var scoreEl = document.getElementById('blitz-score');
  var recEl = document.getElementById('blitz-record');
  var record = Number(localStorage.getItem('linguavibe_blitz_record')) || 0;
  if (timeEl) timeEl.textContent = blitzTimeLeft;
  if (scoreEl) scoreEl.textContent = blitzScore;
  if (recEl) recEl.textContent = Math.max(record, blitzScore);
}

function endBlitz() {
  var record = Number(localStorage.getItem('linguavibe_blitz_record')) || 0;
  var isNewRecord = blitzScore > record;
  if (isNewRecord) {
    try { localStorage.setItem('linguavibe_blitz_record', String(blitzScore)); } catch (e) {}
  }
  if (!trainerArea) return;
  trainerArea.innerHTML = '';

  var title = document.createElement('h3');
  title.textContent = isNewRecord ? '🏆 Новый рекорд!' : '⏱ Время вышло!';
  title.style.cssText = 'text-align:center;';

  var res = document.createElement('div');
  res.style.cssText = 'text-align:center;font-size:20px;margin:12px 0;';
  res.textContent = 'Ваш счёт: ' + blitzScore + ' · Рекорд: ' + Math.max(record, blitzScore);

  var again = document.createElement('button');
  again.className = 'btn btn-primary';
  again.style.cssText = 'display:block;margin:16px auto;padding:12px 28px;font-size:16px;';
  again.textContent = 'Сыграть ещё';
  again.addEventListener('click', startBlitz);

  trainerArea.appendChild(title);
  trainerArea.appendChild(res);
  trainerArea.appendChild(again);
}

function nextBlitzQuestion() {
  if (!trainerArea) return;
  if (!words || words.length < 4) {
    trainerArea.innerHTML = '<p style="color:var(--muted,#888)">Нужно минимум 4 слова в словаре.</p>';
    return;
  }
  var word = words[Math.floor(Math.random() * words.length)];
  var options = pickOptions(word, 'ru');

  trainerArea.innerHTML = '';

  var hud = document.createElement('div');
  hud.style.cssText = 'display:flex;gap:16px;justify-content:center;align-items:center;' +
    'margin-bottom:16px;font-size:16px;flex-wrap:wrap;';
  hud.innerHTML =
    '⏱ <span id="blitz-time" style="font-weight:700;min-width:28px;display:inline-block;"></span> c' +
    ' · 💯 Счёт: <span id="blitz-score" style="font-weight:700;"></span>' +
    ' · 🏆 Рекорд: <span id="blitz-record" style="font-weight:700;"></span>';

  var question = document.createElement('div');
  question.style.cssText = 'text-align:center;font-size:28px;font-weight:700;margin-bottom:16px;';
  question.textContent = word.en;

  var speakBtn = document.createElement('button');
  speakBtn.className = 'btn btn-speak';
  speakBtn.style.cssText = 'display:block;margin:0 auto 16px;';
  speakBtn.textContent = '🔊 Произнести';
  speakBtn.addEventListener('click', function () { speak(word.en, 1); });

  var optsWrap = document.createElement('div');
  optsWrap.style.cssText = 'display:grid;gap:8px;max-width:420px;margin:0 auto;';

  options.forEach(function (opt) {
    var b = document.createElement('button');
    b.className = 'btn';
    b.style.cssText = 'padding:12px;font-size:16px;';
    b.textContent = opt.ru;
    b.addEventListener('click', function () {
      if (opt.ru === word.ru) {
        blitzScore++;
        if (typeof playCorrect === 'function') playCorrect();
      } else {
        blitzTimeLeft = Math.max(0, blitzTimeLeft - 2);
        if (typeof playWrong === 'function') playWrong();
        updateBlitzHud();
        if (blitzTimeLeft <= 0) {
          clearInterval(window.__blitzTimer);
          window.__blitzTimer = null;
          endBlitz();
          return;
        }
      }
      nextBlitzQuestion();
    });
    optsWrap.appendChild(b);
  });

  trainerArea.appendChild(hud);
  trainerArea.appendChild(question);
  trainerArea.appendChild(speakBtn);
  trainerArea.appendChild(optsWrap);

  updateBlitzHud();
  speak(word.en, 1);
}
