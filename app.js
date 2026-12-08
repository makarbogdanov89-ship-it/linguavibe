const defaultWords = [
  { en: "Nevertheless", ru: "Тем не менее", ex: "The weather was cold; nevertheless, we went for a walk.", weight: 3 },
  { en: "To accomplish", ru: "Достигать, выполнять", ex: "She accomplished all her goals this year.", weight: 3 },
  { en: "Crucial", ru: "Ключевой, решающий", ex: "Consistency is crucial when learning a new language.", weight: 3 },
  { en: "To postpone", ru: "Откладывать", ex: "We had to postpone the meeting until Monday.", weight: 3 },
  { en: "Reliable", ru: "Надёжный", ex: "He is a very reliable friend who always helps.", weight: 3 },
  { en: "Furthermore", ru: "Более того, кроме того", ex: "The app is free; furthermore, it works offline.", weight: 3 },
  { en: "Consequently", ru: "Следовательно, в результате", ex: "He didn't study; consequently, he failed the test.", weight: 3 },
  { en: "To evaluate", ru: "Оценивать", ex: "We need to evaluate the results of our work.", weight: 3 },
  { en: "Significant", ru: "Значительный, важный", ex: "There was a significant improvement in his English.", weight: 3 },
  { en: "To maintain", ru: "Поддерживать, сохранять", ex: "It is important to maintain a healthy routine.", weight: 3 },
  { en: "Although", ru: "Хотя, несмотря на то что", ex: "Although it was raining, we decided to go out.", weight: 3 },
  { en: "To enhance", ru: "Улучшать, усиливать", ex: "Reading books will enhance your vocabulary.", weight: 3 },
  { en: "Inevitable", ru: "Неизбежный", ex: "Mistakes are an inevitable part of learning.", weight: 3 },
  { en: "To overcome", ru: "Преодолевать", ex: "She managed to overcome her fear of speaking.", weight: 3 },
  { en: "Meanwhile", ru: "Тем временем", ex: "I was cooking dinner; meanwhile, he set the table.", weight: 3 },
  { en: "To assume", ru: "Предполагать", ex: "I assume you have already finished the task.", weight: 3 },
  { en: "Approach", ru: "Подход, метод", ex: "We need a fresh approach to solve this problem.", weight: 3 },
  { en: "To require", ru: "Требовать, нуждаться", ex: "This project requires a lot of patience.", weight: 3 },
  { en: "Eventually", ru: "В конце концов, в итоге", ex: "Eventually, they found a great solution.", weight: 3 },
  { en: "To determine", ru: "Определять, решать", ex: "Your attitude determines your success.", weight: 3 },
  { en: "Advantage", ru: "Преимущество", ex: "Knowing English gives you a huge advantage.", weight: 3 },
  { en: "To clarify", ru: "Прояснять, уточнять", ex: "Could you clarify what you meant by that?", weight: 3 },
  { en: "Flexible", ru: "Гибкий", ex: "A flexible schedule helps balance work and study.", weight: 3 },
  { en: "To encourage", ru: "Поощрять, вдохновлять", ex: "Good teachers always encourage their students.", weight: 3 },
  { en: "Obstacle", ru: "Препятствие", ex: "Lack of time is the main obstacle for many people.", weight: 3 },
  { en: "To reduce", ru: "Уменьшать, сокращать", ex: "We should reduce unnecessary expenses.", weight: 3 },
  { en: "Accurate", ru: "Точный", ex: "Make sure your translation is accurate.", weight: 3 },
  { en: "To provide", ru: "Предоставлять, обеспечивать", ex: "This website provides free study materials.", weight: 3 },
  { en: "Essential", ru: "Необходимый, существенный", ex: "Practice is essential for mastering any skill.", weight: 3 },
  { en: "To delay", ru: "Задерживать, откладывать", ex: "The flight was delayed due to heavy fog.", weight: 3 },
  { en: "In addition", ru: "Вдобавок, кроме того", ex: "In addition to English, he is learning Spanish.", weight: 3 },
  { en: "To recognize", ru: "Узнавать, признавать", ex: "I didn't recognize him at first.", weight: 3 },
  { en: "Sufficient", ru: "Достаточный", ex: "Do we have sufficient time to finish?", weight: 3 },
  { en: "To contribute", ru: "Вносить вклад", ex: "Everyone contributed to the team's success.", weight: 3 },
  { en: "Opportunity", ru: "Возможность", ex: "Don't miss this great opportunity to practice.", weight: 3 }
];

function normalizeWord(word) {
  const weight = Number(word.weight);

  return {
    en: String(word.en || "").trim(),
    ru: String(word.ru || "").trim(),
    ex: String(word.ex || ""),
    weight: Number.isFinite(weight)
      ? Math.min(10, Math.max(1, weight))
      : 3
  };
}

function loadWords() {
  try {
    const saved = JSON.parse(localStorage.getItem("my_vocab"));
    if (Array.isArray(saved)) {
      return saved
        .filter(word => word && word.en)
        .map(normalizeWord);
    }
  } catch (error) {
    console.warn("Не удалось загрузить словарь:", error);
  }

  return defaultWords.map(normalizeWord);
}

let words = loadWords();
let currentIndex = 0;
let known = 0;
let unknown = 0;
let isFlipped = false;
let currentSelectedWord = "";
let currentSelectedTrans = "";
let currentSelectedSentence = "";

function saveToStorage() {
  localStorage.setItem("my_vocab", JSON.stringify(words));

  const totalWords = document.getElementById("total-words");
  if (totalWords) totalWords.innerText = words.length;

  renderVocabList();
}

function switchTab(tabName, btn) {
  document.querySelectorAll(".tab-content").forEach(element => {
    element.classList.remove("active");
  });

  document.querySelectorAll(".tab-btn").forEach(element => {
    element.classList.remove("active");
  });

  document.getElementById("tab-" + tabName).classList.add("active");
  btn.classList.add("active");

  if (
    tabName === "reader" &&
    !document.getElementById("reader-output").innerHTML
  ) {
    loadTextToReader();
  }
}

function renderCard() {
  const wordElement = document.getElementById("word-en");
  const translationElement = document.getElementById("word-ru");
  const exampleElement = document.getElementById("word-example");

  if (words.length === 0) {
    wordElement.innerText = "Словарь пуст";
    translationElement.innerText = "";
    exampleElement.innerText = "";
    return;
  }

  currentIndex = ((currentIndex % words.length) + words.length) % words.length;
  const card = words[currentIndex];

  wordElement.innerText = card.en;
  translationElement.innerText = card.ru;
  exampleElement.innerText = '"' + card.ex + '"';

  if (isFlipped) {
    document.getElementById("card-inner").classList.remove("flipped");
    isFlipped = false;
  }
}

function flipCard() {
  if (words.length === 0) return;

  isFlipped = !isFlipped;
  document.getElementById("card-inner").classList.toggle("flipped");
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("Озвучка не поддерживается этим браузером.");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  speechSynthesis.speak(utterance);
}

function speakWord(event) {
  event.stopPropagation();

  if (words.length > 0) {
    speakText(words[currentIndex].en);
  }
}

function chooseNextWord() {
  if (words.length <= 1) return currentIndex;

  const candidates = words
    .map((word, index) => ({ word, index }))
    .filter(item => item.index !== currentIndex);

  const totalWeight = candidates.reduce((sum, item) => {
    return sum + item.word.weight;
  }, 0);

  let randomWeight = Math.random() * totalWeight;

  for (const item of candidates) {
    randomWeight -= item.word.weight;
    if (randomWeight < 0) return item.index;
  }

  return candidates[candidates.length - 1].index;
}

function answerCard(isKnown) {
  if (words.length === 0) return;

  const currentWord = words[currentIndex];

  if (isKnown) {
    known++;
    currentWord.weight = Math.max(1, currentWord.weight - 1);
  } else {
    unknown++;
    currentWord.weight = Math.min(10, currentWord.weight + 2);
  }

  document.getElementById("known-count").innerText = known;
  document.getElementById("unknown-count").innerText = unknown;

  saveToStorage();
  currentIndex = chooseNextWord();
  renderCard();
}

function addWord() {
  const en = document.getElementById("input-en").value.trim();
  const ru = document.getElementById("input-ru").value.trim();
  const ex = document.getElementById("input-ex").value.trim() || "Added manually.";

  if (!en || !ru) {
    alert("Введи слово и перевод!");
    return;
  }

  words.push({ en, ru, ex, weight: 3 });
  saveToStorage();

  document.getElementById("input-en").value = "";
  document.getElementById("input-ru").value = "";
  document.getElementById("input-ex").value = "";

  currentIndex = words.length - 1;
  renderCard();
}

function deleteWord(index) {
  words.splice(index, 1);

  if (words.length === 0) {
    currentIndex = 0;
  } else if (index < currentIndex) {
    currentIndex--;
  } else if (currentIndex >= words.length) {
    currentIndex = 0;
  }

  saveToStorage();
  renderCard();
}

function renderVocabList() {
  const list = document.getElementById("vocab-list");
  if (!list) return;

  list.replaceChildren();

  words.forEach((word, index) => {
    let statusText;
    let statusClass;

    if (word.weight === 1) {
      statusText = "Выучено";
      statusClass = "status-learned";
    } else if (word.weight <= 3) {
      statusText = "В процессе";
      statusClass = "status-learning";
    } else {
      statusText = "Сложное";
      statusClass = "status-hard";
    }

    const item = document.createElement("div");
    item.className = "vocab-item";

    const details = document.createElement("div");

    const title = document.createElement("strong");
    title.style.color = "#fff";
    title.textContent = word.en;

    const status = document.createElement("span");
    status.className = "status-badge " + statusClass;
    status.textContent = statusText;

    const translation = document.createElement("span");
    translation.style.color = "#38bdf8";
    translation.textContent = " — " + word.ru;

    const example = document.createElement("div");
    example.style.fontSize = "13px";
    example.style.color = "var(--muted)";
    example.textContent = word.ex;

    details.append(title, " ", status, translation, example);

    const deleteButton = document.createElement("button");
    deleteButton.className = "del-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "🗑";
    deleteButton.setAttribute("aria-label", "Удалить слово");
    deleteButton.addEventListener("click", () => deleteWord(index));

    item.append(details, deleteButton);
    list.appendChild(item);
  });
}

function loadTextToReader() {
  const raw = document.getElementById("reader-input").value;
  const output = document.getElementById("reader-output");

  output.replaceChildren();

  raw.split(/(\s+)/).forEach(token => {
    const clean = token.replace(/[^a-zA-Z'-]/g, "");

    if (clean.length > 1) {
      const span = document.createElement("span");
      span.className = "clickable-word";
      span.textContent = token;
      span.addEventListener("click", () => translateWord(clean, span));
      output.appendChild(span);
    } else {
      output.appendChild(document.createTextNode(token));
    }
  });
}

async function translateWord(word, el) {
  const transCache = translateWord.transCache || (translateWord.transCache = {});
  const cacheKey = word.trim().toLowerCase();

  currentSelectedWord = word;
  currentSelectedSentence =
    el.parentElement.innerText.split(".").find(sentence => sentence.includes(word)) ||
    "From reader";

  document.getElementById("translator-popup").style.display = "flex";
  document.getElementById("sel-word").innerText = word;

  if (Object.prototype.hasOwnProperty.call(transCache, cacheKey)) {
    currentSelectedTrans = transCache[cacheKey];
    document.getElementById("sel-trans").innerText = currentSelectedTrans;
    return;
  }

  document.getElementById("sel-trans").innerText = "перевожу...";

  try {
    const apiBase = "https://" + "api.mymemory.translated.net/get?q=";
    const response = await fetch(
      apiBase + encodeURIComponent(word) + "&langpair=en|ru"
    );
    const data = await response.json();

    currentSelectedTrans = data.responseData.translatedText.toLowerCase();
    transCache[cacheKey] = currentSelectedTrans;
    document.getElementById("sel-trans").innerText = currentSelectedTrans;
  } catch (error) {
    currentSelectedTrans = "";
    document.getElementById("sel-trans").innerText = "ошибка сети";
  }
}

function speakSelected() {
  if (currentSelectedWord) {
    speakText(currentSelectedWord);
  }
}

function saveSelectedWord() {
  if (!currentSelectedWord || !currentSelectedTrans) return;

  words.push({
    en: currentSelectedWord,
    ru: currentSelectedTrans,
    ex: currentSelectedSentence.trim() + ".",
    weight: 3
  });

  saveToStorage();
  alert('Слово "' + currentSelectedWord + '" добавлено в карточки!');
}

function exportVocab() {
  const content = JSON.stringify(words, null, 2);
  const file = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "linguavibe_vocab.json";
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

async function importVocab(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  try {
    const content = await file.text();
    const importedData = JSON.parse(content);
    const importedWords = Array.isArray(importedData)
      ? importedData
      : importedData.words;

    if (!Array.isArray(importedWords)) {
      throw new Error("Неверный формат словаря");
    }

    const existingWords = new Set(
      words.map(word => word.en.trim().toLowerCase())
    );

    let addedCount = 0;

    importedWords.forEach(item => {
      if (!item || typeof item.en !== "string" || !item.en.trim()) return;

      const normalized = normalizeWord(item);
      const key = normalized.en.toLowerCase();

      if (existingWords.has(key)) return;

      words.push(normalized);
      existingWords.add(key);
      addedCount++;
    });

    saveToStorage();

    if (addedCount > 0 && words.length === addedCount) {
      currentIndex = 0;
    }

    renderCard();
    alert("Добавлено слов: " + addedCount);
  } catch (error) {
    alert("Не удалось загрузить словарь. Проверь файл .json.");
  } finally {
    event.target.value = "";
  }
}

saveToStorage();
renderCard();