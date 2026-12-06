const booksList = [
  {
    title: "Essential Grammar in Use",
    level: "A1–B1",
    description: "Начальный уровень: основные грамматические темы с простыми объяснениями и упражнениями. Автор — Raymond Murphy.",
    searchUrl: "https://www.google.com/search?q=" +
      encodeURIComponent("Essential Grammar in Use Raymond Murphy Cambridge official book sample PDF")
  },
  {
    title: "English Grammar in Use",
    level: "B1–B2",
    description: "Практический справочник и упражнения для продолжающих. Автор — Raymond Murphy.",
    searchUrl: "https://www.google.com/search?q=" +
      encodeURIComponent("English Grammar in Use Raymond Murphy Cambridge official book sample PDF")
  },
  {
    title: "Advanced Grammar in Use",
    level: "C1–C2",
    description: "Грамматика продвинутого уровня с подробными объяснениями и заданиями. Автор — Martin Hewings.",
    searchUrl: "https://www.google.com/search?q=" +
      encodeURIComponent("Advanced Grammar in Use Cambridge official book sample PDF")
  },
  {
    title: "English Short Stories for Beginners",
    level: "A1–A2",
    description: "Короткие рассказы для тренировки чтения и расширения словарного запаса. Ищи легальные бесплатные тексты и материалы.",
    searchUrl: "https://www.gutenberg.org/ebooks/search/?query=" +
      encodeURIComponent("English short stories")
  }
];

function renderBooks() {
  const grid = document.getElementById("books-grid");
  if (!grid) return;

  grid.replaceChildren();

  booksList.forEach(book => {
    const card = document.createElement("article");
    card.className = "box";
    card.style.marginBottom = "0";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const level = document.createElement("span");
    level.className = "status-badge status-learning";
    level.textContent = book.level;
    level.style.display = "inline-flex";
    level.style.marginBottom = "12px";

    const description = document.createElement("p");
    description.textContent = book.description;
    description.style.color = "var(--muted)";
    description.style.lineHeight = "1.5";
    description.style.marginBottom = "16px";

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.flexWrap = "wrap";
    actions.style.gap = "8px";

    const searchLink = document.createElement("a");
    searchLink.className = "btn btn-speak";
    searchLink.href = book.searchUrl;
    searchLink.target = "_blank";
    searchLink.rel = "noopener noreferrer";
    searchLink.textContent = "🔎 Найти легальный материал";
    searchLink.style.textDecoration = "none";

    const openButton = document.createElement("button");
    openButton.className = "btn btn-primary";
    openButton.type = "button";
    openButton.textContent = "📂 Открыть свой PDF";
    openButton.addEventListener("click", () => {
      document.getElementById("pdf-upload").click();
    });

    actions.append(searchLink, openButton);
    card.append(title, level, description, actions);
    grid.appendChild(card);
  });
}

let currentPdfUrl = null;

function openLocalPdf(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const isPdf =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf");

  if (!isPdf) {
    alert("Выбери PDF-файл.");
    event.target.value = "";
    return;
  }

  if (currentPdfUrl) {
    URL.revokeObjectURL(currentPdfUrl);
  }

  currentPdfUrl = URL.createObjectURL(file);

  document.getElementById("pdf-title").textContent = file.name;
  document.getElementById("pdf-frame").src = currentPdfUrl;

  const viewer = document.getElementById("pdf-viewer-box");
  viewer.style.display = "block";
  viewer.scrollIntoView({ behavior: "smooth", block: "start" });

  event.target.value = "";
}

function closePdfViewer() {
  const viewer = document.getElementById("pdf-viewer-box");
  const frame = document.getElementById("pdf-frame");

  frame.src = "about:blank";
  viewer.style.display = "none";

  if (currentPdfUrl) {
    URL.revokeObjectURL(currentPdfUrl);
    currentPdfUrl = null;
  }
}

renderBooks();
async function translateLibWord() {
  const input = document.getElementById("lib-word-input");
  const result = document.getElementById("lib-trans-result");
  const original = input?.value.trim();

  if (!original || !result) return;

  const isRussian = /[а-яё]/i.test(original);
  const langpair = isRussian ? "ru|en" : "en|ru";
  const cacheKey = `${langpair}:${original.toLowerCase()}`;

  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem("linguavibe_lib_cache") || "{}");
    if (!cache || typeof cache !== "object" || Array.isArray(cache)) cache = {};
  } catch {
    cache = {};
  }

  const setWordPair = translation => {
    window.linguaVibeLibWord = {
      original,
      en: isRussian ? translation : original,
      ru: isRussian ? original : translation
    };
    result.textContent = translation;
  };

  if (typeof cache[cacheKey] === "string") {
    setWordPair(cache[cacheKey]);
    return;
  }

  result.textContent = "Перевожу…";

  try {
    const url =
      "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(original) +
      "&langpair=" +
      langpair;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Translation request failed");

    const data = await response.json();
    const exactMatch =
      !isRussian && !/\s/.test(original)
        ? data.matches?.find(
            match =>
              typeof match.segment === "string" &&
              match.segment.trim().toLowerCase() === original.toLowerCase() &&
              typeof match.translation === "string" &&
              match.translation.trim()
          )
        : null;

    const translation = (
      exactMatch?.translation || data.responseData?.translatedText || ""
    ).trim();

    if (!translation) throw new Error("Translation not found");

    cache[cacheKey] = translation;
    localStorage.setItem("linguavibe_lib_cache", JSON.stringify(cache));
    setWordPair(translation);
  } catch {
    window.linguaVibeLibWord = null;
    result.textContent = "Не удалось перевести слово.";
  }
}

function speakLibWord() {
  const word = window.linguaVibeLibWord?.en;
  if (!word || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  window.speechSynthesis.speak(utterance);
}

function saveLibWord() {
  const result = document.getElementById("lib-trans-result");
  const pair = window.linguaVibeLibWord;

  if (!pair?.en || !pair?.ru) {
    if (result) result.textContent = "Сначала переведи слово.";
    return;
  }

  let vocabulary;

  try {
    const saved = JSON.parse(localStorage.getItem("my_vocab") || "[]");
    vocabulary = Array.isArray(saved) ? saved : [];
  } catch {
    vocabulary = [];
  }

  const exists = vocabulary.some(
    word => word?.en?.trim().toLowerCase() === pair.en.trim().toLowerCase()
  );

  if (exists) {
    if (result) result.textContent = "Это слово уже есть в словаре.";
    return;
  }

  vocabulary.push({
    en: pair.en,
    ru: pair.ru,
    status: "new",
    weight: 1
  });

  localStorage.setItem("my_vocab", JSON.stringify(vocabulary));
  if (result) result.textContent = "Сохранено!";
}