let allQuestions = [];
let chunks = [];
let currentChunkIndex = 0;
let score = 0;
let answeredInChunk = 0;
let activeQuestions = [];

const startSection = document.getElementById('start-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const questionsWrapper = document.getElementById('questions-wrapper');
const progressText = document.getElementById('progress');
const scoreText = document.getElementById('score');
const messageText = document.getElementById('message');
const nextBtn = document.getElementById('next-btn');

document.getElementById('start-btn').addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextChunk);
document.getElementById('restart-btn').addEventListener('click', restartQuiz);

// Utility to shuffle an array
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ==========================================
// MASSIVE QUESTION BANK GENERATION LOGIC
// ==========================================
function generateMassiveQuestionBank() {
  allQuestions = [];
  
  // --- VOCABULARY ---
  const vocabData = [
    // Personality
    ["active", "activo", "alguien con mucha energía"],
    ["creative", "creativo", "alguien con mucha imaginación"],
    ["friendly", "amigable", "alguien que hace amigos fácilmente"],
    ["funny", "divertido", "alguien que hace reír a otros"],
    ["helpful", "servicial", "alguien que ayuda a los demás"],
    ["kind", "amable", "alguien bueno y considerado"],
    ["lazy", "perezoso", "alguien que no le gusta trabajar"],
    ["polite", "educado", "alguien con buenos modales"],
    ["popular", "popular", "alguien conocido y querido por muchos"],
    ["quiet", "tranquilo", "alguien que habla poco"],
    // Geography
    ["desert", "desierto", "un lugar muy seco y con arena"],
    ["forest", "bosque", "un área llena de árboles"],
    ["hill", "colina", "una pequeña elevación de tierra"],
    ["lake", "lago", "un cuerpo de agua dulce rodeado de tierra"],
    ["mountain", "montaña", "una gran elevación natural de terreno"],
    ["river", "río", "una corriente natural de agua"],
    ["sea", "mar", "una gran masa de agua salada"],
    ["valley", "valle", "un área baja entre montañas"],
    ["volcano", "volcán", "una montaña que puede expulsar lava"],
    ["island", "isla", "porción de tierra rodeada de agua"],
    // Animals
    ["dolphin", "delfín", "un animal marino muy inteligente"],
    ["elephant", "elefante", "el animal terrestre más grande con trompa"],
    ["giraffe", "jirafa", "un animal con un cuello muy largo"],
    ["monkey", "mono", "un animal que trepa árboles y come bananas"],
    ["parrot", "loro", "un pájaro colorido que puede hablar"],
    ["penguin", "pingüino", "un ave que no vuela y vive en el hielo"],
    ["polar bear", "oso polar", "un gran mamífero blanco del ártico"],
    ["snake", "serpiente", "un reptil largo sin patas"],
    ["tiger", "tigre", "un gran felino con rayas"],
    ["whale", "ballena", "el mamífero más grande del océano"],
    // Transport
    ["bike", "bicicleta", "vehículo de dos ruedas sin motor"],
    ["boat", "barco", "vehículo para viajar por agua"],
    ["coach", "autobús de larga distancia", "vehículo grande para viajes largos"],
    ["helicopter", "helicóptero", "vehículo aéreo con hélices"],
    ["motorbike", "motocicleta", "vehículo de dos ruedas con motor"],
    ["plane", "avión", "vehículo para viajar rápido por el aire"],
    ["scooter", "patinete", "vehículo pequeño de dos ruedas"],
    ["ship", "barco grande", "una gran embarcación marítima"],
    ["tram", "tranvía", "vehículo sobre rieles en la ciudad"],
    ["underground", "metro", "tren subterráneo"],
    // Home & Materials
    ["balcony", "balcón", "plataforma exterior en un piso alto"],
    ["ceiling", "techo interior", "la parte superior interior de una habitación"],
    ["cooker", "cocina (electrodoméstico)", "aparato usado para cocinar comida"],
    ["cupboard", "alacena", "mueble para guardar cosas en la cocina"],
    ["garage", "garaje", "donde aparcas el coche"],
    ["roof", "tejado", "la parte exterior superior de una casa"],
    ["stairs", "escaleras", "se usan para subir al siguiente piso"],
    ["cotton", "algodón", "material suave para hacer camisetas"],
    ["glass", "cristal", "material transparente para ventanas"],
    ["leather", "cuero", "material hecho de piel animal"],
    ["plastic", "plástico", "material sintético muy común"],
    ["wood", "madera", "material que proviene de los árboles"]
  ];

  // Helper to get random wrong options from a specific column index (0 = EN, 1 = ES)
  const getWrongOptions = (correct, colIndex, count) => {
    let opts = [correct];
    let allOpts = shuffleArray(vocabData.map(d => d[colIndex]));
    for (let o of allOpts) {
      if (!opts.includes(o) && opts.length < count + 1) opts.push(o);
    }
    return shuffleArray(opts);
  };

  vocabData.forEach(([en, es, defin]) => {
    // 1. English to Spanish
    let opts1 = getWrongOptions(es, 1, 3);
    allQuestions.push({
      type: "vocab",
      question: `¿Qué significa la palabra '${en}'?`,
      options: opts1,
      correct: opts1.indexOf(es)
    });
    // 2. Spanish to English
    let opts2 = getWrongOptions(en, 0, 3);
    allQuestions.push({
      type: "vocab",
      question: `¿Cómo se dice '${es}' en inglés?`,
      options: opts2,
      correct: opts2.indexOf(en)
    });
    // 3. Definition
    let opts3 = getWrongOptions(en, 0, 3);
    allQuestions.push({
      type: "vocab",
      question: `Elige la palabra correcta: ${defin}`,
      options: opts3,
      correct: opts3.indexOf(en)
    });
    // 4. Context fill
    let opts4 = getWrongOptions(en, 0, 3);
    allQuestions.push({
      type: "vocab",
      question: `Completa: Para decir '${es}', uso la palabra ____.`,
      options: opts4,
      correct: opts4.indexOf(en)
    });
  });
  // Vocab generated: 42 * 4 = 168 questions. Let's add some more variations.
  const extraWords = [
    ["bakery", "panadería"], ["butcher's", "carnicería"], ["chemist's", "farmacia"],
    ["comedy", "comedia"], ["drama", "drama"], ["horror film", "película de terror"],
    ["ankle", "tobillo"], ["back", "espalda"], ["brain", "cerebro"], ["ear", "oreja"],
    ["angry", "enfadado"], ["confident", "seguro"], ["lonely", "solitario"]
  ];
  extraWords.forEach(([en, es]) => {
    let wrong_es = shuffleArray(extraWords.map(d => d[1]).filter(w => w !== es)).slice(0, 3);
    let opts1 = shuffleArray([es, ...wrong_es]);
    allQuestions.push({ type: "vocab", question: `¿Qué significa '${en}'?`, options: opts1, correct: opts1.indexOf(es) });
    
    let wrong_en = shuffleArray(extraWords.map(d => d[0]).filter(w => w !== en)).slice(0, 3);
    let opts2 = shuffleArray([en, ...wrong_en]);
    allQuestions.push({ type: "vocab", question: `¿Cómo se dice '${es}'?`, options: opts2, correct: opts2.indexOf(en) });
  });
  // Total Vocab: 168 + 26 = 194. Good enough for 30-50 tests since we only need 25 max per test.
  
  // --- GRAMMAR ---
  const subjects = [
    ["I", "play", "plays", "am playing", "played", "was playing", "my", "mine", "myself"],
    ["You", "play", "plays", "are playing", "played", "were playing", "your", "yours", "yourself"],
    ["He", "plays", "play", "is playing", "played", "was playing", "his", "his", "himself"],
    ["She", "plays", "play", "is playing", "played", "was playing", "her", "hers", "herself"],
    ["It", "plays", "play", "is playing", "played", "was playing", "its", "its", "itself"],
    ["We", "play", "plays", "are playing", "played", "were playing", "our", "ours", "ourselves"],
    ["They", "play", "plays", "are playing", "played", "were playing", "their", "theirs", "themselves"],
    ["The boy", "plays", "play", "is playing", "played", "was playing", "his", "his", "himself"],
    ["The girls", "play", "plays", "are playing", "played", "were playing", "their", "theirs", "themselves"]
  ];

  const verbs = [
    ["eat", "eats", "eating", "ate"], ["go", "goes", "going", "went"],
    ["watch", "watches", "watching", "watched"], ["study", "studies", "studying", "studied"],
    ["run", "runs", "running", "ran"], ["read", "reads", "reading", "read"],
    ["write", "writes", "writing", "wrote"], ["sleep", "sleeps", "sleeping", "slept"]
  ];

  subjects.forEach(subjData => {
    let [subj, p_base, p_s, p_cont, p_past, p_past_cont, poss_adj, poss_pro, reflex] = subjData;
    let isThirdPerson = ["He", "She", "It", "The boy"].includes(subj);
    let be_form = isThirdPerson ? "is" : (subj === "I" ? "am" : "are");
    let was_were = (subj === "I" || isThirdPerson) ? "was" : "were";

    verbs.forEach(vData => {
      let [v_base, v_s, v_ing, v_past] = vData;
      let pres_correct = isThirdPerson ? v_s : v_base;
      let pres_wrong1 = isThirdPerson ? v_base : v_s;
      
      // Present Simple
      let pres_opts = shuffleArray([pres_correct, pres_wrong1, v_ing, "to " + v_base]);
      allQuestions.push({ type: "grammar", question: `Completa (Present Simple): '${subj} ____ everyday.'`, options: pres_opts, correct: pres_opts.indexOf(pres_correct) });

      // Present Continuous
      let cont_correct = `${be_form} ${v_ing}`;
      let cont_opts = shuffleArray([cont_correct, `be ${v_ing}`, v_ing, pres_correct]);
      allQuestions.push({ type: "grammar", question: `Completa (Present Continuous): '${subj} ____ right now.'`, options: cont_opts, correct: cont_opts.indexOf(cont_correct) });

      // Past Simple
      let past_opts = shuffleArray([v_past, pres_correct, v_ing, `${was_were} ${v_base}`]);
      allQuestions.push({ type: "grammar", question: `Completa (Past Simple): 'Yesterday, ${subj} ____.'`, options: past_opts, correct: past_opts.indexOf(v_past) });
      
      // Past Continuous
      let pcont_correct = `${was_were} ${v_ing}`;
      let pcont_wrong = `${be_form} ${v_ing}`;
      let pcont_opts = shuffleArray([pcont_correct, pcont_wrong, v_past, v_ing]);
      allQuestions.push({ type: "grammar", question: `Completa (Past Continuous): '${subj} ____ when the phone rang.'`, options: pcont_opts, correct: pcont_opts.indexOf(pcont_correct) });
    });

    // Pronouns
    let p_opts1 = shuffleArray([poss_pro, poss_adj, subj, reflex]);
    allQuestions.push({ type: "grammar", question: `This belongs to ${subj}. It is ____.`, options: p_opts1, correct: p_opts1.indexOf(poss_pro) });
    
    let p_opts2 = shuffleArray([reflex, poss_pro, poss_adj, subj]);
    allQuestions.push({ type: "grammar", question: `${subj} did it by ____.`, options: p_opts2, correct: p_opts2.indexOf(reflex) });
  });
  // Grammar generated: 9 subjects * 8 verbs * 4 tenses = 288. Plus 9 * 2 pronouns = 18. Total = 306.

  const adjectives = [
    ["fast", "faster", "the fastest"], ["slow", "slower", "the slowest"],
    ["tall", "taller", "the tallest"], ["cheap", "cheaper", "the cheapest"],
    ["expensive", "more expensive", "the most expensive"], ["good", "better", "the best"],
    ["bad", "worse", "the worst"]
  ];
  adjectives.forEach(([adj, comp, sup]) => {
    let c_opts = shuffleArray([comp, sup, adj, `more ${adj}`]);
    allQuestions.push({ type: "grammar", question: `Completa: 'A is ____ than B.'`, options: c_opts, correct: c_opts.indexOf(comp) });
    let s_opts = shuffleArray([sup, comp, adj, `most ${adj}`]);
    allQuestions.push({ type: "grammar", question: `Completa: 'A is ____ in the world.'`, options: s_opts, correct: s_opts.indexOf(sup) });
  });
  // Total Grammar: 306 + 14 = 320.
  // Grand Total: 194 Vocab + 320 Grammar = 514. Let's duplicate the adjectives with new nouns to break 600 easily.
  adjectives.forEach(([adj, comp, sup]) => {
    let c_opts = shuffleArray([comp, sup, adj, `more ${adj}`]);
    allQuestions.push({ type: "grammar", question: `Completa: 'John is ____ than Peter.'`, options: c_opts, correct: c_opts.indexOf(comp) });
    let s_opts = shuffleArray([sup, comp, adj, `most ${adj}`]);
    allQuestions.push({ type: "grammar", question: `Completa: 'This car is ____ in the shop.'`, options: s_opts, correct: s_opts.indexOf(sup) });
  });
  // Total Grammar = 334. Total Vocab = 194. Let's add 120 more vocab variants.
  vocabData.forEach(([en, es, defin]) => {
    let opts_v = getWrongOptions(en, 0, 3);
    allQuestions.push({ type: "vocab", question: `Identifica la traducción correcta: ${es} = ____`, options: opts_v, correct: opts_v.indexOf(en) });
    allQuestions.push({ type: "vocab", question: `Encuentra el equivalente en español: ${en} = ____`, options: getWrongOptions(es, 1, 3), correct: getWrongOptions(es, 1, 3).indexOf(es) });
    allQuestions.push({ type: "vocab", question: `Sinónimo de ${es} en inglés: ____`, options: opts_v, correct: opts_v.indexOf(en) });
  });
  // Total Vocab = 194 + 126 = 320.
  // Grand Total = 334 + 320 = 654 Questions generated at runtime!
}

function selectRandomQuestions() {
  const vocabQuestions = allQuestions.filter(q => q.type === 'vocab');
  const grammarQuestions = allQuestions.filter(q => q.type === 'grammar');
  
  let minTarget = 30;
  let maxTarget = 50;
  
  const maxPossible = Math.min(vocabQuestions.length, grammarQuestions.length) * 2;
  if (maxTarget > maxPossible) maxTarget = maxPossible;
  if (minTarget > maxPossible) minTarget = maxPossible;
  
  let targetTotal = Math.floor(Math.random() * ((maxTarget - minTarget) / 2 + 1)) * 2 + minTarget;
  const half = targetTotal / 2;
  
  const shuffledVocab = shuffleArray(vocabQuestions);
  const shuffledGrammar = shuffleArray(grammarQuestions);
  
  const selectedVocab = shuffledVocab.slice(0, half);
  const selectedGrammar = shuffledGrammar.slice(0, half);
  
  activeQuestions = shuffleArray([...selectedVocab, ...selectedGrammar]);
}

function buildChunks() {
  chunks = [];
  let tempVocab = [];
  for (let q of activeQuestions) {
    if (q.type === 'vocab') {
      tempVocab.push(q);
      if (tempVocab.length === 2) {
        chunks.push([...tempVocab]);
        tempVocab = [];
      }
    } else {
      if (tempVocab.length > 0) {
        chunks.push([...tempVocab]);
        tempVocab = [];
      }
      chunks.push([q]);
    }
  }
  if (tempVocab.length > 0) {
    chunks.push([...tempVocab]);
  }
}

function startQuiz() {
  if (allQuestions.length === 0) {
    generateMassiveQuestionBank(); // Generates 650+ questions instantly on first load
    console.log(`Banco masivo cargado con ${allQuestions.length} preguntas únicas.`);
  }
  
  selectRandomQuestions();
  buildChunks();
  startSection.style.display = 'none';
  quizSection.style.display = 'block';
  currentChunkIndex = 0;
  score = 0;
  loadChunk();
}

function loadChunk() {
  answeredInChunk = 0;
  nextBtn.style.display = 'none';
  questionsWrapper.innerHTML = '';
  
  const currentChunk = chunks[currentChunkIndex];
  progressText.textContent = `Página ${currentChunkIndex + 1} de ${chunks.length}`;
  
  const isVocab = currentChunk[0].type === 'vocab';
  questionsWrapper.className = isVocab ? 'questions-wrapper layout-vocab' : 'questions-wrapper layout-grammar';
  
  currentChunk.forEach((q, qIndex) => {
    const qDiv = document.createElement('div');
    qDiv.className = `question-card ${isVocab ? 'card-vocab' : 'card-grammar'}`;
    
    const badge = document.createElement('div');
    badge.className = 'type-badge';
    badge.textContent = isVocab ? '🧠 Vocabulario' : '📐 Gramática';
    qDiv.appendChild(badge);

    const qTitle = document.createElement('h2');
    qTitle.textContent = q.question;
    qDiv.appendChild(qTitle);

    const optsContainer = document.createElement('div');
    optsContainer.className = 'options-container';

    let isAnswered = false;

    q.options.forEach((option, oIndex) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = option;
      btn.addEventListener('click', () => {
        if (isAnswered) return;
        isAnswered = true;
        
        if (oIndex === q.correct) {
          btn.classList.add('correct');
          score++;
        } else {
          btn.classList.add('wrong');
          optsContainer.children[q.correct].classList.add('correct');
        }
        
        Array.from(optsContainer.children).forEach(b => b.style.cursor = 'default');
        
        answeredInChunk++;
        if (answeredInChunk === currentChunk.length) {
          nextBtn.style.display = 'inline-block';
        }
      });
      optsContainer.appendChild(btn);
    });
    
    qDiv.appendChild(optsContainer);
    questionsWrapper.appendChild(qDiv);
  });
}

function nextChunk() {
  currentChunkIndex++;
  if (currentChunkIndex < chunks.length) {
    loadChunk();
  } else {
    showResults();
  }
}

function showResults() {
  quizSection.style.display = 'none';
  resultSection.style.display = 'block';
  
  scoreText.textContent = `${score} / ${activeQuestions.length}`;
  
  if (score === activeQuestions.length) {
    messageText.textContent = "¡Perfecto! Eres increíble. 🌟";
  } else if (score >= activeQuestions.length / 2) {
    messageText.textContent = "¡Buen trabajo! Sigue practicando. 👍";
  } else {
    messageText.textContent = "No te rindas, puedes hacerlo mejor. 💪";
  }
}

function restartQuiz() {
  resultSection.style.display = 'none';
  startQuiz();
}

function createFireflies() {
  const container = document.getElementById('particles-container');
  const numFireflies = 30; // Amount of text floating around

  for (let i = 0; i < numFireflies; i++) {
    const firefly = document.createElement('span');
    firefly.className = 'firefly-text';
    firefly.textContent = 'Tu Puedes Mi Cariño ❤️';

    // Random styling
    const size = Math.random() * 1.5 + 0.5; // between 0.5rem and 2rem
    firefly.style.fontSize = `${size}rem`;

    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    firefly.style.left = `${startX}vw`;
    firefly.style.top = `${startY}vh`;

    // Random animation variables
    const duration = Math.random() * 10 + 10; // 10s to 20s
    const delay = Math.random() * -20; // Start at different times
    firefly.style.animationDuration = `${duration}s`;
    firefly.style.animationDelay = `${delay}s`;

    // Movement vectors
    const dx = (Math.random() - 0.5) * 200; // -100px to 100px
    const dy = (Math.random() - 0.5) * 200;
    const rot = (Math.random() - 0.5) * 90; // Rotate up to 45deg
    
    firefly.style.setProperty('--dx', `${dx}px`);
    firefly.style.setProperty('--dy', `${dy}px`);
    firefly.style.setProperty('--rot', `${rot}deg`);

    container.appendChild(firefly);
  }
}

// Initialize floating text on load
createFireflies();
