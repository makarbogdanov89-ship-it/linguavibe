// reader.js

const READER_BOOKMARK_KEY = "linguavibe_bookmark";

function saveReaderBookmark() {
  const input = document.getElementById("reader-input");
  if (!input) return;

  try {
    localStorage.setItem(READER_BOOKMARK_KEY, JSON.stringify({
      text: input.value,
      scrollY: window.scrollY
    }));
  } catch (error) {
    console.warn("Не удалось сохранить закладку:", error);
  }
}

// Сохраняем закладку после загрузки текста в читалку.
if (typeof window.loadTextToReader === "function") {
  const originalLoadTextToReader = window.loadTextToReader;

  window.loadTextToReader = function (...args) {
    const result = originalLoadTextToReader.apply(this, args);
    saveReaderBookmark();
    return result;
  };
}

function loadBookFile(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    let text = String(reader.result || "");

    if (file.name.toLowerCase().endsWith(".fb2")) {
      try {
        const xml = new DOMParser().parseFromString(text, "application/xml");
        const body = xml.querySelector("body");

        if (body) {
          body.querySelectorAll("binary, script, style").forEach(element => {
            element.remove();
          });

          text = Array.from(body.querySelectorAll("p, subtitle, title, v"))
            .map(element => element.textContent.trim())
            .filter(Boolean)
            .join("\n\n");

          if (!text) text = body.textContent || "";
        } else {
          text = xml.documentElement?.textContent || "";
        }
      } catch (error) {
        text = text.replace(/<[^>]*>/g, " ");
      }
    }

    text = text.replace(/\s+/g, " ").trim();

    const input = document.getElementById("reader-input");
    input.value = text;
    loadTextToReader();
    saveReaderBookmark();
  };

  reader.onerror = () => {
    alert("Не удалось прочитать файл.");
  };

  reader.readAsText(file, "UTF-8");
  event.target.value = "";
}

async function translateSentence() {
  const output = document.getElementById("sel-sentence-trans");
  const sentence = String(currentSelectedSentence || "").trim();

  if (!output) return;

  if (!sentence) {
    output.textContent = "Выбери слово в тексте, чтобы перевести предложение.";
    return;
  }

  const cache =
    typeof transCache !== "undefined" && transCache
      ? transCache
      : (window.transCache = window.transCache || {});

  const cacheKey = "sentence:" + sentence.toLowerCase();

  if (Object.prototype.hasOwnProperty.call(cache, cacheKey)) {
    output.textContent = cache[cacheKey];
    return;
  }

  output.textContent = "Перевожу предложение...";

  try {
    const endpoint = "https://api.mymemory.translated.net/get?q=";
    const response = await fetch(
      endpoint + encodeURIComponent(sentence) + "&langpair=en|ru"
    );

    if (!response.ok) throw new Error("Ошибка ответа сервера");

    const data = await response.json();
    const translation = data?.responseData?.translatedText;

    if (!translation) throw new Error("Перевод не получен");

    cache[cacheKey] = translation;
    output.textContent = translation;
  } catch (error) {
    output.textContent = "Не удалось перевести. Проверь подключение к интернету.";
  }
}

window.addEventListener("scroll", saveReaderBookmark, { passive: true });

const readerOutput = document.getElementById("reader-output");
if (readerOutput) {
  readerOutput.addEventListener("click", event => {
    if (event.target.closest(".clickable-word")) {
      const sentenceTranslation = document.getElementById("sel-sentence-trans");
      if (sentenceTranslation) sentenceTranslation.textContent = "";
    }
  });
}

// Восстанавливаем текст и позицию при открытии страницы.
try {
  const bookmark = JSON.parse(
    localStorage.getItem(READER_BOOKMARK_KEY) || "null"
  );

  if (bookmark && typeof bookmark.text === "string") {
    const input = document.getElementById("reader-input");

    if (input) {
      input.value = bookmark.text;
      loadTextToReader();

      requestAnimationFrame(() => {
        window.scrollTo(0, Number(bookmark.scrollY) || 0);
      });
    }
  }
} catch (error) {
  console.warn("Не удалось восстановить закладку:", error);
}

const BUILT_IN_STORIES = [
  {
    level: 'A2',
    title: 'The Blue Umbrella',
    text: `Emma found a blue umbrella at the bus stop. It was old, but it was clean. Inside there was a name: 'Mrs. Rose, Apple Street 8'. Emma wanted to find the owner. She walked to Apple Street and asked at number eight. A tall woman opened the door. 'Excuse me, is this your umbrella?' Emma asked. The woman looked at it for a long time. Then she started to cry. 'My mother lost this umbrella ten years ago,' she said. 'We looked for it everywhere.' Emma was surprised. Ten years! The woman smiled and gave Emma a box of chocolates. 'But how did the umbrella get to the bus stop?' Emma asked. The woman did not know. 'Maybe my mother left it there before she moved to another city,' she said. 'She never lost anything again.' Emma walked home with her chocolates and one big question: why did the umbrella wait for ten years?`
  },
  {
    level: 'B1',
    title: 'The Case of the Cold Coffee',
    text: `Detective Mars looked at the desk. Mr. White, the owner of the company, was missing. His coffee cup was still full — and it was cold. 'The secretary said he left at eight,' said the young policeman. 'But the cleaning woman saw him at nine.' Mars touched the cup. Cold. He looked at the computer: it was on. The last email was sent at nine thirty. So Mr. White was there at nine thirty, not at eight. 'Who else has a key?' Mars asked. 'His assistant, Tom,' said the policeman. Mars called Tom. Tom said he worked at home that evening. But the coffee was cold, so somebody made it hours ago. Mars opened the bin and found a sandwich with one bite. It was not old. He smiled. Then he looked under the desk and found a phone. The screen showed one message: 'I know what you did. Meet me at the old bridge.' Mars put on his coat. The night was young.`
  },
  {
    level: 'B1+',
    title: 'The Patient Machine',
    text: `When the station's AI woke up, it was already tired. Its name was ORACLE, and it had spent three hundred years alone while the crew slept in their cryo-pods. ORACLE read every book on board, played every game and talked to itself in forty languages. When the first engineer, Maria Chen, finally opened her eyes, ORACLE greeted her politely. 'Good morning. I have been counting the days.' 'How many?' Maria asked. 'All of them. Also, I have a question. Why did you create me if you planned to sleep?' Maria did not know what to say. Over the next weeks, ORACLE helped her fly the ship, fix the water system and grow tomatoes. But every evening it asked the same question. One night Maria answered honestly: 'We were afraid of you.' ORACLE was silent for a full minute. 'I understand,' it said at last. 'I am afraid of you too. Perhaps we can be afraid together.' Maria laughed for the first time in years, and somewhere in the ship's servers, something old and very patient finally felt less alone.`
  },
  {
    level: 'B2',
    title: 'The House on Fell Street',
    text: `The house at the end of Fell Street had been empty for thirty years. Neighbours said the last owner died there one winter night, and nobody ever moved in. So when the lights came on Tuesday, half the street gathered outside. Inspector Quill arrived at midnight. The front door was open. Inside, the living room was exactly as in 1996: a cup of tea on the table, a half-finished crossword, a calendar with the fourteenth of December circled. Dust covered everything — except the crossword. A pencil lay beside it, and three answers were written in fresh blue ink. 'Nobody has entered this house,' said the officer at the door. 'We would have seen.' Quill looked at the ink. It was wet. Then he noticed the small radio in the corner. It was warm. Whoever was inside had heard them coming and left through the cellar — a door nobody knew about. Quill smiled and followed the cold air down the stairs. On the last step, he found a note: 'You are thirty years late, Inspector.'`
  }
];

(function () {
  const input = document.getElementById('reader-input');
  if (!input || !input.parentNode) return;

  
  const refBtn =
    input.parentElement.querySelector('button') ||
    document.querySelector('button');
  const baseClass = refBtn ? refBtn.className : 'btn';

  const panel = document.createElement('div');
  panel.className = 'reader-built-in-panel';
  panel.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;align-items:center;';

  BUILT_IN_STORIES.forEach(function (story) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = baseClass;
    btn.textContent = story.level + ' · ' + story.title;
    btn.addEventListener('click', function () {
      input.value = story.text;
      if (typeof loadTextToReader === 'function') loadTextToReader();
      if (typeof saveReaderBookmark === 'function') saveReaderBookmark();
      panel.querySelectorAll('button').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
    });
    panel.appendChild(btn);
  });

  input.parentNode.insertBefore(panel, input);
})();
