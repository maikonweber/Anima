import type { Locale } from "@/lib/i18n/config";

/** Roda das emoções — conteúdo estático (nada é enviado ao servidor). */

export type CoreEmotionId =
  | "joy"
  | "calm"
  | "sadness"
  | "fear"
  | "anger"
  | "surprise"
  | "disgust";

export interface CoreEmotion {
  id: CoreEmotionId;
  label: string;
  /** Sentimentos mais específicos (anel externo). */
  nuances: string[];
  /** O que essa emoção pode estar sinalizando. */
  signal: string;
  /** Ideias gentis do que pode ajudar. */
  helps: string;
  /** Pergunta para escrever no diário. */
  prompt: string;
}

export const CORE_COLORS: Record<CoreEmotionId, string> = {
  joy: "#E3A92F",
  calm: "#4E9E95",
  sadness: "#5B7DB1",
  fear: "#8E6BB0",
  anger: "#C45C4A",
  surprise: "#E0823F",
  disgust: "#6B9A57",
};

export const CORE_ORDER: CoreEmotionId[] = [
  "joy",
  "calm",
  "sadness",
  "fear",
  "anger",
  "surprise",
  "disgust",
];

export interface EmotionWheelCopy {
  meta: { title: string; description: string; keywords: string[] };
  breadcrumb: string;
  h1: string;
  intro: string;
  privacyBadge: string;
  step1: string;
  step2: (core: string) => string;
  step3: string;
  wheelAria: string;
  pickCoreHint: string;
  selectedLabel: string;
  signalTitle: string;
  helpsTitle: string;
  promptTitle: string;
  intensityLabel: string;
  intensityLevels: string[];
  noteLabel: string;
  notePlaceholder: string;
  save: string;
  saved: string;
  copy: string;
  copied: string;
  copyText: (feeling: string, core: string, intensity: string) => string;
  reset: string;
  historyTitle: string;
  historyEmpty: string;
  historyPrivacy: string;
  clearHistory: string;
  clearConfirm: string;
  removeEntry: string;
  topRecent: (feeling: string, count: number) => string;
  howTitle: string;
  howSteps: string[];
  whyTitle: string;
  whyBody: string[];
  allTitle: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  safetyTitle: string;
  safetyBody: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  moreLinks: { resources: string; blog: string; faq: string };
  footerLink: string;
  emotions: Record<CoreEmotionId, CoreEmotion>;
}

const PT: EmotionWheelCopy = {
  meta: {
    title: "Roda das emoções online — dê nome ao que você sente",
    description:
      "Roda das emoções gratuita e interativa: escolha a emoção principal, encontre o sentimento exato, veja o que ele pode sinalizar e receba uma pergunta para o seu diário. Funciona sem cadastro e fica só no seu dispositivo.",
    keywords: [
      "roda das emoções",
      "roda das emoções online",
      "nomear emoções",
      "lista de sentimentos",
      "vocabulário emocional",
      "diário emocional",
      "inteligência emocional exercício",
    ],
  },
  breadcrumb: "Roda das emoções",
  h1: "Roda das emoções",
  intro:
    "Às vezes a gente só sabe que “está mal” ou “está bem”. Dar um nome mais preciso ao que você sente ajuda a entender o que está acontecendo e do que você precisa. Escolha uma emoção na roda e vá afinando até encontrar a palavra certa.",
  privacyBadge: "Sem cadastro · nada sai do seu dispositivo",
  step1: "1. Qual emoção está mais perto do que você sente?",
  step2: (core) => `2. Dentro de “${core}”, qual palavra descreve melhor?`,
  step3: "3. Com que intensidade?",
  wheelAria: "Roda das emoções: escolha uma emoção principal",
  pickCoreHint: "Toque em uma cor da roda para começar.",
  selectedLabel: "Você está sentindo",
  signalTitle: "O que pode estar sinalizando",
  helpsTitle: "O que pode ajudar",
  promptTitle: "Pergunta para o seu diário",
  intensityLabel: "Intensidade",
  intensityLevels: ["Leve", "Baixa", "Moderada", "Forte", "Muito forte"],
  noteLabel: "Uma frase sobre o momento (opcional)",
  notePlaceholder: "Ex.: depois da reunião de hoje…",
  save: "Guardar neste dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar texto",
  copied: "Copiado ✓",
  copyText: (feeling, core, intensity) =>
    `Hoje estou me sentindo ${feeling.toLowerCase()} (${core.toLowerCase()}), intensidade ${intensity.toLowerCase()}.`,
  reset: "Recomeçar",
  historyTitle: "Seus últimos registros",
  historyEmpty:
    "Ainda não há registros. Quando você guardar um sentimento, ele aparece aqui.",
  historyPrivacy:
    "Fica salvo apenas neste navegador (localStorage). Nada é enviado à EmotiveCare.",
  clearHistory: "Apagar histórico",
  clearConfirm: "Apagar todos os registros deste dispositivo?",
  removeEntry: "Remover",
  topRecent: (feeling, count) =>
    `Nos seus registros recentes, o sentimento mais frequente foi “${feeling}” (${count}×).`,
  howTitle: "Como usar a roda das emoções",
  howSteps: [
    "Pare por alguns segundos e respire. Repare no corpo: aperto, calor, peso, agitação?",
    "Escolha a emoção principal que mais se aproxima — não precisa ser perfeita.",
    "Leia os sentimentos específicos e escolha o que soa mais verdadeiro agora.",
    "Avalie a intensidade e, se quiser, escreva a pergunta sugerida no seu diário.",
  ],
  whyTitle: "Por que dar nome às emoções ajuda",
  whyBody: [
    "Pesquisas em psicologia sobre “rotulação afetiva” sugerem que colocar um sentimento em palavras tende a reduzir a intensidade da reação e aumentar a sensação de controle — é o famoso “nomear para acalmar”.",
    "Um vocabulário emocional mais rico também facilita conversas com pessoas próximas e com seu psicólogo, e ajuda a perceber padrões ao longo das semanas.",
  ],
  allTitle: "Lista de emoções e sentimentos",
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "O que é a roda das emoções?",
      answer:
        "É uma ferramenta visual que organiza emoções básicas (como alegria, tristeza, medo e raiva) no centro e sentimentos mais específicos ao redor, para ajudar a identificar com precisão o que você está sentindo.",
    },
    {
      question: "Preciso criar conta para usar?",
      answer:
        "Não. A roda das emoções da EmotiveCare é gratuita, funciona sem login e o histórico fica guardado apenas no seu navegador.",
    },
    {
      question: "A roda das emoções substitui terapia?",
      answer:
        "Não. Ela é um exercício de autoconhecimento. Se o sofrimento estiver intenso ou durando muito, procure um profissional de saúde mental.",
    },
  ],
  safetyTitle: "Se estiver difícil demais",
  safetyBody:
    "Se você estiver em sofrimento intenso ou pensando em se machucar, ligue 188 (CVV, 24h e gratuito) ou 192 (SAMU), ou procure o pronto-socorro mais próximo.",
  ctaTitle: "Quer acompanhar seus sentimentos ao longo do tempo?",
  ctaBody:
    "No diário da EmotiveCare você registra como está, vê padrões e, se quiser, compartilha com seu psicólogo.",
  ctaButton: "Conhecer a EmotiveCare",
  moreLinks: { resources: "Mais recursos", blog: "Blog", faq: "FAQ" },
  footerLink: "Roda das emoções",
  emotions: {
    joy: {
      id: "joy",
      label: "Alegria",
      nuances: ["Contente", "Grato(a)", "Esperançoso(a)", "Orgulhoso(a)", "Animado(a)", "Aliviado(a)", "Confiante", "Amado(a)"],
      signal: "Algo importante para você está sendo atendido: conexão, conquista, segurança ou sentido.",
      helps: "Saborear o momento por alguns segundos, agradecer a quem fez parte e anotar o que contribuiu para isso.",
      prompt: "O que tornou este momento bom — e como posso trazer um pouco disso para outros dias?",
    },
    calm: {
      id: "calm",
      label: "Calma",
      nuances: ["Tranquilo(a)", "Seguro(a)", "Acolhido(a)", "Presente", "Satisfeito(a)", "Relaxado(a)", "Em paz", "Equilibrado(a)"],
      signal: "Seu corpo e sua mente percebem segurança e suficiência neste momento.",
      helps: "Notar onde a calma aparece no corpo e reconhecer o que ajudou a chegar aqui.",
      prompt: "O que me ajudou a sentir essa calma hoje?",
    },
    sadness: {
      id: "sadness",
      label: "Tristeza",
      nuances: ["Desanimado(a)", "Solitário(a)", "Decepcionado(a)", "Saudoso(a)", "Culpado(a)", "Vazio(a)", "Magoado(a)", "Cansado(a)"],
      signal: "Uma perda, uma expectativa frustrada ou a falta de algo ou alguém que importa.",
      helps: "Desacelerar, permitir sentir, buscar companhia de confiança e cuidar do básico (sono, comida, água).",
      prompt: "O que eu perdi ou sinto falta — e do que eu precisaria agora?",
    },
    fear: {
      id: "fear",
      label: "Medo",
      nuances: ["Ansioso(a)", "Inseguro(a)", "Preocupado(a)", "Sobrecarregado(a)", "Vulnerável", "Assustado(a)", "Rejeitado(a)", "Confuso(a)"],
      signal: "Sua mente está tentando proteger você de uma ameaça — real ou antecipada.",
      helps: "Respirar devagar (expiração mais longa), separar o que está e o que não está sob seu controle e dar um pequeno passo concreto.",
      prompt: "Do que exatamente estou com medo — e qual é o menor passo que posso dar hoje?",
    },
    anger: {
      id: "anger",
      label: "Raiva",
      nuances: ["Irritado(a)", "Frustrado(a)", "Injustiçado(a)", "Impaciente", "Ressentido(a)", "Com ciúme", "Desrespeitado(a)", "Furioso(a)"],
      signal: "Um limite seu foi ultrapassado ou algo parece injusto ou bloqueando seus objetivos.",
      helps: "Dar um tempo antes de responder, gastar a energia no corpo (caminhar, alongar) e depois nomear o limite com clareza.",
      prompt: "Qual limite ou valor meu foi atingido — e como posso defendê-lo com respeito?",
    },
    surprise: {
      id: "surprise",
      label: "Surpresa",
      nuances: ["Espantado(a)", "Curioso(a)", "Chocado(a)", "Maravilhado(a)", "Desorientado(a)", "Impressionado(a)"],
      signal: "Algo inesperado aconteceu e sua mente está reorganizando o que esperava.",
      helps: "Dar tempo para assimilar antes de decidir e observar se a surpresa puxa para curiosidade ou para preocupação.",
      prompt: "O que me pegou de surpresa — e o que isso muda para mim?",
    },
    disgust: {
      id: "disgust",
      label: "Aversão",
      nuances: ["Incomodado(a)", "Constrangido(a)", "Envergonhado(a)", "Desconfortável", "Enjoado(a)", "Crítico(a)", "Com repulsa"],
      signal: "Algo vai contra seus valores, seu gosto ou sua sensação de integridade.",
      helps: "Tomar distância do que incomoda e, se for vergonha, falar consigo como falaria com um amigo.",
      prompt: "O que exatamente me incomoda nisso — e o que isso revela sobre o que eu valorizo?",
    },
  },
};

const EN: EmotionWheelCopy = {
  meta: {
    title: "Online emotion wheel — put a name to what you feel",
    description:
      "Free interactive emotion wheel: pick a core emotion, find the exact feeling, see what it may signal and get a journaling prompt. No sign-up; everything stays on your device.",
    keywords: [
      "emotion wheel",
      "feelings wheel online",
      "name your emotions",
      "list of feelings",
      "emotional vocabulary",
      "emotional journal",
    ],
  },
  breadcrumb: "Emotion wheel",
  h1: "Emotion wheel",
  intro:
    "Sometimes all we know is that we feel “bad” or “fine”. Naming what you feel more precisely helps you understand what is going on and what you need. Pick an emotion on the wheel and narrow it down until the word feels right.",
  privacyBadge: "No sign-up · nothing leaves your device",
  step1: "1. Which emotion is closest to how you feel?",
  step2: (core) => `2. Within “${core}”, which word fits best?`,
  step3: "3. How intense is it?",
  wheelAria: "Emotion wheel: choose a core emotion",
  pickCoreHint: "Tap a color on the wheel to begin.",
  selectedLabel: "You are feeling",
  signalTitle: "What it may be signaling",
  helpsTitle: "What may help",
  promptTitle: "Journaling prompt",
  intensityLabel: "Intensity",
  intensityLevels: ["Very mild", "Mild", "Moderate", "Strong", "Very strong"],
  noteLabel: "One line about this moment (optional)",
  notePlaceholder: "e.g. after today's meeting…",
  save: "Save on this device",
  saved: "Saved ✓",
  copy: "Copy text",
  copied: "Copied ✓",
  copyText: (feeling, core, intensity) =>
    `Today I feel ${feeling.toLowerCase()} (${core.toLowerCase()}), intensity: ${intensity.toLowerCase()}.`,
  reset: "Start over",
  historyTitle: "Your recent check-ins",
  historyEmpty: "No check-ins yet. When you save a feeling, it shows up here.",
  historyPrivacy:
    "Stored only in this browser (localStorage). Nothing is sent to EmotiveCare.",
  clearHistory: "Clear history",
  clearConfirm: "Delete all check-ins from this device?",
  removeEntry: "Remove",
  topRecent: (feeling, count) =>
    `In your recent check-ins, your most frequent feeling was “${feeling}” (${count}×).`,
  howTitle: "How to use the emotion wheel",
  howSteps: [
    "Pause for a few seconds and breathe. Notice your body: tightness, heat, heaviness, restlessness?",
    "Pick the core emotion that feels closest — it doesn't have to be perfect.",
    "Read the specific feelings and choose the one that feels truest right now.",
    "Rate the intensity and, if you like, write the suggested prompt in your journal.",
  ],
  whyTitle: "Why naming emotions helps",
  whyBody: [
    "Psychology research on “affect labeling” suggests that putting feelings into words tends to soften the intensity of the reaction and increase a sense of control — “name it to tame it”.",
    "A richer emotional vocabulary also makes it easier to talk with people you trust and with your therapist, and to notice patterns over the weeks.",
  ],
  allTitle: "List of emotions and feelings",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "What is an emotion wheel?",
      answer:
        "It is a visual tool that places core emotions (such as joy, sadness, fear and anger) in the center and more specific feelings around them, helping you identify exactly what you feel.",
    },
    {
      question: "Do I need an account?",
      answer:
        "No. EmotiveCare's emotion wheel is free, works without login, and your history is stored only in your browser.",
    },
    {
      question: "Does the emotion wheel replace therapy?",
      answer:
        "No. It is a self-awareness exercise. If distress is intense or lasting, please reach out to a mental health professional.",
    },
  ],
  safetyTitle: "If it feels like too much",
  safetyBody:
    "If you are in intense distress or thinking about hurting yourself, contact your local emergency number or a crisis line right away.",
  ctaTitle: "Want to follow your feelings over time?",
  ctaBody:
    "With the EmotiveCare journal you log how you feel, see patterns and, if you want, share them with your therapist.",
  ctaButton: "Discover EmotiveCare",
  moreLinks: { resources: "More resources", blog: "Blog", faq: "FAQ" },
  footerLink: "Emotion wheel",
  emotions: {
    joy: {
      id: "joy",
      label: "Joy",
      nuances: ["Content", "Grateful", "Hopeful", "Proud", "Excited", "Relieved", "Confident", "Loved"],
      signal: "Something that matters to you is being met: connection, achievement, safety or meaning.",
      helps: "Savor the moment for a few seconds, thank whoever was part of it and note what contributed to it.",
      prompt: "What made this moment good — and how can I bring a bit of it into other days?",
    },
    calm: {
      id: "calm",
      label: "Calm",
      nuances: ["Peaceful", "Safe", "Cared for", "Present", "Satisfied", "Relaxed", "At ease", "Balanced"],
      signal: "Your body and mind perceive safety and enoughness right now.",
      helps: "Notice where calm shows up in your body and acknowledge what helped you get here.",
      prompt: "What helped me feel this calm today?",
    },
    sadness: {
      id: "sadness",
      label: "Sadness",
      nuances: ["Discouraged", "Lonely", "Disappointed", "Nostalgic", "Guilty", "Empty", "Hurt", "Tired"],
      signal: "A loss, an unmet expectation, or missing something or someone that matters.",
      helps: "Slow down, allow yourself to feel, seek trusted company and take care of basics (sleep, food, water).",
      prompt: "What did I lose or miss — and what would I need right now?",
    },
    fear: {
      id: "fear",
      label: "Fear",
      nuances: ["Anxious", "Insecure", "Worried", "Overwhelmed", "Vulnerable", "Scared", "Rejected", "Confused"],
      signal: "Your mind is trying to protect you from a threat — real or anticipated.",
      helps: "Breathe slowly (longer exhale), separate what is and isn't in your control, and take one small concrete step.",
      prompt: "What exactly am I afraid of — and what is the smallest step I can take today?",
    },
    anger: {
      id: "anger",
      label: "Anger",
      nuances: ["Irritated", "Frustrated", "Treated unfairly", "Impatient", "Resentful", "Jealous", "Disrespected", "Furious"],
      signal: "One of your boundaries was crossed, or something feels unfair or is blocking your goals.",
      helps: "Take a pause before responding, move the energy through your body (walk, stretch), then name the boundary clearly.",
      prompt: "Which boundary or value of mine was hit — and how can I stand up for it respectfully?",
    },
    surprise: {
      id: "surprise",
      label: "Surprise",
      nuances: ["Amazed", "Curious", "Shocked", "Awed", "Disoriented", "Impressed"],
      signal: "Something unexpected happened and your mind is reorganizing what it expected.",
      helps: "Give yourself time to take it in before deciding, and notice whether it pulls you toward curiosity or worry.",
      prompt: "What caught me by surprise — and what does it change for me?",
    },
    disgust: {
      id: "disgust",
      label: "Aversion",
      nuances: ["Bothered", "Embarrassed", "Ashamed", "Uncomfortable", "Nauseated", "Judgmental", "Repulsed"],
      signal: "Something goes against your values, your taste or your sense of integrity.",
      helps: "Step back from what bothers you and, if it's shame, talk to yourself as you would to a friend.",
      prompt: "What exactly bothers me about this — and what does it reveal about what I value?",
    },
  },
};

const ES: EmotionWheelCopy = {
  meta: {
    title: "Rueda de las emociones online — ponle nombre a lo que sientes",
    description:
      "Rueda de las emociones gratuita e interactiva: elige la emoción principal, encuentra el sentimiento exacto, mira qué puede señalar y recibe una pregunta para tu diario. Sin registro; todo queda en tu dispositivo.",
    keywords: [
      "rueda de las emociones",
      "rueda de emociones online",
      "nombrar emociones",
      "lista de sentimientos",
      "vocabulario emocional",
      "diario emocional",
    ],
  },
  breadcrumb: "Rueda de las emociones",
  h1: "Rueda de las emociones",
  intro:
    "A veces solo sabemos que estamos “mal” o “bien”. Ponerle un nombre más preciso a lo que sientes ayuda a entender qué está pasando y qué necesitas. Elige una emoción en la rueda y ve afinando hasta encontrar la palabra justa.",
  privacyBadge: "Sin registro · nada sale de tu dispositivo",
  step1: "1. ¿Qué emoción está más cerca de lo que sientes?",
  step2: (core) => `2. Dentro de “${core}”, ¿qué palabra lo describe mejor?`,
  step3: "3. ¿Con qué intensidad?",
  wheelAria: "Rueda de las emociones: elige una emoción principal",
  pickCoreHint: "Toca un color de la rueda para empezar.",
  selectedLabel: "Estás sintiendo",
  signalTitle: "Qué puede estar señalando",
  helpsTitle: "Qué puede ayudar",
  promptTitle: "Pregunta para tu diario",
  intensityLabel: "Intensidad",
  intensityLevels: ["Muy leve", "Leve", "Moderada", "Fuerte", "Muy fuerte"],
  noteLabel: "Una frase sobre el momento (opcional)",
  notePlaceholder: "Ej.: después de la reunión de hoy…",
  save: "Guardar en este dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar texto",
  copied: "Copiado ✓",
  copyText: (feeling, core, intensity) =>
    `Hoy me siento ${feeling.toLowerCase()} (${core.toLowerCase()}), intensidad ${intensity.toLowerCase()}.`,
  reset: "Empezar de nuevo",
  historyTitle: "Tus últimos registros",
  historyEmpty:
    "Aún no hay registros. Cuando guardes un sentimiento, aparecerá aquí.",
  historyPrivacy:
    "Se guarda solo en este navegador (localStorage). Nada se envía a EmotiveCare.",
  clearHistory: "Borrar historial",
  clearConfirm: "¿Borrar todos los registros de este dispositivo?",
  removeEntry: "Quitar",
  topRecent: (feeling, count) =>
    `En tus registros recientes, el sentimiento más frecuente fue “${feeling}” (${count}×).`,
  howTitle: "Cómo usar la rueda de las emociones",
  howSteps: [
    "Haz una pausa de unos segundos y respira. Observa tu cuerpo: ¿tensión, calor, peso, inquietud?",
    "Elige la emoción principal que más se acerque — no tiene que ser perfecta.",
    "Lee los sentimientos específicos y elige el que se sienta más verdadero ahora.",
    "Evalúa la intensidad y, si quieres, escribe la pregunta sugerida en tu diario.",
  ],
  whyTitle: "Por qué ayuda nombrar las emociones",
  whyBody: [
    "La investigación en psicología sobre el “etiquetado afectivo” sugiere que poner en palabras un sentimiento tiende a reducir la intensidad de la reacción y aumentar la sensación de control.",
    "Un vocabulario emocional más rico también facilita hablar con personas de confianza y con tu psicólogo, y ayuda a notar patrones con el paso de las semanas.",
  ],
  allTitle: "Lista de emociones y sentimientos",
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Qué es la rueda de las emociones?",
      answer:
        "Es una herramienta visual que ubica las emociones básicas (como alegría, tristeza, miedo e ira) en el centro y sentimientos más específicos alrededor, para ayudarte a identificar con precisión lo que sientes.",
    },
    {
      question: "¿Necesito crear una cuenta?",
      answer:
        "No. La rueda de las emociones de EmotiveCare es gratuita, funciona sin iniciar sesión y el historial se guarda solo en tu navegador.",
    },
    {
      question: "¿La rueda de las emociones reemplaza la terapia?",
      answer:
        "No. Es un ejercicio de autoconocimiento. Si el malestar es intenso o persistente, busca a un profesional de salud mental.",
    },
  ],
  safetyTitle: "Si se vuelve demasiado",
  safetyBody:
    "Si estás en un malestar intenso o pensando en hacerte daño, comunícate de inmediato con el número de emergencias local o una línea de crisis.",
  ctaTitle: "¿Quieres seguir tus sentimientos a lo largo del tiempo?",
  ctaBody:
    "En el diario de EmotiveCare registras cómo estás, ves patrones y, si quieres, los compartes con tu psicólogo.",
  ctaButton: "Conocer EmotiveCare",
  moreLinks: { resources: "Más recursos", blog: "Blog", faq: "FAQ" },
  footerLink: "Rueda de las emociones",
  emotions: {
    joy: {
      id: "joy",
      label: "Alegría",
      nuances: ["Contento(a)", "Agradecido(a)", "Esperanzado(a)", "Orgulloso(a)", "Entusiasmado(a)", "Aliviado(a)", "Confiado(a)", "Querido(a)"],
      signal: "Algo importante para ti está siendo atendido: conexión, logro, seguridad o sentido.",
      helps: "Saborear el momento unos segundos, agradecer a quien fue parte y anotar qué contribuyó.",
      prompt: "¿Qué hizo bueno este momento — y cómo puedo llevar un poco de eso a otros días?",
    },
    calm: {
      id: "calm",
      label: "Calma",
      nuances: ["Tranquilo(a)", "Seguro(a)", "Acogido(a)", "Presente", "Satisfecho(a)", "Relajado(a)", "En paz", "Equilibrado(a)"],
      signal: "Tu cuerpo y tu mente perciben seguridad y suficiencia en este momento.",
      helps: "Notar dónde aparece la calma en el cuerpo y reconocer qué te ayudó a llegar aquí.",
      prompt: "¿Qué me ayudó a sentir esta calma hoy?",
    },
    sadness: {
      id: "sadness",
      label: "Tristeza",
      nuances: ["Desanimado(a)", "Solo(a)", "Decepcionado(a)", "Nostálgico(a)", "Culpable", "Vacío(a)", "Herido(a)", "Cansado(a)"],
      signal: "Una pérdida, una expectativa frustrada o la falta de algo o alguien que importa.",
      helps: "Ir más despacio, permitirte sentir, buscar compañía de confianza y cuidar lo básico (sueño, comida, agua).",
      prompt: "¿Qué perdí o extraño — y qué necesitaría ahora?",
    },
    fear: {
      id: "fear",
      label: "Miedo",
      nuances: ["Ansioso(a)", "Inseguro(a)", "Preocupado(a)", "Abrumado(a)", "Vulnerable", "Asustado(a)", "Rechazado(a)", "Confundido(a)"],
      signal: "Tu mente intenta protegerte de una amenaza — real o anticipada.",
      helps: "Respirar despacio (exhalación más larga), separar lo que está y no está bajo tu control y dar un pequeño paso concreto.",
      prompt: "¿A qué le tengo miedo exactamente — y cuál es el paso más pequeño que puedo dar hoy?",
    },
    anger: {
      id: "anger",
      label: "Ira",
      nuances: ["Irritado(a)", "Frustrado(a)", "Tratado(a) injustamente", "Impaciente", "Resentido(a)", "Celoso(a)", "Irrespetado(a)", "Furioso(a)"],
      signal: "Se cruzó uno de tus límites o algo parece injusto o bloquea tus objetivos.",
      helps: "Tomarte una pausa antes de responder, mover la energía con el cuerpo (caminar, estirarte) y luego nombrar el límite con claridad.",
      prompt: "¿Qué límite o valor mío fue tocado — y cómo puedo defenderlo con respeto?",
    },
    surprise: {
      id: "surprise",
      label: "Sorpresa",
      nuances: ["Asombrado(a)", "Curioso(a)", "Impactado(a)", "Maravillado(a)", "Desorientado(a)", "Impresionado(a)"],
      signal: "Pasó algo inesperado y tu mente está reorganizando lo que esperaba.",
      helps: "Darte tiempo para asimilar antes de decidir y observar si la sorpresa te lleva a la curiosidad o a la preocupación.",
      prompt: "¿Qué me tomó por sorpresa — y qué cambia eso para mí?",
    },
    disgust: {
      id: "disgust",
      label: "Aversión",
      nuances: ["Incómodo(a)", "Avergonzado(a)", "Apenado(a)", "Molesto(a)", "Asqueado(a)", "Crítico(a)", "Con rechazo"],
      signal: "Algo va en contra de tus valores, tu gusto o tu sentido de integridad.",
      helps: "Tomar distancia de lo que molesta y, si es vergüenza, hablarte como le hablarías a un amigo.",
      prompt: "¿Qué exactamente me molesta de esto — y qué revela sobre lo que valoro?",
    },
  },
};

const COPY: Record<Locale, EmotionWheelCopy> = { "pt-BR": PT, en: EN, es: ES };

export function getEmotionWheelCopy(locale: Locale): EmotionWheelCopy {
  return COPY[locale] ?? PT;
}

export const EMOTION_WHEEL_PATH = "/roda-das-emocoes";
