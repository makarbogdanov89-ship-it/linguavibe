// trainer.js

function startQuiz() {
  const area = document.getElementById("trainer-area");

  if (!Array.isArray(words) || words.length < 4) {
    area.textContent = "Добавь хотя бы 4 слова в словарь";
    return;
  }

  const answerWord = words[Math.floor(Math.random() * words.length)];
  const otherWords = words.filter(word => word !== answerWord);
  const options = [
    { text: answerWord.ru, correct: true },
    ...otherWords
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(word => ({ text: word.ru, correct: false }))
  ].sort(() => Math.random() - 0.5);

  area.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = answerWord.en;

  const speakButton = document.createElement("button");
  speakButton.className = "btn btn-speak";
  speakButton.type = "button";
  speakButton.textContent = "🔊 Озвучить";
  speakButton.addEventListener("click", () => speakText(answerWord.en));

  const optionsList = document.createElement("div");
  optionsList.className = "quiz-options";

  let answered = false;

  options.forEach(option => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option.text;

    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;

      optionsList.querySelectorAll(".quiz-option").forEach(item => {
        item.disabled = true;
      });

      if (option.correct) {
        button.classList.add("correct");
        answerWord.weight = Math.max(1, Number(answerWord.weight) - 1 || 1);
      } else {
        button.classList.add("wrong");
        answerWord.weight = Math.min(10, (Number(answerWord.weight) || 3) + 2);

        const correctButton = [...optionsList.children].find(
          item => item.textContent === answerWord.ru
        );
        if (correctButton) correctButton.classList.add("correct");
      }

      saveToStorage();
      window.setTimeout(startQuiz, 1000);
    });

    optionsList.appendChild(button);
  });

  area.append(title, speakButton, optionsList);
}

function startBuilder() {
  const area = document.getElementById("trainer-area");
  const suitableWords = Array.isArray(words)
    ? words.filter(word =>
        typeof word.ex === "string" &&
        word.ex.trim().split(/\s+/).length >= 3
      )
    : [];

  if (suitableWords.length === 0) {
    area.textContent = "Добавь в словарь слово с примером минимум из 3 слов";
    return;
  }

  const selectedWord =
    suitableWords[Math.floor(Math.random() * suitableWords.length)];
  const sentenceWords = selectedWord.ex.trim().split(/\s+/);
  const shuffledWords = [...sentenceWords];

  for (let i = shuffledWords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledWords[i], shuffledWords[j]] = [shuffledWords[j], shuffledWords[i]];
  }

  if (
    shuffledWords.every((word, index) => word === sentenceWords[index]) &&
    shuffledWords.length > 1
  ) {
    [shuffledWords[0], shuffledWords[1]] = [shuffledWords[1], shuffledWords[0]];
  }

  area.replaceChildren();

  const title = document.createElement("h3");
  title.textContent = "Собери предложение со словом: " + selectedWord.en;

  const slot = document.createElement("div");
  slot.className = "sentence-slot";
  slot.setAttribute("aria-label", "Собранное предложение");

  const bank = document.createElement("div");
  bank.className = "word-bank";
  bank.setAttribute("aria-label", "Слова для предложения");

  shuffledWords.forEach(word => {
    const chip = document.createElement("button");
    chip.className = "word-chip";
    chip.type = "button";
    chip.textContent = word;

    chip.addEventListener("click", () => {
      if (slot.classList.contains("correct")) return;

      if (chip.parentElement === bank) {
        slot.appendChild(chip);
      } else {
        bank.appendChild(chip);
      }

      const chosenWords = [...slot.children].map(item => item.textContent);
      const isCorrect =
        chosenWords.length === sentenceWords.length &&
        chosenWords.every((item, index) => item === sentenceWords[index]);

      if (!isCorrect) return;

      slot.classList.add("correct");

      const feedback = document.createElement("p");
      feedback.className = "builder-feedback";
      feedback.textContent = "Отлично! Предложение собрано правильно.";

      const actions = document.createElement("div");
      actions.className = "trainer-modes";

      const speakButton = document.createElement("button");
      speakButton.className = "btn btn-speak";
      speakButton.type = "button";
      speakButton.textContent = "🔊 Озвучить фразу";
      speakButton.addEventListener("click", () => speakText(selectedWord.ex));

      const nextButton = document.createElement("button");
      nextButton.className = "btn btn-primary";
      nextButton.type = "button";
      nextButton.textContent = "Дальше";
      nextButton.addEventListener("click", startBuilder);

      actions.append(speakButton, nextButton);
      area.append(feedback, actions);
    });

    bank.appendChild(chip);
  });

  area.append(title, slot, bank);
}