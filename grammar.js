// grammar.js

const grammarTopics = [
  {
    title: "Present Simple vs Present Continuous",
    rule: "Present Simple — привычки, факты и то, что происходит регулярно. Present Continuous — действие происходит прямо сейчас или временно.",
    examples: [
      {
        en: "I work from home every day.",
        ru: "Я каждый день работаю из дома."
      },
      {
        en: "She usually drinks tea in the morning.",
        ru: "Она обычно пьёт чай по утрам."
      },
      {
        en: "I am working on my English right now.",
        ru: "Я сейчас занимаюсь английским."
      },
      {
        en: "They are staying with friends this week.",
        ru: "На этой неделе они живут у друзей."
      }
    ],
    questions: [
      {
        question: "Выбери правильный вариант: «Она обычно ездит на работу на автобусе».",
        options: [
          "She usually takes the bus to work.",
          "She is usually taking the bus to work.",
          "She usually take the bus to work."
        ],
        answer: 0
      },
      {
        question: "Выбери правильный вариант: «Посмотри! Дети играют в саду».",
        options: [
          "Look! The children play in the garden.",
          "Look! The children are playing in the garden.",
          "Look! The children plays in the garden."
        ],
        answer: 1
      },
      {
        question: "Какое время подходит для временной ситуации «Я сейчас живу у сестры»?",
        options: [
          "I live with my sister now.",
          "I am living with my sister now.",
          "I lives with my sister now."
        ],
        answer: 1
      }
    ]
  },
  {
    title: "Past Simple vs Present Perfect",
    rule: "Past Simple используем, когда говорим о завершённом действии в конкретный момент прошлого. Present Perfect — когда важен опыт или результат к настоящему, а точное время не указано.",
    examples: [
      {
        en: "We visited Rome last summer.",
        ru: "Мы посетили Рим прошлым летом."
      },
      {
        en: "She called me yesterday.",
        ru: "Она позвонила мне вчера."
      },
      {
        en: "I have visited Rome twice.",
        ru: "Я дважды бывал в Риме."
      },
      {
        en: "He has lost his keys.",
        ru: "Он потерял ключи (и сейчас их нет)."
      }
    ],
    questions: [
      {
        question: "Выбери правильный вариант: «Я видел её вчера».",
        options: [
          "I have seen her yesterday.",
          "I saw her yesterday.",
          "I see her yesterday."
        ],
        answer: 1
      },
      {
        question: "Выбери правильный вариант: «Ты когда-нибудь пробовал суши?»",
        options: [
          "Did you ever try sushi?",
          "Have you ever tried sushi?",
          "Do you ever tried sushi?"
        ],
        answer: 1
      },
      {
        question: "Выбери правильный вариант: «Она уже закончила работу».",
        options: [
          "She has already finished work.",
          "She already finished work yesterday.",
          "She have already finish work."
        ],
        answer: 0
      }
    ]
  },
  {
    title: "Conditionals: 0, 1 и 2 типы",
    rule: "Zero Conditional — закономерности и факты: If + Present Simple, Present Simple. First Conditional — реальное будущее: If + Present Simple, will + глагол. Second Conditional — воображаемая ситуация: If + Past Simple, would + глагол.",
    examples: [
      {
        en: "If you heat ice, it melts.",
        ru: "Если нагреть лёд, он тает."
      },
      {
        en: "If I have time, I will call you.",
        ru: "Если у меня будет время, я тебе позвоню."
      },
      {
        en: "If it rains tomorrow, we will stay at home.",
        ru: "Если завтра пойдёт дождь, мы останемся дома."
      },
      {
        en: "If I had more time, I would learn Spanish.",
        ru: "Если бы у меня было больше времени, я бы учил испанский."
      }
    ],
    questions: [
      {
        question: "Закончи фразу о факте: «If you mix blue and yellow, ...»",
        options: [
          "it makes green.",
          "it will make green.",
          "it would make green."
        ],
        answer: 0
      },
      {
        question: "Закончи реальное условие о будущем: «If she studies, ...»",
        options: [
          "she passed the exam.",
          "she will pass the exam.",
          "she would pass the exam."
        ],
        answer: 1
      },
      {
        question: "Закончи воображаемую ситуацию: «If I lived by the sea, ...»",
        options: [
          "I swim every day.",
          "I will swim every day.",
          "I would swim every day."
        ],
        answer: 2
      }
    ]
  },
  {
    title: "Linking Words — слова-связки",
    rule: "Слова-связки помогают соединять мысли. Nevertheless — «тем не менее» (контраст); Moreover — «более того» (добавление); Therefore — «поэтому» (результат); For instance — «например»; Overall — «в целом».",
    examples: [
      {
        en: "It was raining. Nevertheless, we went for a walk.",
        ru: "Шёл дождь. Тем не менее мы пошли гулять."
      },
      {
        en: "The course is useful. Moreover, it is free.",
        ru: "Курс полезный. Более того, он бесплатный."
      },
      {
        en: "The train was delayed; therefore, we arrived late.",
        ru: "Поезд задержался, поэтому мы приехали поздно."
      },
      {
        en: "I enjoy outdoor activities, for instance, hiking.",
        ru: "Мне нравятся занятия на свежем воздухе, например походы."
      }
    ],
    questions: [
      {
        question: "Какое слово-связку выбрать? «Было холодно. ___ мы продолжили прогулку».",
        options: [
          "Nevertheless",
          "Therefore",
          "For instance"
        ],
        answer: 0
      },
      {
        question: "Какое слово показывает результат? «Автобус не приехал, ___ мы взяли такси».",
        options: [
          "Moreover",
          "Therefore",
          "Overall"
        ],
        answer: 1
      },
      {
        question: "Как сказать «например» в предложении: «Мне нравятся фрукты, ___ яблоки и груши»?",
        options: [
          "For instance",
          "Nevertheless",
          "Overall"
        ],
        answer: 0
      }
    ]
  },
  {
  title: "Present Simple vs Present Continuous",
  rule: "Present Simple — то, что происходит вообще, регулярно, всегда: 'I drink coffee every morning'. Present Continuous — то, что происходит прямо сейчас или в этот период: 'I am drinking coffee now'. Формулы: Present Simple → I/you/we/they + глагол; he/she/it + глагол+s. Present Continuous → am/is/are + глагол+ing. Слова-подсказки: always, usually, every day — Simple; now, at the moment, right now — Continuous.",
  examples: [
    { en: "She works in a bank.", ru: "Она работает в банке (вообще, это её работа)." },
    { en: "She is working now.", ru: "Она сейчас работает (прямо в этот момент)." },
    { en: "It often rains here in autumn.", ru: "Здесь часто идёт дождь осенью (регулярно)." },
    { en: "Look! It is raining.", ru: "Смотри! Идёт дождь (прямо сейчас)." }
  ],
  questions: [
    {
      question: "I ___ to music every evening.",
      options: ["listen", "am listening", "listens"],
      answer: 0
    },
    {
      question: "Be quiet! The baby ___ sleeping.",
      options: ["is", "are", "does"],
      answer: 0
    },
    {
      question: "He ___ football on Sundays. Выберите правильную форму.",
      options: ["play", "plays", "is playing"],
      answer: 1
    },
    {
      question: "«Смотри, идёт снег» — как правильно?",
      options: ["Look! It snows.", "Look! It is snowing.", "Look! It does snow."],
      answer: 1
    }
  ]
},

{
  title: "Past Simple",
  rule: "Past Simple — действие в прошлом, которое уже закончилось: 'I watched a film yesterday'. Формула: подлежащее + глагол в 2-й форме (V2) для всех лиц. Правильные глаголы получают -ed: work → worked. Неправильные меняются целиком: go → went, see → saw. Вопросы и отрицания — через did: 'Did you see it?', 'I didn't see it', причём основной глагол возвращается в первую форму. Слова-подсказки: yesterday, last week, in 2010, two days ago.",
  examples: [
    { en: "We visited our grandma last weekend.", ru: "Мы навестили бабушку на прошлых выходных." },
    { en: "I didn't sleep well yesterday.", ru: "Я плохо спал вчера (отрицание через didn't + первый глагол)." },
    { en: "Did you call him?", ru: "Ты ему позвонил?" },
    { en: "She went to London in 2019.", ru: "Она ездила в Лондон в 2019 году (go → went)." }
  ],
  questions: [
    {
      question: "I ___ my keys yesterday.",
      options: ["lose", "lost", "losed"],
      answer: 1
    },
    {
      question: "___ you ___ the film last night?",
      options: ["Did… watch", "Did… watched", "Do… watch"],
      answer: 0
    },
    {
      question: "She ___ answer my message.",
      options: ["didn't", "doesn't", "wasn't"],
      answer: 0
    },
    {
      question: "They ___ to the beach two days ago.",
      options: ["goed", "went", "go"],
      answer: 1
    }
  ]
},

{
  title: "Articles: a / an / the / нулевой",
  rule: "A/An — ставим перед исчисляемым предметом в единственном числе, когда слушатель слышит о нём впервые: 'I saw a dog'. An — если слово начинается на гласный звук: an apple, an hour. The — когда предмет уже известен или единственный в своём роде: 'The dog was friendly', 'the sun'. Нулевой артикль — перед именами, городами, странами, едой (завтрак/обед) и словами во множественном числе «вообще»: 'I like cats'.",
  examples: [
    { en: "I bought a book.", ru: "Я купил книгу (какую-то, одну из многих)." },
    { en: "The book was great.", ru: "Книга была отличная (та самая, о которой речь)." },
    { en: "She is an engineer.", ru: "Она инженер (профессия с an)." },
    { en: "Paris is beautiful.", ru: "Париж красив (города — без артикля)." }
  ],
  questions: [
    {
      question: "It is ___ orange.",
      options: ["a", "an", "the"],
      answer: 1
    },
    {
      question: "I met a man yesterday. ___ man was very tall.",
      options: ["A", "An", "The"],
      answer: 2
    },
    {
      question: "___ Everest is the highest mountain.",
      options: ["The", "A", "— (ничего)"],
      answer: 2
    },
    {
      question: "My sister plays ___ piano beautifully.",
      options: ["a", "the", "— (ничего)"],
      answer: 1
    }
  ]
}

];

function initGrammar() {
  const topicsContainer = document.getElementById("grammar-topics");
  if (!topicsContainer) return;

  topicsContainer.replaceChildren();

  grammarTopics.forEach((topic, index) => {
    const button = document.createElement("button");
    button.className = "btn btn-speak";
    button.type = "button";
    button.textContent = topic.title;
    button.addEventListener("click", () => {
      topicsContainer.querySelectorAll("button").forEach(item => {
        item.classList.remove("active");
      });
      button.classList.add("active");
      renderGrammarTopic(index);
    });

    topicsContainer.appendChild(button);
  });

  const firstButton = topicsContainer.querySelector("button");
  if (firstButton) firstButton.click();
}

function renderGrammarTopic(topicIndex) {
  const content = document.getElementById("grammar-content");
  const topic = grammarTopics[topicIndex];
  if (!content || !topic) return;

  content.replaceChildren();

  const heading = document.createElement("h3");
  heading.textContent = topic.title;

  const ruleTitle = document.createElement("h4");
  ruleTitle.textContent = "Коротко о правиле";
  ruleTitle.style.margin = "16px 0 8px";

  const rule = document.createElement("p");
  rule.textContent = topic.rule;
  rule.style.color = "var(--muted)";
  rule.style.lineHeight = "1.6";

  const examplesTitle = document.createElement("h4");
  examplesTitle.textContent = "Примеры";
  examplesTitle.style.margin = "20px 0 10px";

  const examplesList = document.createElement("div");
  examplesList.style.display = "grid";
  examplesList.style.gap = "12px";

  topic.examples.forEach(example => {
    const item = document.createElement("div");
    item.style.padding = "12px";
    item.style.border = "1px solid var(--border)";
    item.style.borderRadius = "12px";

    const english = document.createElement("p");
    english.textContent = example.en;
    english.style.fontWeight = "600";

    const translation = document.createElement("p");
    translation.textContent = example.ru;
    translation.style.color = "var(--muted)";
    translation.style.marginTop = "4px";

    const speakButton = document.createElement("button");
    speakButton.className = "btn btn-speak";
    speakButton.type = "button";
    speakButton.textContent = "🔊 Озвучить";
    speakButton.style.marginTop = "10px";
    speakButton.addEventListener("click", () => {
      if (typeof speakText === "function") speakText(example.en);
    });

    item.append(english, translation, speakButton);
    examplesList.appendChild(item);
  });

  const testTitle = document.createElement("h4");
  testTitle.textContent = "Мини-тест";
  testTitle.style.margin = "24px 0 12px";

  const testList = document.createElement("div");
  testList.style.display = "grid";
  testList.style.gap = "18px";

  topic.questions.forEach((question, questionIndex) => {
    const questionBlock = document.createElement("div");

    const questionText = document.createElement("p");
    questionText.textContent = `${questionIndex + 1}. ${question.question}`;
    questionText.style.marginBottom = "8px";

    const options = document.createElement("div");
    options.className = "quiz-options";

    question.options.forEach((optionText, optionIndex) => {
      const optionButton = document.createElement("button");
      optionButton.className = "quiz-option";
      optionButton.type = "button";
      optionButton.textContent = optionText;

      optionButton.addEventListener("click", () => {
        if (options.dataset.answered === "true") return;
        options.dataset.answered = "true";

        options.querySelectorAll(".quiz-option").forEach(button => {
          button.disabled = true;
        });

        if (optionIndex === question.answer) {
          AppSounds.playSuccess();
          optionButton.classList.add("correct");
        } else {
          AppSounds.playError();
          optionButton.classList.add("wrong");
          options.children[question.answer].classList.add("correct");
        }
      });

      options.appendChild(optionButton);
    });

    questionBlock.append(questionText, options);
    testList.appendChild(questionBlock);
  });

  content.append(heading, ruleTitle, rule, examplesTitle, examplesList, testTitle, testList);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGrammar);
} else {
  initGrammar();
}