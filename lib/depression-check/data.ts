import type { Locale } from "@/lib/i18n/config";

/**
 * Autoavaliação de humor/depressão (PHQ-9) — conteúdo estático.
 * Respostas e resultados ficam só no navegador; nada é enviado ao servidor.
 *
 * PHQ-9: Kroenke K, Spitzer RL, Williams JBW. J Gen Intern Med. 2001;16:606-613.
 * Desenvolvido com bolsa educacional da Pfizer Inc. — não é necessária permissão
 * para reproduzir, traduzir, exibir ou distribuir.
 *
 * Segurança: a pergunta 9 (pensamentos de morte/autolesão) dispara, com qualquer
 * resposta diferente de "Nenhuma vez", um aviso de apoio imediato (CVV 188 / SAMU 192),
 * independentemente da pontuação total. A resposta individual nunca é guardada.
 */

export const DEPRESSION_CHECK_PATH = "/teste-de-depressao";

export type DepressionBand = "minimal" | "mild" | "moderate" | "modSevere" | "severe";

export const BAND_ORDER: DepressionBand[] = ["minimal", "mild", "moderate", "modSevere", "severe"];

export const BAND_COLORS: Record<DepressionBand, string> = {
  minimal: "#4E9E95",
  mild: "#E3A92F",
  moderate: "#E0823F",
  modSevere: "#D06B45",
  severe: "#C45C4A",
};

/** Faixas padrão do PHQ-9 (0–27). */
export function bandForScore(score: number): DepressionBand {
  if (score >= 20) return "severe";
  if (score >= 15) return "modSevere";
  if (score >= 10) return "moderate";
  if (score >= 5) return "mild";
  return "minimal";
}

/** Limites inferiores de cada faixa (para desenhar a régua). */
export const BAND_STARTS: Record<DepressionBand, number> = {
  minimal: 0,
  mild: 5,
  moderate: 10,
  modSevere: 15,
  severe: 20,
};

export const MAX_SCORE = 27;
export const RETAKE_DAYS = 14;
/** Índice (0-based) da pergunta sobre pensamentos de morte/autolesão. */
export const SAFETY_ITEM_INDEX = 8;

export interface BandCopy {
  label: string;
  range: string;
  summary: string;
  nextSteps: string[];
}

export interface DepressionCheckCopy {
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
  bands: Record<DepressionBand, BandCopy>;
  nextStepsTitle: string;
  professionalNote: string;
  safetyAlertTitle: string;
  safetyAlertBody: string;
  safetyAlertCall: string;
  safetyInline: string;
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
  links: { resources: string; anxiety: string; wheel: string; diary: string };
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

const PT: DepressionCheckCopy = {
  meta: {
    title: "Teste de depressão (PHQ-9) gratuito e anônimo",
    description:
      "Responda às 9 perguntas do PHQ-9, questionário validado usado por médicos e psicólogos, e veja na hora a intensidade dos seus sintomas depressivos. Grátis, sem cadastro e 100% no seu navegador.",
    keywords: [
      "teste de depressão",
      "PHQ-9",
      "teste de depressão online",
      "escala de depressão",
      "sintomas de depressão",
      "autoavaliação depressão",
      "questionário de depressão",
    ],
  },
  breadcrumb: "Teste de depressão (PHQ-9)",
  h1: "Teste de depressão (PHQ-9)",
  intro:
    "Nove perguntas rápidas sobre as últimas 2 semanas. O PHQ-9 é um questionário validado, usado por médicos e psicólogos no mundo todo (inclusive no SUS) para rastrear e acompanhar sintomas de depressão. Leva cerca de 3 minutos.",
  privacyBadge: "Anônimo · sem cadastro · suas respostas não saem do seu dispositivo",
  notDiagnosis:
    "Este teste não é um diagnóstico. Ele ajuda você a observar seus sintomas e a conversar com um profissional de saúde mental.",
  question:
    "Durante as últimas 2 semanas, com que frequência você foi incomodado(a) por qualquer um dos problemas abaixo?",
  items: [
    "Pouco interesse ou pouco prazer em fazer as coisas",
    "Se sentir “para baixo”, deprimido(a) ou sem perspectiva",
    "Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume",
    "Se sentir cansado(a) ou com pouca energia",
    "Falta de apetite ou comer demais",
    "Se sentir mal consigo mesmo(a) — ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo(a)",
    "Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão",
    "Lentidão para se movimentar ou falar, a ponto de outras pessoas perceberem — ou o oposto: estar tão agitado(a) ou inquieto(a) que você fica andando de um lado para o outro muito mais do que de costume",
    "Pensar em se ferir de alguma maneira ou que seria melhor estar morto(a)",
  ],
  options: ["Nenhuma vez", "Vários dias", "Mais da metade dos dias", "Quase todos os dias"],
  progress: (a, t) => `${a} de ${t} respondidas`,
  difficultyQuestion:
    "Se você marcou algum desses problemas, quanto eles dificultaram seu trabalho, as tarefas de casa ou a convivência com outras pessoas? (opcional)",
  difficultyOptions: ["Nada difícil", "Um pouco difícil", "Muito difícil", "Extremamente difícil"],
  seeResult: "Ver meu resultado",
  answerAllHint: "Responda às 9 perguntas para ver o resultado.",
  resultTitle: "Seu resultado",
  scoreLabel: (s, m) => `${s} de ${m} pontos`,
  bands: {
    minimal: {
      label: "Sintomas mínimos",
      range: "0–4",
      summary:
        "Seus sintomas depressivos nas últimas 2 semanas parecem baixos. Ainda assim, se algo está pesando, vale a pena cuidar disso.",
      nextSteps: [
        "Mantenha o que tem funcionado: sono, movimento, pessoas de confiança.",
        "Registrar como você se sente ajuda a perceber mudanças cedo.",
      ],
    },
    mild: {
      label: "Sintomas leves",
      range: "5–9",
      summary:
        "Há sinais leves de humor deprimido. Pode ser uma fase mais difícil — e é um bom momento para cuidar de si antes que cresça.",
      nextSteps: [
        "Inclua pequenas atividades prazerosas ou com sentido no seu dia, mesmo curtas.",
        "Anote como você se sente: padrões ficam mais claros no papel.",
        "Refaça o teste em 2 semanas para ver como está evoluindo.",
      ],
    },
    moderate: {
      label: "Sintomas moderados",
      range: "10–14",
      summary:
        "Seus sintomas estão em um nível que costuma atrapalhar o dia a dia. Pontuações a partir de 10 são o ponto em que profissionais geralmente recomendam uma avaliação.",
      nextSteps: [
        "Considere conversar com um(a) psicólogo(a) ou médico(a) — leve este resultado.",
        "Fale com alguém de confiança sobre como você tem se sentido.",
        "Cuide do básico: horários de sono, alimentação e um pouco de movimento.",
      ],
    },
    modSevere: {
      label: "Sintomas moderadamente graves",
      range: "15–19",
      summary:
        "Seus sintomas estão intensos e provavelmente pesando bastante. Procurar ajuda profissional é muito recomendado — você não precisa passar por isso sozinho(a).",
      nextSteps: [
        "Procure um(a) psicólogo(a), psiquiatra ou a UBS/CAPS mais próxima.",
        "Conte a alguém próximo como você está e peça companhia.",
        "Se sentir que não vai dar conta, ligue 188 (CVV, 24h, gratuito).",
      ],
    },
    severe: {
      label: "Sintomas graves",
      range: "20–27",
      summary:
        "Seus sintomas estão muito intensos. Procurar ajuda profissional é o passo mais importante agora — tratamento funciona e você merece apoio.",
      nextSteps: [
        "Procure um(a) psiquiatra, psicólogo(a) ou a UBS/CAPS o quanto antes.",
        "Se estiver em sofrimento intenso, ligue 188 (CVV, 24h, gratuito) ou 192 (SAMU).",
        "Não fique sozinho(a): peça a alguém de confiança que esteja com você.",
      ],
    },
  },
  nextStepsTitle: "O que pode ajudar agora",
  professionalNote:
    "Só um profissional de saúde pode fazer um diagnóstico. Este resultado é um ponto de partida para a conversa.",
  safetyAlertTitle: "Você não está sozinho(a)",
  safetyAlertBody:
    "Você indicou que teve pensamentos de se ferir ou de que seria melhor estar morto(a). Isso merece cuidado agora, independentemente da pontuação. Converse hoje com alguém: o CVV atende 24h, de graça e com sigilo, pelo 188 ou pelo chat em cvv.org.br. Em perigo imediato, ligue 192 (SAMU) ou vá ao pronto-socorro mais próximo.",
  safetyAlertCall: "Ligar 188 (CVV)",
  safetyInline:
    "Obrigado por responder com sinceridade. Se esses pensamentos estiverem fortes agora, ligue 188 (CVV, 24h, gratuito) ou 192 (SAMU).",
  save: "Guardar neste dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar resultado",
  copied: "Copiado ✓",
  restart: "Refazer o teste",
  copyText: (s, b, d) =>
    `Teste de depressão PHQ-9 (${d}): ${s}/27 — ${b}. Feito em emotivecare.com.br/teste-de-depressao`,
  historyTitle: "Seu histórico (só neste dispositivo)",
  historyPrivacy:
    "Só a pontuação total fica guardada, apenas no seu navegador. Nada é enviado para nossos servidores.",
  historyEmpty: "Nenhum resultado guardado ainda. Guarde para acompanhar sua evolução a cada 2 semanas.",
  trendUp: (d) => `+${d} pts em relação ao anterior`,
  trendDown: (d) => `−${d} pts em relação ao anterior`,
  trendSame: "igual ao anterior",
  retakeHint: (d) => `Sugestão: refaça o teste a partir de ${d} (o PHQ-9 olha para as últimas 2 semanas).`,
  retakeNow: "Já se passaram 2 semanas desde o último resultado — que tal refazer o teste?",
  removeEntry: "Remover",
  clearHistory: "Apagar histórico",
  clearConfirm: "Apagar todos os resultados guardados neste dispositivo?",
  links: {
    resources: "Recursos de apoio e saúde mental",
    anxiety: "Teste de ansiedade (GAD-7)",
    wheel: "Nomear o que estou sentindo (roda das emoções)",
    diary: "Começar um diário emocional",
  },
  aboutTitle: "O que é o PHQ-9?",
  aboutBody: [
    "O PHQ-9 (Patient Health Questionnaire-9) é um questionário de 9 perguntas criado em 2001 a partir dos critérios de depressão do DSM. É um dos instrumentos mais usados no mundo — e validado em português do Brasil — para rastrear e acompanhar sintomas depressivos em consultórios, na atenção básica e em pesquisas.",
    "Cada resposta vale de 0 a 3 pontos, somando de 0 a 27. Quanto maior a pontuação, mais intensos os sintomas nas últimas 2 semanas. Por isso ele também é útil para acompanhar a evolução ao longo do tempo — por exemplo, durante uma terapia ou tratamento.",
    "A pergunta 9 fala sobre pensamentos de morte ou de se ferir. Qualquer resposta diferente de “Nenhuma vez” é um sinal para buscar apoio, mesmo que a pontuação total seja baixa.",
  ],
  bandsTitle: "Como interpretar a pontuação",
  faqTitle: "Perguntas frequentes",
  faq: [
    {
      question: "O teste de depressão PHQ-9 é confiável?",
      answer:
        "Sim. O PHQ-9 é um dos instrumentos de rastreio de depressão mais estudados e validados, inclusive no Brasil. Ainda assim, ele é um rastreio — não substitui a avaliação de um profissional de saúde.",
    },
    {
      question: "Minhas respostas são enviadas para algum lugar?",
      answer:
        "Não. O cálculo é feito no seu navegador. Se você escolher guardar o resultado, só a pontuação total fica salva neste dispositivo, e pode ser apagada a qualquer momento.",
    },
    {
      question: "Tristeza é o mesmo que depressão?",
      answer:
        "Não. Tristeza é uma emoção normal diante de perdas e dificuldades. Na depressão, sintomas como desânimo, perda de interesse, alterações de sono e de energia duram a maior parte dos dias por pelo menos 2 semanas e atrapalham a vida. O PHQ-9 ajuda a perceber essa diferença, mas quem confirma é um profissional.",
    },
    {
      question: "Com que frequência posso refazer o teste?",
      answer:
        "Como as perguntas se referem às últimas 2 semanas, o ideal é refazer a cada 2 semanas. Assim você compara períodos e percebe se os sintomas estão melhorando.",
    },
    {
      question: "Tirei uma pontuação alta. O que faço?",
      answer:
        "Pontuações a partir de 10 indicam que vale procurar um(a) psicólogo(a), psiquiatra ou a UBS/CAPS. Leve o resultado para a consulta. Se você estiver pensando em se machucar, ligue 188 (CVV) ou 192 (SAMU) agora.",
    },
  ],
  safetyTitle: "Precisa de ajuda agora?",
  safetyBody:
    "Se você está em sofrimento intenso ou pensando em se machucar, ligue 188 (CVV, 24h, gratuito) ou 192 (SAMU). Em perigo imediato, procure o pronto-socorro mais próximo.",
  ctaTitle: "Acompanhe seu humor no dia a dia",
  ctaBody:
    "No Emotive Care você registra como se sente, percebe padrões ao longo das semanas e pode compartilhar o histórico com seu psicólogo.",
  ctaButton: "Conhecer o Emotive Care",
  attribution:
    "PHQ-9 © Kroenke, Spitzer, Williams e colaboradores, desenvolvido com bolsa educacional da Pfizer Inc. Reprodução livre.",
  footerLink: "Teste de depressão",
};

const EN: DepressionCheckCopy = {
  meta: {
    title: "Free, anonymous depression test (PHQ-9)",
    description:
      "Answer the 9 questions of the PHQ-9, a validated questionnaire used by doctors and psychologists, and instantly see how intense your depressive symptoms are. Free, no sign-up, runs 100% in your browser.",
    keywords: [
      "depression test",
      "PHQ-9",
      "online depression test",
      "depression scale",
      "depression symptoms",
      "depression self-assessment",
      "depression questionnaire",
    ],
  },
  breadcrumb: "Depression test (PHQ-9)",
  h1: "Depression test (PHQ-9)",
  intro:
    "Nine quick questions about the last 2 weeks. The PHQ-9 is a validated questionnaire used by doctors and psychologists worldwide to screen for and track symptoms of depression. It takes about 3 minutes.",
  privacyBadge: "Anonymous · no sign-up · your answers never leave your device",
  notDiagnosis:
    "This test is not a diagnosis. It helps you notice your symptoms and talk to a mental health professional.",
  question: "Over the last 2 weeks, how often have you been bothered by any of the following problems?",
  items: [
    "Little interest or pleasure in doing things",
    "Feeling down, depressed, or hopeless",
    "Trouble falling or staying asleep, or sleeping too much",
    "Feeling tired or having little energy",
    "Poor appetite or overeating",
    "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
    "Trouble concentrating on things, such as reading the newspaper or watching television",
    "Moving or speaking so slowly that other people could have noticed — or the opposite: being so fidgety or restless that you have been moving around a lot more than usual",
    "Thoughts that you would be better off dead, or of hurting yourself in some way",
  ],
  options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
  progress: (a, t) => `${a} of ${t} answered`,
  difficultyQuestion:
    "If you checked off any problems, how difficult have they made it for you to do your work, take care of things at home, or get along with other people? (optional)",
  difficultyOptions: ["Not difficult at all", "Somewhat difficult", "Very difficult", "Extremely difficult"],
  seeResult: "See my result",
  answerAllHint: "Answer all 9 questions to see your result.",
  resultTitle: "Your result",
  scoreLabel: (s, m) => `${s} of ${m} points`,
  bands: {
    minimal: {
      label: "Minimal symptoms",
      range: "0–4",
      summary:
        "Your depressive symptoms over the last 2 weeks look low. Still, if something is weighing on you, it is worth taking care of it.",
      nextSteps: [
        "Keep doing what works: sleep, movement, people you trust.",
        "Tracking how you feel helps you notice changes early.",
      ],
    },
    mild: {
      label: "Mild symptoms",
      range: "5–9",
      summary:
        "There are mild signs of low mood. It may be a harder phase — and a good moment to look after yourself before it grows.",
      nextSteps: [
        "Add small enjoyable or meaningful activities to your day, even short ones.",
        "Write down how you feel: patterns become clearer on paper.",
        "Retake the test in 2 weeks to see how things evolve.",
      ],
    },
    moderate: {
      label: "Moderate symptoms",
      range: "10–14",
      summary:
        "Your symptoms are at a level that usually gets in the way of daily life. Scores of 10 or more are where professionals usually recommend an assessment.",
      nextSteps: [
        "Consider talking to a psychologist or doctor — bring this result.",
        "Tell someone you trust how you have been feeling.",
        "Look after the basics: sleep schedule, meals and some movement.",
      ],
    },
    modSevere: {
      label: "Moderately severe symptoms",
      range: "15–19",
      summary:
        "Your symptoms are intense and probably weighing on you a lot. Seeking professional help is strongly recommended — you don't have to go through this alone.",
      nextSteps: [
        "Reach out to a psychologist, psychiatrist or your local health service.",
        "Tell someone close how you are and ask them to be with you.",
        "If you feel you can't cope, contact a crisis line in your country (in Brazil: 188, CVV).",
      ],
    },
    severe: {
      label: "Severe symptoms",
      range: "20–27",
      summary:
        "Your symptoms are very intense. Getting professional help is the most important step now — treatment works and you deserve support.",
      nextSteps: [
        "See a psychiatrist, psychologist or your local health service as soon as possible.",
        "If you are in intense distress, contact your local emergency number or a crisis line.",
        "Don't stay alone: ask someone you trust to be with you.",
      ],
    },
  },
  nextStepsTitle: "What can help right now",
  professionalNote:
    "Only a health professional can make a diagnosis. This result is a starting point for that conversation.",
  safetyAlertTitle: "You are not alone",
  safetyAlertBody:
    "You indicated having thoughts of hurting yourself or that you would be better off dead. That deserves care right now, whatever your total score. Please talk to someone today: contact a crisis line or your local emergency number. In Brazil, CVV answers 24/7, free and confidential, at 188 or via chat at cvv.org.br; for emergencies call 192 (SAMU).",
  safetyAlertCall: "Call 188 (CVV, Brazil)",
  safetyInline:
    "Thank you for answering honestly. If these thoughts feel strong right now, contact a crisis line or your local emergency number (in Brazil: 188, CVV).",
  save: "Save on this device",
  saved: "Saved ✓",
  copy: "Copy result",
  copied: "Copied ✓",
  restart: "Retake the test",
  copyText: (s, b, d) =>
    `PHQ-9 depression test (${d}): ${s}/27 — ${b}. Taken at emotivecare.com.br/en/teste-de-depressao`,
  historyTitle: "Your history (this device only)",
  historyPrivacy: "Only the total score is saved, and only in your browser. Nothing is sent to our servers.",
  historyEmpty: "No saved results yet. Save one to track how you are doing every 2 weeks.",
  trendUp: (d) => `+${d} pts vs. previous`,
  trendDown: (d) => `−${d} pts vs. previous`,
  trendSame: "same as previous",
  retakeHint: (d) => `Tip: retake the test from ${d} (the PHQ-9 looks at the last 2 weeks).`,
  retakeNow: "It has been 2 weeks since your last result — how about retaking the test?",
  removeEntry: "Remove",
  clearHistory: "Clear history",
  clearConfirm: "Delete all results saved on this device?",
  links: {
    resources: "Support and mental health resources",
    anxiety: "Anxiety test (GAD-7)",
    wheel: "Name what I'm feeling (emotion wheel)",
    diary: "Start an emotional diary",
  },
  aboutTitle: "What is the PHQ-9?",
  aboutBody: [
    "The PHQ-9 (Patient Health Questionnaire-9) is a 9-question questionnaire created in 2001 from the DSM criteria for depression. It is one of the most widely used tools in the world to screen for and monitor depressive symptoms in clinics, primary care and research.",
    "Each answer scores 0 to 3, for a total of 0 to 27. The higher the score, the more intense the symptoms over the last 2 weeks — which also makes it useful for tracking progress over time, for example during therapy or treatment.",
    "Question 9 asks about thoughts of death or self-harm. Any answer other than “Not at all” is a sign to reach out for support, even if the total score is low.",
  ],
  bandsTitle: "How to read the score",
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Is the PHQ-9 depression test reliable?",
      answer:
        "Yes. The PHQ-9 is one of the most studied and validated depression screening tools. Still, it is a screening — it does not replace an assessment by a health professional.",
    },
    {
      question: "Are my answers sent anywhere?",
      answer:
        "No. The score is calculated in your browser. If you choose to save the result, only the total score is stored on this device and can be deleted at any time.",
    },
    {
      question: "Is sadness the same as depression?",
      answer:
        "No. Sadness is a normal emotion in the face of loss and difficulty. In depression, symptoms like low mood, loss of interest and changes in sleep and energy last most days for at least 2 weeks and get in the way of life. The PHQ-9 helps you notice the difference, but a professional confirms it.",
    },
    {
      question: "How often can I retake the test?",
      answer:
        "Since the questions refer to the last 2 weeks, retaking it every 2 weeks works best. That way you compare periods and see whether symptoms are improving.",
    },
    {
      question: "I got a high score. What should I do?",
      answer:
        "Scores of 10 or more suggest it's worth seeing a psychologist, psychiatrist or doctor. Bring the result to the appointment. If you are thinking about hurting yourself, contact a crisis line or emergency services now.",
    },
  ],
  safetyTitle: "Need help now?",
  safetyBody:
    "If you are in intense distress or thinking about hurting yourself, contact your local emergency number or a crisis line. In Brazil: 188 (CVV, 24/7, free) or 192 (SAMU).",
  ctaTitle: "Track your mood day by day",
  ctaBody:
    "With Emotive Care you log how you feel, notice patterns over the weeks and can share your history with your psychologist.",
  ctaButton: "Discover Emotive Care",
  attribution:
    "PHQ-9 © Kroenke, Spitzer, Williams and colleagues, developed with an educational grant from Pfizer Inc. Free to reproduce.",
  footerLink: "Depression test",
};

const ES: DepressionCheckCopy = {
  meta: {
    title: "Test de depresión (PHQ-9) gratuito y anónimo",
    description:
      "Responde las 9 preguntas del PHQ-9, cuestionario validado usado por médicos y psicólogos, y ve al instante la intensidad de tus síntomas depresivos. Gratis, sin registro y 100% en tu navegador.",
    keywords: [
      "test de depresión",
      "PHQ-9",
      "test de depresión online",
      "escala de depresión",
      "síntomas de depresión",
      "autoevaluación depresión",
      "cuestionario de depresión",
    ],
  },
  breadcrumb: "Test de depresión (PHQ-9)",
  h1: "Test de depresión (PHQ-9)",
  intro:
    "Nueve preguntas rápidas sobre las últimas 2 semanas. El PHQ-9 es un cuestionario validado, usado por médicos y psicólogos en todo el mundo para detectar y acompañar síntomas de depresión. Toma unos 3 minutos.",
  privacyBadge: "Anónimo · sin registro · tus respuestas no salen de tu dispositivo",
  notDiagnosis:
    "Este test no es un diagnóstico. Te ayuda a observar tus síntomas y a conversar con un profesional de salud mental.",
  question:
    "Durante las últimas 2 semanas, ¿con qué frecuencia te han molestado cualquiera de los siguientes problemas?",
  items: [
    "Poco interés o placer en hacer cosas",
    "Sentirte decaído(a), deprimido(a) o sin esperanzas",
    "Dificultad para quedarte dormido(a) o permanecer dormido(a), o dormir demasiado",
    "Sentirte cansado(a) o con poca energía",
    "Poco apetito o comer en exceso",
    "Sentirte mal contigo mismo(a) — o que eres un fracaso o que has quedado mal contigo mismo(a) o con tu familia",
    "Dificultad para concentrarte en cosas como leer el periódico o ver la televisión",
    "Moverte o hablar tan despacio que otras personas lo podrían haber notado — o lo contrario: estar tan inquieto(a) o agitado(a) que te has movido mucho más de lo normal",
    "Pensamientos de que estarías mejor muerto(a) o de lastimarte de alguna manera",
  ],
  options: ["Ningún día", "Varios días", "Más de la mitad de los días", "Casi todos los días"],
  progress: (a, t) => `${a} de ${t} respondidas`,
  difficultyQuestion:
    "Si marcaste alguno de estos problemas, ¿cuánta dificultad te han dado para hacer tu trabajo, encargarte de las tareas de la casa o llevarte bien con otras personas? (opcional)",
  difficultyOptions: ["Nada difícil", "Algo difícil", "Muy difícil", "Extremadamente difícil"],
  seeResult: "Ver mi resultado",
  answerAllHint: "Responde las 9 preguntas para ver el resultado.",
  resultTitle: "Tu resultado",
  scoreLabel: (s, m) => `${s} de ${m} puntos`,
  bands: {
    minimal: {
      label: "Síntomas mínimos",
      range: "0–4",
      summary:
        "Tus síntomas depresivos en las últimas 2 semanas parecen bajos. Aun así, si algo te pesa, vale la pena cuidarlo.",
      nextSteps: [
        "Mantén lo que te funciona: sueño, movimiento, personas de confianza.",
        "Registrar cómo te sientes ayuda a notar cambios a tiempo.",
      ],
    },
    mild: {
      label: "Síntomas leves",
      range: "5–9",
      summary:
        "Hay señales leves de ánimo bajo. Puede ser una etapa más difícil — y un buen momento para cuidarte antes de que crezca.",
      nextSteps: [
        "Incluye pequeñas actividades agradables o con sentido en tu día, aunque sean cortas.",
        "Anota cómo te sientes: los patrones se ven más claros en papel.",
        "Repite el test en 2 semanas para ver cómo evoluciona.",
      ],
    },
    moderate: {
      label: "Síntomas moderados",
      range: "10–14",
      summary:
        "Tus síntomas están en un nivel que suele afectar el día a día. Desde 10 puntos los profesionales suelen recomendar una evaluación.",
      nextSteps: [
        "Considera hablar con un(a) psicólogo(a) o médico(a) — lleva este resultado.",
        "Cuéntale a alguien de confianza cómo te has sentido.",
        "Cuida lo básico: horarios de sueño, comidas y algo de movimiento.",
      ],
    },
    modSevere: {
      label: "Síntomas moderadamente graves",
      range: "15–19",
      summary:
        "Tus síntomas son intensos y probablemente te pesan mucho. Buscar ayuda profesional es muy recomendable — no tienes que pasar por esto solo(a).",
      nextSteps: [
        "Busca a un(a) psicólogo(a), psiquiatra o tu servicio de salud más cercano.",
        "Cuéntale a alguien cercano cómo estás y pídele compañía.",
        "Si sientes que no puedes con esto, llama a una línea de crisis de tu país (en Brasil: 188, CVV).",
      ],
    },
    severe: {
      label: "Síntomas graves",
      range: "20–27",
      summary:
        "Tus síntomas son muy intensos. Buscar ayuda profesional es el paso más importante ahora — el tratamiento funciona y mereces apoyo.",
      nextSteps: [
        "Busca a un(a) psiquiatra, psicólogo(a) o tu servicio de salud lo antes posible.",
        "Si estás en sufrimiento intenso, llama al número de emergencias o a una línea de crisis.",
        "No te quedes solo(a): pide a alguien de confianza que te acompañe.",
      ],
    },
  },
  nextStepsTitle: "Lo que puede ayudar ahora",
  professionalNote:
    "Solo un profesional de salud puede hacer un diagnóstico. Este resultado es un punto de partida para la conversación.",
  safetyAlertTitle: "No estás solo(a)",
  safetyAlertBody:
    "Indicaste que has tenido pensamientos de lastimarte o de que estarías mejor muerto(a). Eso merece cuidado ahora, sin importar la puntuación total. Habla hoy con alguien: contacta una línea de crisis o el número de emergencias de tu país. En Brasil, el CVV atiende 24h, gratis y con confidencialidad, en el 188 o por chat en cvv.org.br; emergencias: 192 (SAMU).",
  safetyAlertCall: "Llamar al 188 (CVV, Brasil)",
  safetyInline:
    "Gracias por responder con sinceridad. Si estos pensamientos son fuertes ahora, contacta una línea de crisis o el número de emergencias (en Brasil: 188, CVV).",
  save: "Guardar en este dispositivo",
  saved: "Guardado ✓",
  copy: "Copiar resultado",
  copied: "Copiado ✓",
  restart: "Repetir el test",
  copyText: (s, b, d) =>
    `Test de depresión PHQ-9 (${d}): ${s}/27 — ${b}. Hecho en emotivecare.com.br/es/teste-de-depressao`,
  historyTitle: "Tu historial (solo en este dispositivo)",
  historyPrivacy: "Solo se guarda la puntuación total, únicamente en tu navegador. Nada se envía a nuestros servidores.",
  historyEmpty: "Aún no hay resultados guardados. Guarda uno para seguir tu evolución cada 2 semanas.",
  trendUp: (d) => `+${d} pts respecto al anterior`,
  trendDown: (d) => `−${d} pts respecto al anterior`,
  trendSame: "igual que el anterior",
  retakeHint: (d) => `Sugerencia: repite el test a partir del ${d} (el PHQ-9 mira las últimas 2 semanas).`,
  retakeNow: "Ya pasaron 2 semanas desde tu último resultado — ¿qué tal repetir el test?",
  removeEntry: "Eliminar",
  clearHistory: "Borrar historial",
  clearConfirm: "¿Borrar todos los resultados guardados en este dispositivo?",
  links: {
    resources: "Recursos de apoyo y salud mental",
    anxiety: "Test de ansiedad (GAD-7)",
    wheel: "Nombrar lo que siento (rueda de las emociones)",
    diary: "Empezar un diario emocional",
  },
  aboutTitle: "¿Qué es el PHQ-9?",
  aboutBody: [
    "El PHQ-9 (Patient Health Questionnaire-9) es un cuestionario de 9 preguntas creado en 2001 a partir de los criterios de depresión del DSM. Es uno de los instrumentos más usados en el mundo para detectar y acompañar síntomas depresivos en consultas, atención primaria e investigación.",
    "Cada respuesta vale de 0 a 3 puntos, sumando de 0 a 27. Cuanto mayor la puntuación, más intensos los síntomas en las últimas 2 semanas — por eso también sirve para seguir la evolución en el tiempo, por ejemplo durante una terapia o tratamiento.",
    "La pregunta 9 trata sobre pensamientos de muerte o de lastimarse. Cualquier respuesta distinta de “Ningún día” es una señal para buscar apoyo, aunque la puntuación total sea baja.",
  ],
  bandsTitle: "Cómo interpretar la puntuación",
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Es confiable el test de depresión PHQ-9?",
      answer:
        "Sí. El PHQ-9 es uno de los instrumentos de detección de depresión más estudiados y validados, también en español. Aun así, es una detección — no reemplaza la evaluación de un profesional de salud.",
    },
    {
      question: "¿Mis respuestas se envían a algún lugar?",
      answer:
        "No. El cálculo se hace en tu navegador. Si decides guardar el resultado, solo la puntuación total queda en este dispositivo y puedes borrarla cuando quieras.",
    },
    {
      question: "¿La tristeza es lo mismo que la depresión?",
      answer:
        "No. La tristeza es una emoción normal ante pérdidas y dificultades. En la depresión, síntomas como desánimo, pérdida de interés y cambios en el sueño y la energía duran la mayor parte de los días durante al menos 2 semanas y afectan la vida. El PHQ-9 ayuda a notar la diferencia, pero quien la confirma es un profesional.",
    },
    {
      question: "¿Cada cuánto puedo repetir el test?",
      answer:
        "Como las preguntas se refieren a las últimas 2 semanas, lo ideal es repetirlo cada 2 semanas. Así comparas períodos y ves si los síntomas mejoran.",
    },
    {
      question: "Obtuve una puntuación alta. ¿Qué hago?",
      answer:
        "Puntuaciones desde 10 indican que vale la pena buscar un(a) psicólogo(a), psiquiatra o médico(a). Lleva el resultado a la consulta. Si estás pensando en lastimarte, contacta ahora una línea de crisis o emergencias.",
    },
  ],
  safetyTitle: "¿Necesitas ayuda ahora?",
  safetyBody:
    "Si estás en sufrimiento intenso o pensando en hacerte daño, contacta el número de emergencias o una línea de crisis de tu país. En Brasil: 188 (CVV, 24h, gratuito) o 192 (SAMU).",
  ctaTitle: "Acompaña tu estado de ánimo en el día a día",
  ctaBody:
    "Con Emotive Care registras cómo te sientes, notas patrones a lo largo de las semanas y puedes compartir tu historial con tu psicólogo.",
  ctaButton: "Conocer Emotive Care",
  attribution:
    "PHQ-9 © Kroenke, Spitzer, Williams y colaboradores, desarrollado con una beca educativa de Pfizer Inc. Reproducción libre.",
  footerLink: "Test de depresión",
};

const COPY: Record<Locale, DepressionCheckCopy> = { "pt-BR": PT, en: EN, es: ES };

export function getDepressionCheckCopy(locale: Locale): DepressionCheckCopy {
  return COPY[locale] ?? PT;
}
