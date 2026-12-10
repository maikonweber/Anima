import type { Locale } from "@/lib/i18n/config";

/**
 * Autoavaliação de ansiedade (GAD-7) — conteúdo estático.
 * Respostas e resultados ficam só no navegador; nada é enviado ao servidor.
 *
 * GAD-7: Spitzer RL, Kroenke K, Williams JBW, Löwe B. Arch Intern Med. 2006;166:1092-1097.
 * Desenvolvido com bolsa educacional da Pfizer Inc. — não é necessária permissão
 * para reproduzir, traduzir, exibir ou distribuir.
 */

export const ANXIETY_CHECK_PATH = "/teste-de-ansiedade";

export type AnxietyBand = "minimal" | "mild" | "moderate" | "severe";

export const BAND_COLORS: Record<AnxietyBand, string> = {
  minimal: "#4E9E95",
  mild: "#E3A92F",
  moderate: "#E0823F",
  severe: "#C45C4A",
};

/** Faixas padrão do GAD-7 (0–21). */
export function bandForScore(score: number): AnxietyBand {
  if (score >= 15) return "severe";
  if (score >= 10) return "moderate";
  if (score >= 5) return "mild";
  return "minimal";
}

export const MAX_SCORE = 21;
export const RETAKE_DAYS = 14;

export interface BandCopy {
  label: string;
  range: string;
  summary: string;
  nextSteps: string[];
}

export interface AnxietyCheckCopy {
  meta: { title: string; description: string; keywords: string[] };
  breadcrumb: string;
  h1: string;
  intro: string;
  privacyBadge: string;
  notDiagnosis: string;
  question: string;
  items: string[];
  options: string[];
  progress: (answered: number, total: number) => string;
  difficultyQuestion: string;
  difficultyOptions: string[];
  seeResult: string;
  answerAllHint: string;
  resultTitle: string;
  scoreLabel: (score: number, max: number) => string;
  bands: Record<AnxietyBand, BandCopy>;
  nextStepsTitle: string;
  professionalNote: string;
  save: string;
  saved: string;
  copy: string;
  copied: string;
  restart: string;
  copyText: (score: number, band: string, date: string) => string;
  historyTitle: string;
  historyPrivacy: string;
  historyEmpty: string;
  trendUp: (diff: number) => string;
  trendDown: (diff: number) => string;
  trendSame: string;
  retakeHint: (date: string) => string;
  retakeNow: string;
  removeEntry: string;
  clearHistory: string;
  clearConfirm: string;
  links: { resources: string; wheel: string; diary: string };
  aboutTitle: string;
  aboutBody: string[];
  bandsTitle: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  safetyTitle: string;
  safetyBody: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  attribution: string;
  footerLink: string;
}

const PT: AnxietyCheckCopy = {
  meta: {
    title: "Teste de ansiedade (GAD-7) gratuito e anônimo",
    description:
      "Responda às 7 perguntas do GAD-7, questionário validado usado por profissionais de saúde, e veja na hora o nível dos seus sintomas de ansiedade. Grátis, sem cadastro e 100% no seu navegador.",
    keywords: [
      "teste de ansiedade",
      "GAD-7",
      "teste de ansiedade online",
      "escala de ansiedade",
      "sintomas de ansiedade",
      "autoavaliação ansiedade",
      "questionário de ansiedade",
    ],
  },
  breadcrumb: "Teste de ansiedade (GAD-7)",
  h1: "Teste de ansiedade (GAD-7)",
  intro:
    "Sete perguntas rápidas sobre as últimas 2 semanas. O GAD-7 é um questionário validado, usado por médicos e psicólogos no mundo todo para medir a intensidade de sintomas de ansiedade. Leva cerca de 2 minutos.",
  privacyBadge: "Anônimo · sem cadastro · suas respostas não saem do seu dispositivo",
  notDiagnosis:
    "Este teste não é um diagnóstico. Ele ajuda você a observar seus sintomas e a conversar com um profissional de saúde mental.",
  question: "Durante as últimas 2 semanas, com que frequência você foi incomodado(a) pelos problemas abaixo?",
  items: [
    "Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)",
    "Não ser capaz de impedir ou de controlar as preocupações",
    "Preocupar-se muito com diversas coisas",
    "Dificuldade para relaxar",
    "Ficar tão agitado(a) que se torna difícil permanecer sentado(a)",
    "Ficar facilmente aborrecido(a) ou irritado(a)",
    "Sentir medo como se algo horrível fosse acontecer",
  ],
  options: ["Nenhuma vez", "Vários dias", "Mais da metade dos dias", "Quase todos os dias"],
  progress: (a, t) => `${a} de ${t} respondidas`,
  difficultyQuestion:
    "Se você marcou algum desses problemas, quanto eles dificultaram seu trabalho, as tarefas de casa ou a convivência com outras pessoas? (opcional)",
  difficultyOptions: ["Nada difícil", "Um pouco difícil", "Muito difícil", "Extremamente difícil"],
  seeResult: "Ver meu resultado",
  answerAllHint: "Responda às 7 perguntas para ver o resultado.",
  resultTitle: "Seu resultado",
  scoreLabel: (s, m) => `${s} de ${m} pontos`,
  bands: {
    minimal: {
      label: "Ansiedade mínima",
      range: "0–4",
      summary:
        "Seus sintomas de ansiedade nas últimas 2 semanas parecem baixos. Ainda assim, se algo está pesando, vale a pena cuidar disso.",
      nextSteps: [
        "Mantenha o que tem funcionado: sono, movimento, pessoas de confiança.",
        "Registrar como você se sente ajuda a perceber mudanças cedo.",
      ],
    },
    mild: {
      label: "Ansiedade leve",
      range: "5–9",
      summary:
        "Há sinais leves de ansiedade. É comum em fases de mais pressão — e é um bom momento para cuidar disso antes que cresça.",
      nextSteps: [
        "Experimente pausas curtas de respiração ao longo do dia.",
        "Anote o que dispara a preocupação: padrões ficam mais claros no papel.",
        "Refaça o teste em 2 semanas para ver como está evoluindo.",
      ],
    },
    moderate: {
      label: "Ansiedade moderada",
      range: "10–14",
      summary:
        "Seus sintomas estão em um nível que costuma atrapalhar o dia a dia. Pontuações a partir de 10 são o ponto em que profissionais geralmente recomendam uma avaliação.",
      nextSteps: [
        "Considere conversar com um(a) psicólogo(a) ou médico(a) — leve este resultado.",
        "Use técnicas de respiração e aterramento nos momentos mais intensos.",
        "Fale com alguém de confiança sobre como você tem se sentido.",
      ],
    },
    severe: {
      label: "Ansiedade grave",
      range: "15–21",
      summary:
        "Seus sintomas estão intensos. Você não precisa lidar com isso sozinho(a): procurar ajuda profissional é o passo mais importante agora.",
      nextSteps: [
        "Procure um(a) psicólogo(a), psiquiatra ou a UBS/CAPS mais próxima.",
        "Se sentir que não vai dar conta, ligue 188 (CVV, 24h, gratuito).",
        "Enquanto isso, a respiração guiada pode ajudar a atravessar os picos.",
      ],
    },
  },
  nextStepsTitle: "O que pode ajudar agora",
  professionalNote:
    "Só um profissional de saúde pode fazer um diagnóstico. Este resultado é um ponto de partida para a conversa.",
  save: "Guardar neste dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar resultado",
  copied: "Copiado ✓",
  restart: "Refazer o teste",
  copyText: (s, b, d) => `Teste de ansiedade GAD-7 (${d}): ${s}/21 — ${b}. Feito em emotivecare.com.br/teste-de-ansiedade`,
  historyTitle: "Seu histórico (só neste dispositivo)",
  historyPrivacy:
    "Os resultados ficam guardados apenas no seu navegador. Nada é enviado para nossos servidores.",
  historyEmpty: "Nenhum resultado guardado ainda. Guarde para acompanhar sua evolução a cada 2 semanas.",
  trendUp: (d) => `+${d} pts em relação ao anterior`,
  trendDown: (d) => `−${d} pts em relação ao anterior`,
  trendSame: "igual ao anterior",
  retakeHint: (d) => `Sugestão: refaça o teste a partir de ${d} (o GAD-7 olha para as últimas 2 semanas).`,
  retakeNow: "Já se passaram 2 semanas desde o último resultado — que tal refazer o teste?",
  removeEntry: "Remover",
  clearHistory: "Apagar histórico",
  clearConfirm: "Apagar todos os resultados guardados neste dispositivo?",
  links: {
    resources: "Recursos de apoio e saúde mental",
    wheel: "Nomear o que estou sentindo (roda das emoções)",
    diary: "Começar um diário emocional",
  },
  aboutTitle: "O que é o GAD-7?",
  aboutBody: [
    "O GAD-7 (Generalized Anxiety Disorder-7) é um questionário de 7 perguntas criado em 2006 por pesquisadores da Universidade de Columbia e da Universidade de Indiana. Ele é usado no mundo inteiro, inclusive no Brasil, para rastrear e acompanhar sintomas de ansiedade.",
    "Cada resposta vale de 0 a 3 pontos, somando de 0 a 21. Quanto maior a pontuação, mais intensos os sintomas nas últimas 2 semanas. Por isso ele também é útil para acompanhar a evolução ao longo do tempo — por exemplo, durante uma terapia.",
  ],
  bandsTitle: "Como interpretar a pontuação",
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "O teste de ansiedade GAD-7 é confiável?",
      answer:
        "Sim. O GAD-7 é um dos instrumentos de rastreio de ansiedade mais estudados e validados, inclusive em português. Ainda assim, ele é um rastreio — não substitui a avaliação de um profissional de saúde.",
    },
    {
      question: "Minhas respostas são enviadas para algum lugar?",
      answer:
        "Não. O cálculo é feito no seu navegador. Se você escolher guardar o resultado, ele fica salvo apenas neste dispositivo e pode ser apagado a qualquer momento.",
    },
    {
      question: "Com que frequência posso refazer o teste?",
      answer:
        "Como as perguntas se referem às últimas 2 semanas, o ideal é refazer a cada 2 semanas. Assim você compara períodos diferentes e percebe se os sintomas estão melhorando.",
    },
    {
      question: "Tirei uma pontuação alta. O que faço?",
      answer:
        "Pontuações a partir de 10 indicam que vale procurar um(a) psicólogo(a) ou médico(a). Leve o resultado para a consulta. Se você estiver em sofrimento intenso ou pensando em se machucar, ligue 188 (CVV) ou 192 (SAMU).",
    },
  ],
  safetyTitle: "Precisa de ajuda agora?",
  safetyBody:
    "Se você está em sofrimento intenso ou pensando em se machucar, ligue 188 (CVV, 24h, gratuito) ou 192 (SAMU). Em perigo imediato, procure o pronto-socorro mais próximo.",
  ctaTitle: "Acompanhe sua ansiedade no dia a dia",
  ctaBody:
    "No Emotive Care você registra como se sente, percebe padrões ao longo das semanas e pode compartilhar o histórico com seu psicólogo.",
  ctaButton: "Conhecer o Emotive Care",
  attribution:
    "GAD-7 © Spitzer, Williams, Kroenke e colaboradores, desenvolvido com bolsa educacional da Pfizer Inc. Reprodução livre.",
  footerLink: "Teste de ansiedade",
};

const EN: AnxietyCheckCopy = {
  meta: {
    title: "Free, anonymous anxiety test (GAD-7)",
    description:
      "Answer the 7 questions of the GAD-7, a validated questionnaire used by health professionals, and instantly see the level of your anxiety symptoms. Free, no sign-up, runs 100% in your browser.",
    keywords: ["anxiety test", "GAD-7", "online anxiety test", "anxiety scale", "anxiety symptoms", "anxiety self-assessment"],
  },
  breadcrumb: "Anxiety test (GAD-7)",
  h1: "Anxiety test (GAD-7)",
  intro:
    "Seven quick questions about the last 2 weeks. The GAD-7 is a validated questionnaire used by doctors and psychologists worldwide to measure the intensity of anxiety symptoms. It takes about 2 minutes.",
  privacyBadge: "Anonymous · no sign-up · your answers never leave your device",
  notDiagnosis:
    "This test is not a diagnosis. It helps you notice your symptoms and talk to a mental health professional.",
  question: "Over the last 2 weeks, how often have you been bothered by the following problems?",
  items: [
    "Feeling nervous, anxious, or on edge",
    "Not being able to stop or control worrying",
    "Worrying too much about different things",
    "Trouble relaxing",
    "Being so restless that it is hard to sit still",
    "Becoming easily annoyed or irritable",
    "Feeling afraid, as if something awful might happen",
  ],
  options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  progress: (a, t) => `${a} of ${t} answered`,
  difficultyQuestion:
    "If you checked any problems, how difficult have they made it for you to do your work, take care of things at home, or get along with other people? (optional)",
  difficultyOptions: ["Not difficult at all", "Somewhat difficult", "Very difficult", "Extremely difficult"],
  seeResult: "See my result",
  answerAllHint: "Answer all 7 questions to see your result.",
  resultTitle: "Your result",
  scoreLabel: (s, m) => `${s} of ${m} points`,
  bands: {
    minimal: {
      label: "Minimal anxiety",
      range: "0–4",
      summary:
        "Your anxiety symptoms over the last 2 weeks seem low. Still, if something is weighing on you, it is worth looking after it.",
      nextSteps: [
        "Keep what has been working: sleep, movement, people you trust.",
        "Tracking how you feel helps you notice changes early.",
      ],
    },
    mild: {
      label: "Mild anxiety",
      range: "5–9",
      summary:
        "There are mild signs of anxiety. This is common in high-pressure periods — and a good moment to take care of it before it grows.",
      nextSteps: [
        "Try short breathing breaks during the day.",
        "Write down what triggers the worry: patterns get clearer on paper.",
        "Retake the test in 2 weeks to see how it evolves.",
      ],
    },
    moderate: {
      label: "Moderate anxiety",
      range: "10–14",
      summary:
        "Your symptoms are at a level that usually gets in the way of daily life. Scores of 10 or more are where professionals usually recommend an assessment.",
      nextSteps: [
        "Consider talking to a psychologist or doctor — bring this result.",
        "Use breathing and grounding techniques in the most intense moments.",
        "Talk to someone you trust about how you have been feeling.",
      ],
    },
    severe: {
      label: "Severe anxiety",
      range: "15–21",
      summary:
        "Your symptoms are intense. You don't have to deal with this alone: seeking professional help is the most important step right now.",
      nextSteps: [
        "Reach out to a psychologist, psychiatrist or your local health service.",
        "If you feel you can't cope, contact a crisis line in your country (in Brazil: 188, CVV).",
        "Meanwhile, guided breathing can help you get through the peaks.",
      ],
    },
  },
  nextStepsTitle: "What may help now",
  professionalNote:
    "Only a health professional can make a diagnosis. This result is a starting point for that conversation.",
  save: "Save on this device",
  saved: "Saved ✓",
  copy: "Copy result",
  copied: "Copied ✓",
  restart: "Retake the test",
  copyText: (s, b, d) => `GAD-7 anxiety test (${d}): ${s}/21 — ${b}. Taken at emotivecare.com.br/en/teste-de-ansiedade`,
  historyTitle: "Your history (this device only)",
  historyPrivacy: "Results are stored only in your browser. Nothing is sent to our servers.",
  historyEmpty: "No saved results yet. Save them to track how you are doing every 2 weeks.",
  trendUp: (d) => `+${d} pts vs. previous`,
  trendDown: (d) => `−${d} pts vs. previous`,
  trendSame: "same as previous",
  retakeHint: (d) => `Suggestion: retake the test from ${d} (the GAD-7 looks at the last 2 weeks).`,
  retakeNow: "It's been 2 weeks since your last result — how about retaking the test?",
  removeEntry: "Remove",
  clearHistory: "Clear history",
  clearConfirm: "Delete all results saved on this device?",
  links: {
    resources: "Support and mental health resources",
    wheel: "Name what I'm feeling (emotion wheel)",
    diary: "Start an emotional diary",
  },
  aboutTitle: "What is the GAD-7?",
  aboutBody: [
    "The GAD-7 (Generalized Anxiety Disorder-7) is a 7-question questionnaire created in 2006 by researchers at Columbia University and Indiana University. It is used worldwide to screen for and monitor anxiety symptoms.",
    "Each answer is worth 0 to 3 points, adding up to 0–21. The higher the score, the more intense the symptoms over the last 2 weeks — which also makes it useful for tracking progress over time, for example during therapy.",
  ],
  bandsTitle: "How to read the score",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Is the GAD-7 anxiety test reliable?",
      answer:
        "Yes. The GAD-7 is one of the most studied and validated anxiety screening tools. Still, it is a screening — it does not replace an assessment by a health professional.",
    },
    {
      question: "Are my answers sent anywhere?",
      answer:
        "No. The score is calculated in your browser. If you choose to save a result, it is stored only on this device and can be deleted at any time.",
    },
    {
      question: "How often can I retake the test?",
      answer:
        "Since the questions refer to the last 2 weeks, retaking it every 2 weeks works best. That way you compare different periods and see whether symptoms are improving.",
    },
    {
      question: "I got a high score. What should I do?",
      answer:
        "Scores of 10 or more suggest it is worth seeing a psychologist or doctor. Bring your result to the appointment. If you are in intense distress or thinking about hurting yourself, contact your local emergency number or a crisis line.",
    },
  ],
  safetyTitle: "Need help right now?",
  safetyBody:
    "If you are in intense distress or thinking about hurting yourself, contact your local emergency number or a crisis line. In Brazil: 188 (CVV, 24/7, free) or 192 (SAMU).",
  ctaTitle: "Track your anxiety day to day",
  ctaBody:
    "With Emotive Care you log how you feel, spot patterns over the weeks and can share your history with your psychologist.",
  ctaButton: "Discover Emotive Care",
  attribution:
    "GAD-7 © Spitzer, Williams, Kroenke and colleagues, developed with an educational grant from Pfizer Inc. No permission required to reproduce.",
  footerLink: "Anxiety test",
};

const ES: AnxietyCheckCopy = {
  meta: {
    title: "Test de ansiedad (GAD-7) gratuito y anónimo",
    description:
      "Responde las 7 preguntas del GAD-7, cuestionario validado usado por profesionales de la salud, y ve al instante el nivel de tus síntomas de ansiedad. Gratis, sin registro y 100% en tu navegador.",
    keywords: ["test de ansiedad", "GAD-7", "test de ansiedad online", "escala de ansiedad", "síntomas de ansiedad", "autoevaluación ansiedad"],
  },
  breadcrumb: "Test de ansiedad (GAD-7)",
  h1: "Test de ansiedad (GAD-7)",
  intro:
    "Siete preguntas rápidas sobre las últimas 2 semanas. El GAD-7 es un cuestionario validado que usan médicos y psicólogos en todo el mundo para medir la intensidad de los síntomas de ansiedad. Toma unos 2 minutos.",
  privacyBadge: "Anónimo · sin registro · tus respuestas no salen de tu dispositivo",
  notDiagnosis:
    "Este test no es un diagnóstico. Te ayuda a observar tus síntomas y a conversar con un profesional de salud mental.",
  question: "Durante las últimas 2 semanas, ¿con qué frecuencia te han molestado los siguientes problemas?",
  items: [
    "Sentirte nervioso(a), ansioso(a) o con los nervios de punta",
    "No poder dejar de preocuparte o no poder controlar la preocupación",
    "Preocuparte demasiado por diferentes cosas",
    "Dificultad para relajarte",
    "Estar tan inquieto(a) que es difícil permanecer sentado(a)",
    "Molestarte o irritarte fácilmente",
    "Sentir miedo, como si algo terrible fuera a pasar",
  ],
  options: ["Ningún día", "Varios días", "Más de la mitad de los días", "Casi todos los días"],
  progress: (a, t) => `${a} de ${t} respondidas`,
  difficultyQuestion:
    "Si marcaste algún problema, ¿qué tan difícil te ha resultado hacer tu trabajo, ocuparte de la casa o llevarte bien con otras personas? (opcional)",
  difficultyOptions: ["Nada difícil", "Un poco difícil", "Muy difícil", "Extremadamente difícil"],
  seeResult: "Ver mi resultado",
  answerAllHint: "Responde las 7 preguntas para ver el resultado.",
  resultTitle: "Tu resultado",
  scoreLabel: (s, m) => `${s} de ${m} puntos`,
  bands: {
    minimal: {
      label: "Ansiedad mínima",
      range: "0–4",
      summary:
        "Tus síntomas de ansiedad en las últimas 2 semanas parecen bajos. Aun así, si algo te pesa, vale la pena cuidarlo.",
      nextSteps: [
        "Mantén lo que te ha funcionado: sueño, movimiento, personas de confianza.",
        "Registrar cómo te sientes ayuda a notar cambios a tiempo.",
      ],
    },
    mild: {
      label: "Ansiedad leve",
      range: "5–9",
      summary:
        "Hay señales leves de ansiedad. Es común en épocas de más presión — y es un buen momento para cuidarte antes de que crezca.",
      nextSteps: [
        "Prueba pausas cortas de respiración durante el día.",
        "Anota lo que dispara la preocupación: los patrones se ven más claros en papel.",
        "Repite el test en 2 semanas para ver cómo evoluciona.",
      ],
    },
    moderate: {
      label: "Ansiedad moderada",
      range: "10–14",
      summary:
        "Tus síntomas están en un nivel que suele afectar el día a día. A partir de 10 puntos, los profesionales generalmente recomiendan una evaluación.",
      nextSteps: [
        "Considera hablar con un(a) psicólogo(a) o médico(a) — lleva este resultado.",
        "Usa técnicas de respiración y grounding en los momentos más intensos.",
        "Habla con alguien de confianza sobre cómo te has sentido.",
      ],
    },
    severe: {
      label: "Ansiedad grave",
      range: "15–21",
      summary:
        "Tus síntomas son intensos. No tienes que enfrentarlo solo(a): buscar ayuda profesional es el paso más importante ahora.",
      nextSteps: [
        "Busca un(a) psicólogo(a), psiquiatra o el servicio de salud más cercano.",
        "Si sientes que no puedes más, contacta una línea de crisis de tu país (en Brasil: 188, CVV).",
        "Mientras tanto, la respiración guiada puede ayudarte a atravesar los picos.",
      ],
    },
  },
  nextStepsTitle: "Lo que puede ayudar ahora",
  professionalNote:
    "Solo un profesional de la salud puede hacer un diagnóstico. Este resultado es un punto de partida para esa conversación.",
  save: "Guardar en este dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar resultado",
  copied: "Copiado ✓",
  restart: "Repetir el test",
  copyText: (s, b, d) => `Test de ansiedad GAD-7 (${d}): ${s}/21 — ${b}. Hecho en emotivecare.com.br/es/teste-de-ansiedade`,
  historyTitle: "Tu historial (solo en este dispositivo)",
  historyPrivacy: "Los resultados se guardan solo en tu navegador. Nada se envía a nuestros servidores.",
  historyEmpty: "Aún no hay resultados guardados. Guárdalos para seguir tu evolución cada 2 semanas.",
  trendUp: (d) => `+${d} pts respecto al anterior`,
  trendDown: (d) => `−${d} pts respecto al anterior`,
  trendSame: "igual al anterior",
  retakeHint: (d) => `Sugerencia: repite el test a partir del ${d} (el GAD-7 mira las últimas 2 semanas).`,
  retakeNow: "Ya pasaron 2 semanas desde tu último resultado — ¿repites el test?",
  removeEntry: "Eliminar",
  clearHistory: "Borrar historial",
  clearConfirm: "¿Borrar todos los resultados guardados en este dispositivo?",
  links: {
    resources: "Recursos de apoyo y salud mental",
    wheel: "Nombrar lo que siento (rueda de las emociones)",
    diary: "Empezar un diario emocional",
  },
  aboutTitle: "¿Qué es el GAD-7?",
  aboutBody: [
    "El GAD-7 (Generalized Anxiety Disorder-7) es un cuestionario de 7 preguntas creado en 2006 por investigadores de la Universidad de Columbia y la Universidad de Indiana. Se usa en todo el mundo para detectar y seguir síntomas de ansiedad.",
    "Cada respuesta vale de 0 a 3 puntos, sumando de 0 a 21. Cuanto mayor la puntuación, más intensos los síntomas en las últimas 2 semanas — por eso también es útil para seguir la evolución, por ejemplo durante una terapia.",
  ],
  bandsTitle: "Cómo interpretar la puntuación",
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿El test de ansiedad GAD-7 es confiable?",
      answer:
        "Sí. El GAD-7 es uno de los instrumentos de detección de ansiedad más estudiados y validados, también en español. Aun así, es un cribado — no reemplaza la evaluación de un profesional de la salud.",
    },
    {
      question: "¿Mis respuestas se envían a algún lugar?",
      answer:
        "No. El cálculo se hace en tu navegador. Si eliges guardar el resultado, queda solo en este dispositivo y puedes borrarlo cuando quieras.",
    },
    {
      question: "¿Cada cuánto puedo repetir el test?",
      answer:
        "Como las preguntas se refieren a las últimas 2 semanas, lo ideal es repetirlo cada 2 semanas. Así comparas periodos distintos y ves si los síntomas mejoran.",
    },
    {
      question: "Obtuve una puntuación alta. ¿Qué hago?",
      answer:
        "A partir de 10 puntos vale la pena buscar un(a) psicólogo(a) o médico(a). Lleva el resultado a la consulta. Si estás en sufrimiento intenso o pensando en hacerte daño, contacta el número de emergencias o una línea de crisis de tu país.",
    },
  ],
  safetyTitle: "¿Necesitas ayuda ahora?",
  safetyBody:
    "Si estás en sufrimiento intenso o pensando en hacerte daño, contacta el número de emergencias o una línea de crisis de tu país. En Brasil: 188 (CVV, 24h, gratuito) o 192 (SAMU).",
  ctaTitle: "Acompaña tu ansiedad en el día a día",
  ctaBody:
    "Con Emotive Care registras cómo te sientes, notas patrones a lo largo de las semanas y puedes compartir tu historial con tu psicólogo.",
  ctaButton: "Conocer Emotive Care",
  attribution:
    "GAD-7 © Spitzer, Williams, Kroenke y colaboradores, desarrollado con una beca educativa de Pfizer Inc. Reproducción libre.",
  footerLink: "Test de ansiedad",
};

const COPY: Record<Locale, AnxietyCheckCopy> = { "pt-BR": PT, en: EN, es: ES };

export function getAnxietyCheckCopy(locale: Locale): AnxietyCheckCopy {
  return COPY[locale] ?? PT;
}

export const BAND_ORDER: AnxietyBand[] = ["minimal", "mild", "moderate", "severe"];
