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