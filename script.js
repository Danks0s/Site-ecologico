document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupHeader();
  setupScrollReveal();
  setupCounters();
  setupCuriosityCards();
  setupSustainableTips();
  setupTechnologies();
  setupBackgroundMusic();
  setupQuiz();
  setupFooter();
});


/* ---------------------------------------------------------
   MODO CLARO E NOTURNO
   --------------------------------------------------------- */
function setupThemeToggle() {
  const toggleButton = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const storageKey = "ecofuturo-theme";

  if (!toggleButton || !themeIcon || !themeText) return;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";

    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    toggleButton.classList.toggle("is-dark", isDark);
    toggleButton.setAttribute("aria-pressed", String(isDark));
    toggleButton.setAttribute(
      "aria-label",
      isDark ? "Ativar modo claro" : "Ativar modo noturno"
    );

    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeText.textContent = isDark ? "Modo claro" : "Modo noturno";

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#071712" : "#0b6b4f");
    }
  };

  let currentTheme =
    document.documentElement.dataset.theme === "dark" ? "dark" : "light";

  applyTheme(currentTheme);

  toggleButton.addEventListener("click", () => {
    currentTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    applyTheme(currentTheme);

    try {
      localStorage.setItem(storageKey, currentTheme);
    } catch (error) {
      console.warn("Não foi possível salvar o tema escolhido.", error);
    }
  });
}

/* ---------------------------------------------------------
   MENU, NAVEGAÇÃO E BOTÃO VOLTAR AO TOPO
   --------------------------------------------------------- */
function setupHeader() {
  const header = document.querySelector(".header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");
  const backToTop = document.querySelector(".back-to-top");
  const sections = document.querySelectorAll("main section[id]");

  const closeMenu = () => {
    menuToggle.classList.remove("active");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  };

  menuToggle.addEventListener("click", () => {
    const willOpen = !nav.classList.contains("open");

    menuToggle.classList.toggle("active", willOpen);
    nav.classList.toggle("open", willOpen);
    document.body.classList.toggle("menu-open", willOpen);
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const updateOnScroll = () => {
    const scrollY = window.scrollY;

    header.classList.toggle("scrolled", scrollY > 24);
    backToTop.classList.toggle("visible", scrollY > 650);

    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${currentSectionId}`);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   ELEMENTOS QUE APARECEM DURANTE A ROLAGEM
   --------------------------------------------------------- */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

/* ---------------------------------------------------------
   ANIMAÇÃO DOS NÚMEROS / ESTATÍSTICAS
   --------------------------------------------------------- */
function setupCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  const animateCounter = (element) => {
    const target = Number(element.dataset.counter);
    const decimalPlaces = String(target).includes(".")
      ? String(target).split(".")[1].length
      : 0;
    const duration = 1300;
    const startTime = performance.now();

    const update = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = target * easedProgress;

      element.textContent = currentValue.toLocaleString("pt-BR", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces
      });

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        animateCounter(entry.target);
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------------------------------------------------------
   CARDS DE CURIOSIDADES
   --------------------------------------------------------- */
function setupCuriosityCards() {
  const cards = document.querySelectorAll(".flip-card");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.classList.toggle("flipped");
      }
    });
  });
}

/* ---------------------------------------------------------
   DICAS SUSTENTÁVEIS E BARRA DE PROGRESSO
   --------------------------------------------------------- */
function setupSustainableTips() {
  const tipCards = [...document.querySelectorAll(".tip-card")];
  const progressText = document.getElementById("tips-progress-text");
  const progressBar = document.getElementById("tips-progress-bar");

  const updateProgress = () => {
    const completed = tipCards.filter((card) =>
      card.classList.contains("completed")
    ).length;
    const percentage = (completed / tipCards.length) * 100;

    progressText.textContent = `${completed} de ${tipCards.length} atitudes`;
    progressBar.style.width = `${percentage}%`;
  };

  tipCards.forEach((card) => {
    const button = card.querySelector(".tip-toggle");

    button.addEventListener("click", () => {
      const isCompleted = card.classList.toggle("completed");

      button.setAttribute("aria-pressed", String(isCompleted));
      button.textContent = isCompleted
        ? "Atitude praticada"
        : "Marcar como praticada";

      updateProgress();
    });
  });

  updateProgress();
}

/* ---------------------------------------------------------
   FILTROS E DETALHES DAS TECNOLOGIAS
   --------------------------------------------------------- */
function setupTechnologies() {
  const filterButtons = document.querySelectorAll(".tech-filter");
  const techCards = document.querySelectorAll(".tech-card");
  const detailButtons = document.querySelectorAll(".tech-more");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      techCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.classList.toggle("hidden-card", !shouldShow);
      });
    });
  });

  detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".tech-card");
      const isOpen = card.classList.toggle("open");

      button.firstChild.textContent = isOpen ? "Fechar detalhes " : "Como funciona ";
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

/* ---------------------------------------------------------
   QUIZ
   --------------------------------------------------------- */
function setupQuiz() {
  const questions = [
    {
      question: "O aumento do efeito estufa está relacionado principalmente a qual situação?",
      answers: [
        "Diminuição da quantidade de vapor de água nos oceanos",
        "Aumento da concentração de gases como dióxido de carbono e metano",
        "Redução da luz solar que chega à superfície terrestre",
        "Desaparecimento completo da camada de ozônio"
      ],
      correct: 1,
      explanation: "O efeito estufa é natural, mas sua intensificação ocorre com o aumento de gases que retêm calor na atmosfera, como CO₂ e metano."
    },
    {
      question: "A chuva ácida ocorre principalmente quando certos gases reagem com a água da atmosfera. Quais gases estão mais relacionados a esse fenômeno?",
      answers: [
        "Oxigênio e hidrogênio",
        "Nitrogênio e vapor de água",
        "Dióxido de enxofre e óxidos de nitrogênio",
        "Hélio e gás neon"
      ],
      correct: 2,
      explanation: "Dióxido de enxofre e óxidos de nitrogênio podem formar ácidos na atmosfera, alterando o pH da chuva."
    },
    {
      question: "O excesso de fertilizantes levado pela chuva para lagos pode causar eutrofização. Qual é uma consequência comum?",
      answers: [
        "Aumento excessivo de algas e redução do oxigênio dissolvido",
        "Transformação imediata da água doce em água salgada",
        "Eliminação de todos os microrganismos aquáticos",
        "Aumento permanente da transparência da água"
      ],
      correct: 0,
      explanation: "O excesso de nutrientes favorece algas. A decomposição dessa matéria consome oxigênio e pode causar a morte de organismos aquáticos."
    },
    {
      question: "O que significa bioacumulação?",
      answers: [
        "Aumento da quantidade de água dentro de um ecossistema",
        "Acúmulo gradual de substâncias em um organismo ao longo do tempo",
        "Produção de biomassa apenas por plantas",
        "Desaparecimento natural de substâncias tóxicas"
      ],
      correct: 1,
      explanation: "Na bioacumulação, certas substâncias, como metais pesados, permanecem no organismo e aumentam com exposições sucessivas."
    },
    {
      question: "Uma bacia hidrográfica corresponde:",
      answers: [
        "Somente à nascente de um rio",
        "A uma área drenada por um rio principal e seus afluentes",
        "A qualquer reservatório artificial de água",
        "Apenas à região ocupada pela água subterrânea"
      ],
      correct: 1,
      explanation: "A bacia hidrográfica reúne o território em que a água escoa para um rio principal e sua rede de afluentes."
    },
    {
      question: "Na hierarquia da gestão de resíduos, qual ação deve ser priorizada?",
      answers: [
        "Gerar menos resíduos e evitar o desperdício",
        "Enviar todos os resíduos diretamente ao aterro",
        "Queimar materiais recicláveis",
        "Misturar resíduos perigosos com resíduos comuns"
      ],
      correct: 0,
      explanation: "A melhor estratégia é prevenir e reduzir a geração. Depois vêm reutilização, reciclagem, tratamento e disposição final."
    },
    {
      question: "Qual alternativa representa melhor a economia circular?",
      answers: [
        "Extrair, produzir, usar e descartar rapidamente",
        "Manter produtos e materiais em uso por mais tempo, reparando e reciclando",
        "Substituir todos os produtos por itens descartáveis",
        "Aumentar a retirada de matérias-primas sem reaproveitamento"
      ],
      correct: 1,
      explanation: "A economia circular procura reduzir desperdícios e manter o valor de produtos e materiais por meio de reuso, reparo e reciclagem."
    },
    {
      question: "A logística reversa é um sistema que busca:",
      answers: [
        "Levar produtos usados de volta à cadeia de coleta e reaproveitamento",
        "Aumentar o transporte de produtos descartáveis",
        "Enviar resíduos domésticos para rios",
        "Impedir que fabricantes participem do descarte"
      ],
      correct: 0,
      explanation: "Na logística reversa, produtos e embalagens retornam para coleta, reciclagem, tratamento ou destinação ambientalmente adequada."
    },
    {
      question: "Microplásticos são geralmente definidos como partículas plásticas:",
      answers: [
        "Maiores que um automóvel",
        "Com menos de 5 milímetros",
        "Encontradas apenas em desertos",
        "Produzidas exclusivamente por vulcões"
      ],
      correct: 1,
      explanation: "Microplásticos são partículas pequenas, geralmente inferiores a 5 mm, provenientes da fragmentação ou produção direta."
    },
    {
      question: "Qual é uma função importante da camada de ozônio?",
      answers: [
        "Bloquear parte da radiação ultravioleta prejudicial",
        "Produzir toda a água doce do planeta",
        "Impedir completamente o efeito estufa",
        "Aumentar a quantidade de resíduos no solo"
      ],
      correct: 0,
      explanation: "A camada de ozônio absorve grande parte da radiação ultravioleta, ajudando a proteger os seres vivos."
    },
    {
      question: "Por que fontes como energia solar e eólica exigem planejamento de armazenamento e distribuição?",
      answers: [
        "Porque dependem de condições naturais que variam ao longo do tempo",
        "Porque nunca produzem eletricidade",
        "Porque utilizam somente combustíveis fósseis",
        "Porque funcionam apenas debaixo da água"
      ],
      correct: 0,
      explanation: "Sol e vento são variáveis. Armazenamento, integração da rede e combinação de fontes ajudam a manter o fornecimento estável."
    },
    {
      question: "Eficiência energética significa:",
      answers: [
        "Consumir mais energia para realizar a mesma tarefa",
        "Realizar um serviço semelhante usando menos energia",
        "Desligar todas as fontes renováveis",
        "Produzir energia sem considerar perdas"
      ],
      correct: 1,
      explanation: "Um equipamento eficiente oferece resultado semelhante com menor consumo, reduzindo custos e impactos ambientais."
    },
    {
      question: "Qual combinação favorece a formação de ilhas de calor nas cidades?",
      answers: [
        "Muitas árvores e solos permeáveis",
        "Grande quantidade de concreto, asfalto e pouca vegetação",
        "Telhados verdes e parques urbanos",
        "Rios limpos e áreas de preservação"
      ],
      correct: 1,
      explanation: "Concreto e asfalto absorvem calor, enquanto a falta de vegetação reduz sombra e evapotranspiração."
    },
    {
      question: "A mata ciliar ajuda a proteger rios porque:",
      answers: [
        "Aumenta o descarte de resíduos nas margens",
        "Reduz a erosão e a entrada de sedimentos na água",
        "Impede qualquer organismo de viver próximo ao rio",
        "Substitui a necessidade de tratamento de esgoto"
      ],
      correct: 1,
      explanation: "A vegetação das margens estabiliza o solo, filtra parte dos materiais carregados pela chuva e protege habitats."
    },
    {
      question: "Um sumidouro de carbono é um ambiente ou sistema que:",
      answers: [
        "Libera obrigatoriamente mais carbono do que absorve",
        "Absorve e armazena carbono por determinado período",
        "Transforma carbono em plástico de forma natural",
        "Elimina todo o oxigênio da atmosfera"
      ],
      correct: 1,
      explanation: "Florestas, solos e oceanos podem funcionar como sumidouros ao absorver e armazenar carbono."
    },
    {
      question: "No tratamento da água, a coagulação e a floculação têm a função de:",
      answers: [
        "Agrupar pequenas partículas para facilitar sua retirada",
        "Adicionar resíduos sólidos à água",
        "Aumentar a presença de microrganismos",
        "Transformar água doce em água salgada"
      ],
      correct: 0,
      explanation: "Essas etapas favorecem a união de partículas pequenas em flocos maiores, que podem ser removidos com mais facilidade."
    },
    {
      question: "A pegada ecológica procura estimar:",
      answers: [
        "Somente a quantidade de calçados produzidos",
        "A demanda humana por recursos naturais e áreas capazes de sustentar o consumo",
        "A idade das espécies de um ecossistema",
        "A profundidade de todos os oceanos"
      ],
      correct: 1,
      explanation: "A pegada ecológica relaciona padrões de consumo à área biologicamente produtiva necessária para fornecer recursos e absorver impactos."
    },
    {
      question: "Por que a biodiversidade pode aumentar a resistência de um ecossistema a mudanças?",
      answers: [
        "Porque todas as espécies realizam exatamente a mesma função",
        "Porque diferentes espécies e relações ampliam as possibilidades de resposta do sistema",
        "Porque elimina completamente eventos extremos",
        "Porque impede qualquer alteração ambiental"
      ],
      correct: 1,
      explanation: "Maior diversidade de espécies e funções pode oferecer mais alternativas para o ecossistema responder a perturbações."
    },
    {
      question: "Uma residência utiliza 600 litros de água por dia. Após mudanças de hábitos, o consumo diminui 15%. Quantos litros são economizados por dia?",
      answers: [
        "60 litros",
        "75 litros",
        "90 litros",
        "120 litros"
      ],
      correct: 2,
      explanation: "15% de 600 é 0,15 × 600 = 90 litros economizados por dia."
    },
    {
      question: "Uma escola produz 200 kg de resíduos em uma semana, e 30% são recicláveis. Qual é a massa de recicláveis?",
      answers: [
        "30 kg",
        "50 kg",
        "60 kg",
        "80 kg"
      ],
      correct: 2,
      explanation: "30% de 200 kg corresponde a 0,30 × 200 = 60 kg de materiais recicláveis."
    }
  ];

  const startScreen = document.getElementById("quiz-start");
  const questionScreen = document.getElementById("quiz-question");
  const resultScreen = document.getElementById("quiz-result");
  const startButton = document.getElementById("start-quiz");
  const nextButton = document.getElementById("next-question");
  const restartButton = document.getElementById("restart-quiz");
  const playerNameInput = document.getElementById("player-name");
  const nameError = document.getElementById("name-error");
  const startLeaderboard = document.getElementById("start-leaderboard");
  const resultLeaderboard = document.getElementById("result-leaderboard");
  const rankingSaveMessage = document.getElementById("ranking-save-message");

  const questionCounter = document.getElementById("question-counter");
  const liveScore = document.getElementById("live-score");
  const quizProgressBar = document.getElementById("quiz-progress-bar");
  const questionText = document.getElementById("question-text");
  const answerList = document.getElementById("answer-list");
  const feedbackBox = document.getElementById("feedback-box");

  const resultIcon = document.getElementById("result-icon");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");
  const finalScore = document.getElementById("final-score");
  const correctCount = document.getElementById("correct-count");
  const wrongCount = document.getElementById("wrong-count");
  const resultPercent = document.getElementById("result-percent");

  const rankingStorageKey = "ecofuturo-ranking-v1";
  const pointsPerQuestion = 100 / questions.length;

  const starterRanking = [
    { name: "Lia", score: 80, date: "Ranking inicial" },
    { name: "Caio", score: 70, date: "Ranking inicial" },
    { name: "Bia", score: 60, date: "Ranking inicial" }
  ];

  let currentQuestion = 0;
  let score = 0;
  let correctAnswers = 0;
  let playerName = "";
  let answered = false;

  const getRanking = () => {
    try {
      const savedRanking = localStorage.getItem(rankingStorageKey);

      if (!savedRanking) {
        localStorage.setItem(rankingStorageKey, JSON.stringify(starterRanking));
        return [...starterRanking];
      }

      const parsedRanking = JSON.parse(savedRanking);
      return Array.isArray(parsedRanking) ? parsedRanking : [...starterRanking];
    } catch (error) {
      console.warn("Não foi possível acessar o ranking salvo:", error);
      return [...starterRanking];
    }
  };

  const saveRanking = (ranking) => {
    try {
      localStorage.setItem(rankingStorageKey, JSON.stringify(ranking));
    } catch (error) {
      console.warn("Não foi possível salvar o ranking:", error);
    }
  };

  const formatRankingDate = () =>
    new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });

  const renderRanking = (listElement, highlightedName = "") => {
    if (!listElement) return;

    const ranking = getRanking()
      .sort((first, second) => second.score - first.score)
      .slice(0, 5);

    listElement.innerHTML = "";

    if (!ranking.length) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "leaderboard-empty";
      emptyItem.textContent = "Ainda não há jogadores no ranking.";
      listElement.appendChild(emptyItem);
      return;
    }

    ranking.forEach((entry, index) => {
      const item = document.createElement("li");
      const isCurrentPlayer =
        highlightedName &&
        entry.name.localeCompare(highlightedName, "pt-BR", { sensitivity: "base" }) === 0;

      item.className = `leaderboard-item${isCurrentPlayer ? " current-player" : ""}`;

      const position = document.createElement("span");
      position.className = "ranking-position";
      position.textContent = index + 1;

      const player = document.createElement("span");
      player.className = "ranking-player";

      const playerNameElement = document.createElement("strong");
      playerNameElement.textContent = entry.name;

      const dateElement = document.createElement("small");
      dateElement.textContent = entry.date || "Pontuação salva";

      player.append(playerNameElement, dateElement);

      const points = document.createElement("strong");
      points.className = "ranking-score";
      points.textContent = `${entry.score} pts`;

      item.append(position, player, points);
      listElement.appendChild(item);
    });
  };

  const registerRankingScore = (name, newScore) => {
    const ranking = getRanking();
    const normalizedName = name.trim().toLocaleLowerCase("pt-BR");
    const existingPlayer = ranking.find(
      (entry) => entry.name.trim().toLocaleLowerCase("pt-BR") === normalizedName
    );

    let saveMessage = "Sua pontuação foi salva no ranking.";

    if (existingPlayer) {
      if (newScore > existingPlayer.score) {
        existingPlayer.score = newScore;
        existingPlayer.date = formatRankingDate();
        existingPlayer.name = name;
        saveMessage = "Novo recorde pessoal salvo no ranking!";
      } else {
        saveMessage = `Sua melhor pontuação continua sendo ${existingPlayer.score} pontos.`;
      }
    } else {
      ranking.push({ name, score: newScore, date: formatRankingDate() });
    }

    const updatedRanking = ranking
      .sort((first, second) => second.score - first.score)
      .slice(0, 5);

    saveRanking(updatedRanking);

    const playerIsInTopFive = updatedRanking.some(
      (entry) =>
        entry.name.trim().toLocaleLowerCase("pt-BR") === normalizedName
    );

    if (!playerIsInTopFive) {
      saveMessage = "Pontuação registrada, mas ainda não entrou entre os 5 melhores.";
    }

    return saveMessage;
  };

  const showScreen = (screenToShow) => {
    [startScreen, questionScreen, resultScreen].forEach((screen) => {
      screen.classList.toggle("active", screen === screenToShow);
    });
  };

  const startQuiz = () => {
    playerName = playerNameInput.value.trim().replace(/\s+/g, " ");

    if (playerName.length < 2) {
      nameError.textContent = "Digite um nome com pelo menos 2 caracteres.";
      playerNameInput.classList.add("input-error");
      playerNameInput.focus();
      return;
    }

    nameError.textContent = "";
    playerNameInput.classList.remove("input-error");
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    answered = false;

    liveScore.textContent = "0 pontos";
    showScreen(questionScreen);
    renderQuestion();
  };

  const renderQuestion = () => {
    answered = false;
    feedbackBox.className = "feedback-box";
    feedbackBox.textContent = "";
    nextButton.classList.add("hidden");

    const item = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
    quizProgressBar.style.width = `${progress}%`;
    questionText.textContent = item.question;
    answerList.innerHTML = "";

    item.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      const letter = String.fromCharCode(65 + index);

      button.type = "button";
      button.className = "answer-button";
      button.innerHTML = `
        <span class="answer-letter">${letter}</span>
        <span>${answer}</span>
      `;

      button.addEventListener("click", () => selectAnswer(index, button));
      answerList.appendChild(button);
    });
  };

  const selectAnswer = (selectedIndex, selectedButton) => {
    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];
    const allAnswerButtons = [...answerList.querySelectorAll(".answer-button")];
    const isCorrect = selectedIndex === item.correct;

    allAnswerButtons.forEach((button, index) => {
      button.disabled = true;

      if (index === item.correct) {
        button.classList.add("correct");
      }
    });

    if (isCorrect) {
      score += pointsPerQuestion;
      correctAnswers += 1;
      feedbackBox.className = "feedback-box show success";
      feedbackBox.innerHTML = `<strong>Resposta correta!</strong> ${item.explanation}`;
    } else {
      selectedButton.classList.add("wrong");
      feedbackBox.className = "feedback-box show error";
      feedbackBox.innerHTML = `<strong>Não foi dessa vez.</strong> ${item.explanation}`;
    }

    liveScore.textContent = `${score} ${score === 1 ? "ponto" : "pontos"}`;
    nextButton.classList.remove("hidden");
    nextButton.innerHTML =
      currentQuestion === questions.length - 1
        ? "Ver resultado <span>→</span>"
        : "Próxima pergunta <span>→</span>";
  };

  const goToNextQuestion = () => {
    if (!answered) return;

    currentQuestion += 1;

    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  };

  const showResult = () => {
    const percentage = (correctAnswers / questions.length) * 100;
    const name = playerName ? `, ${escapeHtml(playerName)}` : "";

    let icon = "🌱";
    let title = `Continue evoluindo${name}!`;
    let message = "Cada novo conhecimento pode se transformar em uma atitude positiva.";

    if (percentage >= 80) {
      icon = "🏆";
      title = `Excelente${name}!`;
      message = "Você mostrou ótimo conhecimento e está pronto para inspirar outras pessoas.";
    } else if (percentage >= 60) {
      icon = "🌿";
      title = `Muito bem${name}!`;
      message = "Você já conhece práticas importantes e pode avançar ainda mais.";
    } else if (percentage >= 40) {
      icon = "🌎";
      title = `Bom começo${name}!`;
      message = "Você está no caminho. Reveja as dicas e tente novamente para melhorar sua pontuação.";
    }

    resultIcon.textContent = icon;
    resultTitle.innerHTML = title;
    resultMessage.textContent = message;
    finalScore.textContent = score;
    correctCount.textContent = correctAnswers;
    wrongCount.textContent = questions.length - correctAnswers;
    resultPercent.textContent = `${percentage}%`;

    rankingSaveMessage.textContent = registerRankingScore(playerName, score);
    renderRanking(startLeaderboard);
    renderRanking(resultLeaderboard, playerName);
    showScreen(resultScreen);
  };

  const restartQuiz = () => {
    playerNameInput.value = "";
    playerName = "";
    nameError.textContent = "";
    playerNameInput.classList.remove("input-error");
    renderRanking(startLeaderboard);
    showScreen(startScreen);
    playerNameInput.focus();
  };

  startButton.addEventListener("click", startQuiz);
  nextButton.addEventListener("click", goToNextQuestion);
  restartButton.addEventListener("click", restartQuiz);

  playerNameInput.addEventListener("input", () => {
    if (playerNameInput.value.trim().length >= 2) {
      nameError.textContent = "";
      playerNameInput.classList.remove("input-error");
    }
  });

  playerNameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") startQuiz();
  });

  renderRanking(startLeaderboard);
}

/* Protege o nome digitado antes de inseri-lo no HTML. */
function escapeHtml(value) {
  const temporaryElement = document.createElement("div");
  temporaryElement.textContent = value;
  return temporaryElement.innerHTML;
}



/* ---------------------------------------------------------
   MÚSICA DE FUNDO
   --------------------------------------------------------- */
function setupBackgroundMusic() {
  const audio = document.getElementById("background-music");
  const toggleButton = document.getElementById("music-toggle");
  const statusText = document.getElementById("music-status");
  const volumeInput = document.getElementById("music-volume");

  if (!audio || !toggleButton || !statusText || !volumeInput) return;

  const musicPreferenceKey = "ecofuturo-musica-ativa";
  const volumePreferenceKey = "ecofuturo-musica-volume";

  const savedVolume = Number(localStorage.getItem(volumePreferenceKey));
  const initialVolume =
    Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1
      ? savedVolume
      : 0.22;

  audio.volume = initialVolume;
  volumeInput.value = String(initialVolume);

  const updateMusicInterface = () => {
    const isPlaying = !audio.paused;

    toggleButton.classList.toggle("is-playing", isPlaying);
    toggleButton.setAttribute("aria-pressed", String(isPlaying));
    toggleButton.setAttribute(
      "aria-label",
      isPlaying ? "Pausar música de fundo" : "Ativar música de fundo"
    );
    statusText.textContent = isPlaying ? "tocando" : "desligada";
  };

  const playMusic = async () => {
    try {
      await audio.play();
      localStorage.setItem(musicPreferenceKey, "ativa");
      updateMusicInterface();
    } catch (error) {
      statusText.textContent = "clique para tocar";
      localStorage.setItem(musicPreferenceKey, "inativa");
    }
  };

  toggleButton.addEventListener("click", async () => {
    if (audio.paused) {
      await playMusic();
    } else {
      audio.pause();
      localStorage.setItem(musicPreferenceKey, "inativa");
      updateMusicInterface();
    }
  });

  volumeInput.addEventListener("input", () => {
    const selectedVolume = Number(volumeInput.value);
    audio.volume = selectedVolume;
    localStorage.setItem(volumePreferenceKey, String(selectedVolume));

    if (selectedVolume === 0) {
      statusText.textContent = "sem volume";
    } else {
      updateMusicInterface();
    }
  });

  audio.addEventListener("play", updateMusicInterface);
  audio.addEventListener("pause", updateMusicInterface);
  audio.addEventListener("ended", updateMusicInterface);

  /*
    Os navegadores bloqueiam música automática com som.
    Caso o jogador já tenha deixado a música ativa, ela volta
    no primeiro clique/toque realizado na página.
  */
  if (localStorage.getItem(musicPreferenceKey) === "ativa") {
    const resumeAfterInteraction = () => {
      playMusic();
    };

    window.addEventListener("pointerdown", resumeAfterInteraction, { once: true });
    window.addEventListener("keydown", resumeAfterInteraction, { once: true });
    statusText.textContent = "pronta para tocar";
  }

  updateMusicInterface();
}

/* ---------------------------------------------------------
   RODAPÉ
   --------------------------------------------------------- */
function setupFooter() {
  const yearElement = document.getElementById("current-year");
  yearElement.textContent = new Date().getFullYear();
}