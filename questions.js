const allQuestions = [
  // VOCABULARY - Personality
  { type: "vocab", question: "¿Alguien que trabaja mucho es...?", options: ["lazy", "active", "quiet", "funny"], correct: 1 },
  { type: "vocab", question: "¿Alguien que hace amigos fácilmente es...?", options: ["friendly", "polite", "creative", "kind"], correct: 0 },
  { type: "vocab", question: "Si haces reír a la gente, eres...", options: ["helpful", "lazy", "funny", "popular"], correct: 2 },
  { type: "vocab", question: "El opuesto de 'polite' (educado) sería alguien rudo. ¿Cuál significa educado?", options: ["polite", "active", "lazy", "quiet"], correct: 0 },
  { type: "vocab", question: "Si siempre ayudas a otros, eres...", options: ["funny", "helpful", "popular", "lazy"], correct: 1 },
  { type: "vocab", question: "¿Alguien con mucha imaginación es...?", options: ["creative", "quiet", "kind", "friendly"], correct: 0 },
  { type: "vocab", question: "El opuesto de hablador es...", options: ["active", "quiet", "popular", "funny"], correct: 1 },
  { type: "vocab", question: "Alguien que todos conocen y aprecian es...", options: ["popular", "lazy", "polite", "active"], correct: 0 },

  // VOCABULARY - Geography & Nature
  { type: "vocab", question: "Un lugar muy seco y con arena es...", options: ["forest", "mountain", "desert", "lake"], correct: 2 },
  { type: "vocab", question: "Un cuerpo de agua rodeado de tierra es...", options: ["sea", "lake", "river", "valley"], correct: 1 },
  { type: "vocab", question: "Una gran elevación de tierra es...", options: ["hill", "mountain", "valley", "forest"], correct: 1 },
  { type: "vocab", question: "Un área llena de árboles es...", options: ["desert", "forest", "lake", "sea"], correct: 1 },
  { type: "vocab", question: "El opuesto de montaña es (un terreno bajo entre colinas)...", options: ["river", "valley", "sea", "lake"], correct: 1 },
  { type: "vocab", question: "Un gran cuerpo de agua salada es...", options: ["river", "lake", "sea", "desert"], correct: 2 },
  { type: "vocab", question: "Un flujo natural de agua que va al mar es...", options: ["lake", "mountain", "river", "forest"], correct: 2 },

  // VOCABULARY - Animals
  { type: "vocab", question: "Un animal con cuello muy largo es...", options: ["monkey", "giraffe", "elephant", "dolphin"], correct: 1 },
  { type: "vocab", question: "Un animal marino inteligente es...", options: ["penguin", "tiger", "dolphin", "polar bear"], correct: 2 },
  { type: "vocab", question: "El animal terrestre más grande, con trompa, es...", options: ["elephant", "giraffe", "monkey", "tiger"], correct: 0 },
  { type: "vocab", question: "Un pájaro que no vuela pero nada muy bien en hielo...", options: ["parrot", "penguin", "tiger", "snake"], correct: 1 },
  { type: "vocab", question: "Un animal largo sin piernas es...", options: ["snake", "whale", "dolphin", "monkey"], correct: 0 },
  { type: "vocab", question: "Un felino grande con rayas...", options: ["tiger", "polar bear", "penguin", "parrot"], correct: 0 },
  { type: "vocab", question: "El mamífero más grande del océano es...", options: ["dolphin", "whale", "snake", "tiger"], correct: 1 },
  { type: "vocab", question: "Un pájaro colorido que puede imitar voces...", options: ["penguin", "parrot", "giraffe", "monkey"], correct: 1 },

  // VOCABULARY - Travel
  { type: "vocab", question: "Para viajar por el aire usas...", options: ["by plane", "by boat", "by train", "by scooter"], correct: 0 },
  { type: "vocab", question: "Para viajar por agua usas...", options: ["by train", "by plane", "by boat", "by bike"], correct: 2 },
  { type: "vocab", question: "Viajar bajo tierra en la ciudad...", options: ["by coach", "by underground", "by scooter", "by tram"], correct: 1 },
  { type: "vocab", question: "Viajar usando tus propios pies...", options: ["on foot", "by foot", "in foot", "with foot"], correct: 0 },
  { type: "vocab", question: "El equipaje en general se llama...", options: ["suitcase", "luggage", "visitor", "guest"], correct: 1 },
  { type: "vocab", question: "Una maleta específica se llama...", options: ["luggage", "suitcase", "guidebook", "tourist"], correct: 1 },
  { type: "vocab", question: "El libro con información para turistas es...", options: ["map", "visitor", "guest", "guidebook"], correct: 3 },

  // VOCABULARY - Home
  { type: "vocab", question: "La parte superior de la habitación (techo interior) es...", options: ["floor", "ceiling", "wall", "door"], correct: 1 },
  { type: "vocab", question: "Donde guardas tazas y platos en la cocina...", options: ["cooker", "cupboard", "garage", "balcony"], correct: 1 },
  { type: "vocab", question: "El piso a nivel de la calle es...", options: ["first floor", "second floor", "ground floor", "ceiling"], correct: 2 },
  { type: "vocab", question: "Donde cocinas la comida...", options: ["sink", "cupboard", "cooker", "sofa"], correct: 2 },
  { type: "vocab", question: "Donde lavas los platos...", options: ["sink", "cooker", "garage", "lamp"], correct: 0 },

  // VOCABULARY - Adjectives for Homes
  { type: "vocab", question: "Una casa muy pequeña es...", options: ["bright", "cosy", "tiny", "unusual"], correct: 2 },
  { type: "vocab", question: "Una casa cálida y cómoda es...", options: ["cosy", "cold", "dark", "unusual"], correct: 0 },
  { type: "vocab", question: "Una casa con mucha luz es...", options: ["dark", "tiny", "bright", "cool"], correct: 2 },

  // VOCABULARY - Materials & Objects
  { type: "vocab", question: "Material hecho de árboles...", options: ["glass", "wood", "metal", "plastic"], correct: 1 },
  { type: "vocab", question: "Material transparente para ventanas...", options: ["glass", "cotton", "paper", "silver"], correct: 0 },
  { type: "vocab", question: "Metal precioso amarillo...", options: ["silver", "wood", "gold", "plastic"], correct: 2 },
  { type: "vocab", question: "Material textil para camisetas...", options: ["leather", "cotton", "glass", "paper"], correct: 1 },

  // VOCABULARY - Subjects & Hobbies
  { type: "vocab", question: "La clase donde estudias números...", options: ["science", "history", "maths", "PE"], correct: 2 },
  { type: "vocab", question: "La clase de deportes físicos (Physical Education)...", options: ["PE", "ICT", "drama", "chemistry"], correct: 0 },
  { type: "vocab", question: "Tocar un instrumento...", options: ["playing an instrument", "doing a puzzle", "going shopping", "reading books"], correct: 0 },

  // VOCABULARY - Fillers
  { type: "vocab", question: "¿Cómo se dice 'tío' (hermano de tu padre/madre)?", options: ["aunt", "uncle", "cousin", "nephew"], correct: 1 },
  { type: "vocab", question: "¿Cómo se dice 'película de terror'?", options: ["comedy", "action film", "horror film", "musical"], correct: 2 },
  { type: "vocab", question: "Lugar donde compras carne...", options: ["bakery", "butcher's", "chemist's", "newsagent's"], correct: 1 },
  { type: "vocab", question: "Lugar donde compras medicinas...", options: ["chemist's", "shoe shop", "supermarket", "café"], correct: 0 },
  { type: "vocab", question: "¿Cómo se dice 'hacer la cama'?", options: ["do the bed", "make the bed", "clean the bed", "work the bed"], correct: 1 },
  { type: "vocab", question: "Para describir un día increíble...", options: ["a brilliant day out", "a bad day", "a boring day", "a sad day"], correct: 0 },
  { type: "vocab", question: "Sinónimo de 'smart' (inteligente)...", options: ["clever", "lazy", "quiet", "funny"], correct: 0 },
  { type: "vocab", question: "El opuesto de 'cheap' (barato)...", options: ["heavy", "expensive", "soft", "hard"], correct: 1 },
  
  // GRAMMAR - Present Simple vs Continuous
  { type: "grammar", question: "I ____ to school every day.", options: ["am going", "go", "goes", "going"], correct: 1 },
  { type: "grammar", question: "She ____ tennis right now.", options: ["plays", "is playing", "play", "playing"], correct: 1 },
  { type: "grammar", question: "____ you like chocolate?", options: ["Are", "Does", "Do", "Is"], correct: 2 },
  { type: "grammar", question: "He ____ work on Sundays.", options: ["don't", "doesn't", "isn't", "aren't"], correct: 1 },
  { type: "grammar", question: "Look! The monkey ____ a banana.", options: ["eats", "eat", "is eating", "are eating"], correct: 2 },
  { type: "grammar", question: "My friends ____ at the moment.", options: ["study", "are studying", "studies", "is studying"], correct: 1 },

  // GRAMMAR - State Verbs (No continuous)
  { type: "grammar", question: "I ____ the answer to this question.", options: ["know", "am knowing", "knows", "knowing"], correct: 0 },
  { type: "grammar", question: "She ____ her new shoes.", options: ["is loving", "loves", "love", "loving"], correct: 1 },
  { type: "grammar", question: "I ____ you don't understand.", options: ["think", "am thinking", "thinks", "thinking"], correct: 0 },
  { type: "grammar", question: "This coat ____ to my brother.", options: ["is belonging", "belong", "belongs", "belonging"], correct: 2 },
  { type: "grammar", question: "I ____ a strange noise.", options: ["hear", "am hearing", "hears", "hearing"], correct: 0 },

  // GRAMMAR - Past Simple
  { type: "grammar", question: "Yesterday, I ____ to the park.", options: ["go", "goes", "went", "gone"], correct: 2 },
  { type: "grammar", question: "We ____ TV last night.", options: ["watch", "watched", "watching", "watches"], correct: 1 },
  { type: "grammar", question: "____ you finish your homework?", options: ["Do", "Are", "Were", "Did"], correct: 3 },
  { type: "grammar", question: "She ____ happy yesterday.", options: ["is", "was", "were", "did"], correct: 1 },
  { type: "grammar", question: "They ____ play football last weekend.", options: ["didn't", "don't", "weren't", "isn't"], correct: 0 },
  { type: "grammar", question: "I ____ a great book last month.", options: ["read", "readed", "reading", "reads"], correct: 0 },
  { type: "grammar", question: "My mom ____ a cake for my birthday.", options: ["make", "maked", "made", "making"], correct: 2 },
  { type: "grammar", question: "Where ____ you go on holiday?", options: ["did", "do", "were", "was"], correct: 0 },

  // GRAMMAR - Past Continuous
  { type: "grammar", question: "I ____ when the phone rang.", options: ["slept", "was sleeping", "sleeps", "am sleeping"], correct: 1 },
  { type: "grammar", question: "They ____ TV at 8 PM.", options: ["was watching", "were watching", "watched", "watching"], correct: 1 },
  { type: "grammar", question: "While I was reading, my brother ____.", options: ["plays", "played", "was playing", "playing"], correct: 2 },
  { type: "grammar", question: "What ____ you doing yesterday at 5?", options: ["was", "did", "do", "were"], correct: 3 },

  // GRAMMAR - Comparatives & Superlatives
  { type: "grammar", question: "My car is ____ than yours.", options: ["fast", "faster", "fastest", "more fast"], correct: 1 },
  { type: "grammar", question: "This is the ____ book I have ever read.", options: ["good", "better", "best", "more good"], correct: 2 },
  { type: "grammar", question: "She speaks English ____ than me.", options: ["better", "good", "best", "more good"], correct: 0 },
  { type: "grammar", question: "He drives very ____.", options: ["careful", "carefully", "more carefully", "carefullest"], correct: 1 },
  { type: "grammar", question: "This test is ____ than the last one.", options: ["easyer", "easier", "more easy", "easiest"], correct: 1 },
  { type: "grammar", question: "Maths is the ____ difficult subject.", options: ["more", "most", "much", "many"], correct: 1 },
  { type: "grammar", question: "I run as ____ as my brother.", options: ["fast", "faster", "fastest", "fastly"], correct: 0 },

  // GRAMMAR - Pronouns & Possessives
  { type: "grammar", question: "This book belongs to me. It is ____.", options: ["my", "mine", "me", "I"], correct: 1 },
  { type: "grammar", question: "____ pencil is this? It's Sarah's.", options: ["Who", "What", "Whose", "Which"], correct: 2 },
  { type: "grammar", question: "That is ____ house.", options: ["they", "their", "theirs", "them"], correct: 1 },
  { type: "grammar", question: "Are these shoes ____?", options: ["your", "yours", "you", "yourse"], correct: 1 },
  { type: "grammar", question: "She hurt ____ while playing.", options: ["her", "hers", "herself", "she"], correct: 2 },

  // GRAMMAR - Modals (Must, Have to, Will, Might)
  { type: "grammar", question: "You ____ run in the corridors! It's a rule.", options: ["don't have to", "mustn't", "doesn't have to", "might not"], correct: 1 },
  { type: "grammar", question: "I ____ go to the doctor tomorrow. I feel ill.", options: ["must", "have to", "might", "can"], correct: 1 }, // have to for external or strong obligation, must works too, let's make have to correct for objective obligation.
  { type: "grammar", question: "It's Sunday. We ____ go to school.", options: ["mustn't", "don't have to", "doesn't have to", "must"], correct: 1 },
  { type: "grammar", question: "I think people ____ live on Mars in the future.", options: ["are living", "will live", "lives", "lived"], correct: 1 },
  { type: "grammar", question: "It ____ rain later. Take an umbrella.", options: ["will", "might", "must", "have to"], correct: 1 },
  { type: "grammar", question: "You ____ be quiet in the library.", options: ["must", "have to", "might", "will"], correct: 0 },

  // GRAMMAR - Gerunds vs Infinitives
  { type: "grammar", question: "I enjoy ____ computer games.", options: ["play", "to play", "playing", "played"], correct: 2 },
  { type: "grammar", question: "She decided ____ a new car.", options: ["buy", "buying", "to buy", "bought"], correct: 2 },
  { type: "grammar", question: "I'm interested in ____ photography.", options: ["learn", "learning", "to learn", "learned"], correct: 1 },
  { type: "grammar", question: "We hope ____ you soon.", options: ["see", "seeing", "to see", "saw"], correct: 2 },
  
  // GRAMMAR - Relatives
  { type: "grammar", question: "A teacher is a person ____ helps you learn.", options: ["which", "who", "where", "whose"], correct: 1 },
  { type: "grammar", question: "This is the book ____ I bought yesterday.", options: ["who", "where", "which", "whose"], correct: 2 },
  { type: "grammar", question: "A stadium is a place ____ people play sports.", options: ["which", "who", "where", "that"], correct: 2 },

  // GRAMMAR - Present Perfect
  { type: "grammar", question: "I have ____ my homework.", options: ["do", "did", "done", "doing"], correct: 2 },
  { type: "grammar", question: "____ you ever eaten sushi?", options: ["Did", "Have", "Has", "Do"], correct: 1 },
  { type: "grammar", question: "She ____ never been to London.", options: ["has", "have", "is", "was"], correct: 0 },
  { type: "grammar", question: "We have lived here ____ 2010.", options: ["for", "since", "in", "at"], correct: 1 },
  { type: "grammar", question: "I have known him ____ five years.", options: ["since", "for", "during", "in"], correct: 1 },
  { type: "grammar", question: "I've ____ finished my dinner. (Hace muy poco)", options: ["just", "yet", "already", "ever"], correct: 0 },
  { type: "grammar", question: "Have you done your chores ____?", options: ["already", "just", "yet", "never"], correct: 2 },
  { type: "grammar", question: "I've ____ seen that film. Let's watch another.", options: ["already", "yet", "just", "ever"], correct: 0 },
];
