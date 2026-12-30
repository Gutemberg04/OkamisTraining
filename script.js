/* =========================================================
   Plataforma de Treino — JG
   v0.3.0
   ========================================================= */

'use strict';

/* ---------- Referências do DOM ---------- */
const form            = document.getElementById('meuForm');
const resultado       = document.getElementById('resultado');
const preview         = document.getElementById('preview');
const sexoInputs      = Array.from(document.querySelectorAll('input[name="sexo"]'));
const treinoInputs    = Array.from(document.querySelectorAll('input[name="treino"]'));
const diaInputs       = Array.from(document.querySelectorAll('input[name="dia"]'));
const bodyPartInputs  = Array.from(document.querySelectorAll('input[name="grupoMuscular"]'));
const choiceSteps     = Array.from(document.querySelectorAll('.choice-step'));
const timer           = document.querySelector('.timer');
const timerDisplay    = document.getElementById('timerDisplay');
const timerStatus     = document.getElementById('timerStatus');
const timerToggle     = document.getElementById('timerToggle');
const timerReset      = document.getElementById('timerReset');

/* =========================================================
   Etapas das escolhas
   ========================================================= */
function updateChoiceSummary(step) {
  const selected = step.querySelector('input[type="radio"]:checked');
  const summary = step.querySelector('.choice-summary');
  summary.textContent = selected ? selected.closest('label').textContent.trim() : '';
}

function setOpenChoiceStep(activeStep) {
  choiceSteps.forEach(step => {
    const isOpen = step === activeStep;
    step.classList.toggle('is-open', isOpen);
    step.querySelector('.choice-toggle').setAttribute('aria-expanded', String(isOpen));
    step.querySelector('.choice-options').inert = !isOpen;
  });
}

choiceSteps.forEach((step, index) => {
  const toggle = step.querySelector('.choice-toggle');
  const options = step.querySelector('.choice-options');

  updateChoiceSummary(step);
  options.inert = !step.classList.contains('is-open');

  toggle.addEventListener('click', () => {
    setOpenChoiceStep(step.classList.contains('is-open') ? null : step);
  });

  options.addEventListener('change', (event) => {
    if (!event.target.matches('input[type="radio"]')) return;
    updateChoiceSummary(step);
    const nextUnanswered = choiceSteps
      .slice(index + 1)
      .find(candidate => !candidate.dataset.answered);
    step.dataset.answered = 'true';
    setOpenChoiceStep(nextUnanswered || null);
  });

  options.addEventListener('click', (event) => {
    if (!event.target.matches('input[type="radio"]')) return;
    window.setTimeout(() => {
      if (!step.classList.contains('is-open') || !step.contains(event.target)) return;
      updateChoiceSummary(step);
      step.dataset.answered = 'true';
      const nextUnanswered = choiceSteps
        .slice(index + 1)
        .find(candidate => !candidate.dataset.answered);
      setOpenChoiceStep(nextUnanswered || null);
    }, 0);
  });
});

/* =========================================================
   Cronômetro de descanso
   ========================================================= */
const timerDuration = 60;
let timerRemaining = timerDuration;
let timerInterval = null;
let audioContext = null;

function updateTimerDisplay() {
  const minutes = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const seconds = String(timerRemaining % 60).padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

function updateTimerButton(isRunning) {
  timerToggle.innerHTML = isRunning
    ? '<span aria-hidden="true">Ⅱ</span> Pause'
    : '<span aria-hidden="true">▶</span> Play';
  timerToggle.setAttribute('aria-pressed', String(isRunning));
}

function getAudioContext() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;

  audioContext = audioContext || new AudioContextConstructor();
  return audioContext;
}

function playTimerAlert() {
  const context = getAudioContext();
  if (!context) return;

  const now = context.currentTime;
  [0, 0.18, 0.36].forEach(offset => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.22, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.14);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now + offset);
    oscillator.stop(now + offset + 0.15);
  });
}

function finishTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = 0;
  updateTimerDisplay();
  updateTimerButton(false);
  timerStatus.textContent = 'Tempo encerrado';
  timer.classList.add('is-complete');
  playTimerAlert();
}

function toggleTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerStatus.textContent = 'Pausado';
    updateTimerButton(false);
    return;
  }

  if (timerRemaining === 0) timerRemaining = timerDuration;
  timer.classList.remove('is-complete');
  timerStatus.textContent = 'Em andamento';
  updateTimerButton(true);
  const context = getAudioContext();
  if (context) context.resume().catch(() => {});
  timerInterval = setInterval(() => {
    timerRemaining -= 1;
    updateTimerDisplay();
    if (timerRemaining <= 0) finishTimer();
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = timerDuration;
  timer.classList.remove('is-complete');
  timerStatus.textContent = 'Pronto';
  updateTimerDisplay();
  updateTimerButton(false);
}

if (timer) {
  timerToggle.addEventListener('click', toggleTimer);
  timerReset.addEventListener('click', resetTimer);
}

/* =========================================================
   PLANOS
   ========================================================= */

/* -------- Academia — Feminino -------- */
const planosAcademiaFeminino = {
  segunda: {
    title: 'Segunda-feira – Glúteos e Posterior de Coxa',
    items: [
      { key: 'elevação pélvica',     name: 'Elevação Pélvica',       sets: '4 séries de 8' },
      { key: 'stiff',                name: 'Stiff',                  sets: '4 séries de 8' },
      { key: 'mesa-flexora',         name: 'Mesa Flexora',           sets: '3 séries de 10' },
      { key: 'flexora-unilateral',   name: 'Flexora Unilateral',     sets: '3 séries de 12' },
      { key: 'abdutora',             name: 'Abdutora',               sets: '3 séries de 15' },
      { key: 'panturrilha',          name: 'Panturrilha',            sets: '3 séries de 15' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas, Ombros e Bíceps',
    items: [
      { key: 'puxada-alta',              name: 'Puxada Alta',                  sets: '4 séries de 8' },
      { key: 'remada-baixa',             name: 'Remada Baixa',                 sets: '3 séries de 10' },
      { key: 'remada-unilateral',        name: 'Remada Unilateral',            sets: '3 séries de 10' },
      { key: 'desenvolvimento-halteres', name: 'Desenvolvimento com Halteres', sets: '3 séries de 10' },
      { key: 'elevacao-lateral',         name: 'Elevação Lateral',             sets: '3 séries de 12' },
      { key: 'rosca-direta',             name: 'Rosca Direta',                 sets: '3 séries de 10' },
      { key: 'abdomen',                  name: 'Abdômen',                      sets: '3 exercícios' }
    ]
  },
  quarta: {
    title: 'Quarta-feira – Quadríceps e Glúteos',
    items: [
      { key: 'agachamento-livre',    name: 'Agachamento Livre',    sets: '4 séries de 8' },
      { key: 'leg-press',            name: 'Leg Press',            sets: '3 séries de 10' },
      { key: 'cadeira-extensora',    name: 'Cadeira Extensora',    sets: '3 séries de 12' },
      { key: 'afundo',               name: 'Afundo',               sets: '3 séries de 10 por perna' },
      { key: 'agachamento-bulgaro',  name: 'Agachamento Búlgaro',  sets: '3 séries de 10' },
      { key: 'panturrilha',          name: 'Panturrilha',          sets: '3 séries de 15' }
    ]
  },
  quinta: {
    title: 'Quinta-feira – Peito, Ombros e Tríceps',
    items: [
      { key: 'supino-halteres',         name: 'Supino com Halteres',      sets: '3 séries de 10' },
      { key: 'crucifixo',               name: 'Crucifixo',                sets: '3 séries de 12' },
      { key: 'desenvolvimento-militar', name: 'Desenvolvimento Militar',  sets: '3 séries de 10' },
      { key: 'elevacao-lateral',        name: 'Elevação Lateral',         sets: '3 séries de 15' },
      { key: 'triceps-corda',           name: 'Tríceps Corda',            sets: '3 séries de 12' },
      { key: 'triceps-frances',         name: 'Tríceps Francês',          sets: '3 séries de 10' }
    ]
  },
  sexta: {
    title: 'Sexta-feira – Glúteos (ênfase)',
    items: [
      { key: 'hip-thrust',       name: 'Hip Thrust (carga maior)', sets: '5 séries de 6–8' },
      { key: 'stiff',            name: 'Stiff',                    sets: '4 séries de 8' },
      { key: 'passada',          name: 'Passada',                  sets: '3 séries de 12' },
      { key: 'coice-no-cabo',    name: 'Coice no Cabo',            sets: '3 séries de 15' },
      { key: 'abdutora',         name: 'Abdutora',                 sets: '3 séries de 20' },
      { key: 'extensao-lombar',  name: 'Extensão Lombar',          sets: '3 séries de 12' }
    ]
  },
  sabado:  { title: 'Sábado – Descanso',  items: [] },
  domingo: { title: 'Domingo – Descanso', items: [] }
};

/* -------- Academia — Masculino -------- */
const planosAcademiaMasculino = {
  segunda: {
    title: 'Segunda-feira – Peito e Tríceps',
    items: [
      { key: 'supino-reto',       name: 'Supino reto',       sets: '4 séries de 8–12' },
      { key: 'supino-inclinado',  name: 'Supino inclinado',  sets: '3 séries de 8–12' },
      { key: 'crucifixo',         name: 'Crucifixo',         sets: '3 séries de 10–15' },
      { key: 'triceps-pulley',    name: 'Tríceps pulley',    sets: '3 séries de 10–15' },
      { key: 'triceps-frances',   name: 'Tríceps francês',   sets: '3 séries de 10–12' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas e Bíceps',
    items: [
      { key: 'puxada-alta',       name: 'Puxada',            sets: '4 séries de 8–12' },
      { key: 'remada',            name: 'Remada',            sets: '3 séries de 8–12' },
      { key: 'remada-baixa',      name: 'Remada baixa',      sets: '3 séries de 10–12' },
      { key: 'rosca-direta',      name: 'Rosca direta',      sets: '3 séries de 8–12' },
      { key: 'rosca-martelo',     name: 'Rosca martelo',     sets: '3 séries de 10–12' }
    ]
  },
  quarta: {
    title: 'Quarta-feira – Pernas',
    items: [
      { key: 'agachamento-livre',   name: 'Agachamento',        sets: '4 séries de 8–12' },
      { key: 'leg-press',           name: 'Leg press',          sets: '4 séries de 10–15' },
      { key: 'cadeira-extensora',   name: 'Cadeira extensora',  sets: '3 séries de 12–15' },
      { key: 'mesa-flexora',        name: 'Mesa flexora',       sets: '3 séries de 10–15' },
      { key: 'panturrilha',         name: 'Panturrilha',        sets: '4 séries de 15–20' }
    ]
  },
  quinta: {
    title: 'Quinta-feira – Descanso',
    items: []
  },
  sexta: {
    title: 'Sexta-feira – Ombros e Braços',
    items: [
      { key: 'desenvolvimento-militar', name: 'Desenvolvimento',    sets: '4 séries de 8–12' },
      { key: 'elevacao-lateral',        name: 'Elevação lateral',   sets: '3 séries de 12–15' },
      { key: 'elevacao-frontal',        name: 'Elevação frontal',   sets: '3 séries de 10–15' },
      { key: 'rosca-direta',            name: 'Rosca direta',       sets: '3 séries de 10–12' },
      { key: 'triceps-pulley',          name: 'Tríceps pulley',     sets: '3 séries de 10–12' }
    ]
  },
  sabado: {
    title: 'Sábado – Pernas e Abdômen',
    items: [
      { key: 'agachamento-livre',  name: 'Agachamento',   sets: '4 séries de 8–12' },
      { key: 'stiff',              name: 'Stiff',         sets: '3 séries de 10–12' },
      { key: 'leg-press',          name: 'Leg press',     sets: '3 séries de 10–15' },
      { key: 'mesa-flexora',       name: 'Flexora',       sets: '3 séries de 10–15' },
      { key: 'abdomen',            name: 'Abdominal',     sets: '3 séries de 15–20' },
      { key: 'prancha',            name: 'Prancha',       sets: '3 séries de 30–60s' }
    ]
  },
  domingo: {
    title: 'Domingo – Descanso',
    items: []
  }
};

/* -------- Calistenia — Feminino -------- */
const planosCalisteniaFeminino = {
  segunda: {
    title: 'Segunda-feira – Pernas e Glúteos (Calistenia)',
    items: [
      { key: 'calistenia-fem-agachamento',  name: 'Agachamento livre',           sets: '4 séries de 15' },
      { key: 'calistenia-fem-afundo',       name: 'Afundo',                      sets: '3 séries de 12 por perna' },
      { key: 'calistenia-fem-bulgaro',      name: 'Agachamento búlgaro',         sets: '3 séries de 10 por perna' },
      { key: 'calistenia-fem-ponte',        name: 'Ponte de glúteo',             sets: '4 séries de 15' },
      { key: 'calistenia-fem-elevacao',     name: 'Elevação de quadril unilateral', sets: '3 séries de 12 por lado' },
      { key: 'calistenia-fem-panturrilha',  name: 'Panturrilha em pé',           sets: '3 séries de 20' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas, Ombros e Bíceps (Calistenia)',
    items: [
      { key: 'calistenia-fem-barra-fixa',  name: 'Barra fixa (ou negativa)',   sets: '4 séries de 4–8' },
      { key: 'calistenia-fem-remada',      name: 'Remada invertida',           sets: '3 séries de 10' },
      { key: 'calistenia-fem-pike',        name: 'Flexão pike',                sets: '3 séries de 8–10' },
      { key: 'calistenia-fem-lateral',     name: 'Elevação lateral (com peso)', sets: '3 séries de 12' },
      { key: 'calistenia-fem-rosca',       name: 'Rosca direta (com peso)',     sets: '3 séries de 12' },
      { key: 'calistenia-fem-abdomen',     name: 'Abdômen',                    sets: '3 exercícios' }
    ]
  },
  quarta: { title: 'Quarta-feira – Descanso', items: [] },
  quinta: {
    title: 'Quinta-feira – Pernas e Glúteos (Calistenia)',
    items: [
      { key: 'calistenia-fem-sumo',        name: 'Agachamento sumô',         sets: '4 séries de 15' },
      { key: 'calistenia-fem-afundo',      name: 'Passada',                  sets: '3 séries de 12 por perna' },
      { key: 'calistenia-fem-bulgaro',     name: 'Agachamento búlgaro',      sets: '3 séries de 10 por perna' },
      { key: 'calistenia-fem-ponte',       name: 'Ponte de glúteo',          sets: '4 séries de 15' },
      { key: 'calistenia-fem-coice',       name: 'Coice (4 apoios)',         sets: '3 séries de 15 por lado' },
      { key: 'calistenia-fem-panturrilha', name: 'Panturrilha',              sets: '3 séries de 20' }
    ]
  },
  sexta: {
    title: 'Sexta-feira – Corpo Todo (Calistenia)',
    items: [
      { key: 'calistenia-fem-agachamento', name: 'Agachamento livre',  sets: '3 séries de 15' },
      { key: 'calistenia-fem-flexao',      name: 'Flexão (apoio joelho)', sets: '3 séries de 10' },
      { key: 'calistenia-fem-remada',      name: 'Remada invertida',   sets: '3 séries de 10' },
      { key: 'calistenia-fem-lateral',     name: 'Elevação lateral',   sets: '3 séries de 12' },
      { key: 'calistenia-fem-rosca',       name: 'Rosca direta',       sets: '3 séries de 12' },
      { key: 'calistenia-fem-abdomen',     name: 'Abdômen',            sets: '3 séries de 15' }
    ]
  },
  sabado:  { title: 'Sábado – Descanso',  items: [] },
  domingo: { title: 'Domingo – Descanso', items: [] }
};

/* -------- Calistenia — Masculino -------- */
const planosCalisteniaMasculino = {
  segunda: {
    title: 'Segunda-feira – Peito e Tríceps (Calistenia)',
    items: [
      { key: 'calistenia-masc-flexao',          name: 'Flexão',           sets: '4 séries de 10–15' },
      { key: 'calistenia-masc-flexao-fechada',  name: 'Flexão fechada',   sets: '3 séries de 8–12' },
      { key: 'calistenia-masc-flexao-inclinada',name: 'Flexão inclinada', sets: '3 séries de 12–15' },
      { key: 'calistenia-masc-mergulho',        name: 'Mergulho',         sets: '3 séries de 8–12' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas e Bíceps (Calistenia)',
    items: [
      { key: 'calistenia-masc-barra-fixa',      name: 'Barra fixa',     sets: '4 séries de 5–10' },
      { key: 'calistenia-masc-barra-supinada',  name: 'Barra supinada', sets: '3 séries de 5–10' },
      { key: 'calistenia-masc-remada',          name: 'Remada',         sets: '3 séries de 8–12' },
      { key: 'calistenia-masc-segurar-barra',   name: 'Segurar na barra', sets: '3 séries de 20–30s' }
    ]
  },
  quarta: { title: 'Quarta-feira – Descanso', items: [] },
  quinta: {
    title: 'Quinta-feira – Pernas (Calistenia)',
    items: [
      { key: 'calistenia-masc-agachamento',        name: 'Agachamento',           sets: '4 séries de 15–20' },
      { key: 'calistenia-masc-agachamento-salto',  name: 'Agachamento com salto', sets: '3 séries de 10–15' },
      { key: 'calistenia-masc-afundo',             name: 'Afundo',                sets: '3 séries de 10 por perna' },
      { key: 'calistenia-masc-panturrilha',        name: 'Panturrilha',           sets: '4 séries de 20' }
    ]
  },
  sexta: {
    title: 'Sexta-feira – Ombros e Abdômen (Calistenia)',
    items: [
      { key: 'calistenia-masc-flexao-pike',    name: 'Flexão pike',        sets: '4 séries de 8–12' },
      { key: 'calistenia-masc-flexao',         name: 'Flexão',             sets: '3 séries de 10–15' },
      { key: 'calistenia-masc-elevacao-pernas',name: 'Elevação de pernas', sets: '3 séries de 10–15' },
      { key: 'calistenia-masc-abdominal',      name: 'Abdominal',          sets: '3 séries de 15–20' },
      { key: 'calistenia-masc-prancha',        name: 'Prancha',            sets: '3 séries de 30–60s' }
    ]
  },
  sabado: {
    title: 'Sábado – Corpo Todo (Calistenia)',
    items: [
      { key: 'calistenia-masc-barra-fixa',   name: 'Barra fixa',  sets: '3 séries de 5–10' },
      { key: 'calistenia-masc-flexao',       name: 'Flexão',      sets: '3 séries de 10–15' },
      { key: 'calistenia-masc-agachamento',  name: 'Agachamento', sets: '3 séries de 15–20' },
      { key: 'calistenia-masc-afundo',       name: 'Afundo',      sets: '3 séries de 10 por perna' }
    ]
  },
  domingo: { title: 'Domingo – Descanso', items: [] }
};

/* -------- Casa (Halteres e Barras) — Feminino -------- */
const planosCasaFeminino = {
  segunda: {
    title: 'Segunda-feira – Glúteos e Posterior (Casa)',
    items: [
      { key: 'casa-elevacao-pelvica-barra', name: 'Elevação Pélvica com Barra',        sets: '4 séries de 10' },
      { key: 'casa-stiff-halteres',         name: 'Stiff com Barra',                sets: '4 séries de 10' },
      { key: 'casa-afundo-halteres',        name: 'Afundo com Halteres',               sets: '3 séries de 12 por perna' },
      { key: 'casa-bulgaro-halteres',       name: 'Agachamento Livre',  sets: '4 séries de 10' },
      { key: 'casa-panturrilha-halteres',   name: 'Panturrilha em pé',    sets: '3 séries de 20' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas, Ombros e Bíceps (Casa)',
    items: [
      { key: 'casa-remada-unilateral', name: 'Remada Unilateral com Halter', sets: '4 séries de 10 por braço' },
      { key: 'casa-remada-curvada',    name: 'Remada Curvada com Barra',     sets: '3 séries de 10' },
      { key: 'casa-desenvolvimento',   name: 'Desenvolvimento com Halteres', sets: '3 séries de 10' },
      { key: 'casa-rosca-direta',      name: 'Rosca Direta com Barra',       sets: '3 séries de 10' },
      { key: 'casa-rosca-martelo',     name: 'Rosca Martelo',                sets: '3 séries de 12' },
      { key: 'abdomen',                name: 'Abdômen',                      sets: '3 exercícios' }
    ]
  },
  quarta: {
    title: 'Quarta-feira – Quadríceps e Glúteos (Casa)',
    items: [
      { key: 'casa-agachamento-barra',  name: 'Agachamento Livre',          sets: '4 séries de 10' },
      { key: 'casa-sumo-halter',        name: 'Agachamento Sumô com Halter',    sets: '3 séries de 12' },
      { key: 'casa-afundo-halteres',    name: 'Afundo com Halteres',            sets: '3 séries de 12 por perna' },
      { key: 'casa-elevacao-pelvica-barra', name: 'Elevação Pélvica com Barra', sets: '3 séries de 12' },
      { key: 'casa-panturrilha-halteres', name: 'Panturrilha em pé',     sets: '3 séries de 20' }
    ]
  },
  quinta: {
    title: 'Quinta-feira – Peito, Ombros e Tríceps (Casa)',
    items: [
      { key: 'casa-supino-chao',       name: 'Supino Reto com Halteres (no chão)', sets: '4 séries de 10' },
      { key: 'casa-crucifixo-chao',    name: 'Crucifixo com Halteres (no chão)',   sets: '3 séries de 12' },
      { key: 'casa-desenvolvimento',   name: 'Desenvolvimento Militar com Halteres', sets: '3 séries de 10' },
      { key: 'casa-elevacao-lateral',  name: 'Elevação Lateral',                   sets: '3 séries de 15' },
      { key: 'casa-triceps-frances',   name: 'Tríceps Francês com Halter',         sets: '3 séries de 12' },
    ]
  },
  sexta: {
    title: 'Sexta-feira – Cardio (Casa)',
    items: [
      { key: 'casa-sumo-halter',            name: 'Corrida parada',              sets: '3 séries de 1 min' },
      { key: 'casa-stiff-barra',            name: 'Polichinelo',                          sets: '4 séries de 30 seg' },
      { key: 'casa-passada-halteres',       name: 'Agachamento sem peso',                     sets: '3 séries de 12' },
      { key: 'casa-coice-halter',           name: 'Prancha',                         sets: '4 séries de 30 seg' },
      { key: 'extensao-lombar',             name: 'Extensão Lombar no Chão',                  sets: '3 séries de 10' }
    ]
  },
  sabado:  { title: 'Sábado – Descanso',  items: [] },
  domingo: { title: 'Domingo – Descanso', items: [] }
};

const planosCasaMasculino = {
  segunda: {
    title: 'Segunda-feira – Peito e Tríceps (Casa)',
    items: [
      { key: 'casa-elevacao-pelvica-barra', name: 'Supino com halteres',        sets: '4 séries de 10' },
      { key: 'casa-stiff-halteres',         name: 'Supino inclinado com halteres',                sets: '4 séries de 10' },
      { key: 'casa-afundo-halteres',        name: 'Crucifixo com halteres',               sets: '3 séries de 12 por perna' },
      { key: 'casa-bulgaro-halteres',       name: 'Flexão tradicional',  sets: '4 séries de 10' },
      { key: 'casa-coice-halter',           name: 'Tríceps francês com halter',       sets: '3 séries de 15 por perna' },
      { key: 'casa-panturrilha-halteres',   name: 'Tríceps testa com halteres',    sets: '3 séries de 10' }
    ]
  },
  terca: {
    title: 'Terça-feira – Costas e Bíceps (Casa)',
    items: [
      { key: 'casa-remada-unilateral', name: 'Barra fixa', sets: '4 séries de 10' },
      { key: 'casa-remada-curvada',    name: 'Remada unilateral com halteres',     sets: '3 séries de 10' },
      { key: 'casa-desenvolvimento',   name: 'Remada curvada com a barra', sets: '3 séries de 12' },
      { key: 'casa-elevacao-lateral',  name: 'Pullover com halteres',sets: '3 séries de 12' },
      { key: 'casa-rosca-direta',      name: 'Rosca direta com halteres',       sets: '3 séries de 10' },
      { key: 'casa-rosca-martelo',     name: 'Rosca martelo',                sets: '3 séries de 12' },
    ]
  },
  quarta: {
    title: 'Quarta-feira – Quadríceps e Glúteos (Casa)',
    items: [
      { key: 'casa-agachamento-barra',  name: 'Agachamento livre',          sets: '4 séries de 10' },
      { key: 'casa-sumo-halter',        name: 'Agachamento búlgaro',    sets: '3 séries de 12' },
      { key: 'casa-afundo-halteres',    name: 'Stiff com halteres',            sets: '3 séries de 12 por perna' },
      { key: 'casa-bulgaro-halteres',   name: 'Afundo com halteres',            sets: '3 séries de 10 por perna' },
      { key: 'casa-elevacao-pelvica-barra', name: 'Elevação pélvica com halte', sets: '3 séries de 12' },
      { key: 'casa-panturrilha-halteres', name: 'Panturrilha em pé',     sets: '3 séries de 20' }
    ]
  },
  quinta: {
    title: 'Quinta-feira – Peito, Ombros e Tríceps (Casa)',
    items: [
      { key: 'casa-supino-chao',       name: 'Desenvolvimento com halteres', sets: '4 séries de 10' },
      { key: 'casa-crucifixo-chao',    name: 'Elevação lateral',   sets: '3 séries de 12' },
      { key: 'casa-desenvolvimento',   name: 'Crucifixo inverso', sets: '3 séries de 10' },
      { key: 'casa-elevacao-lateral',  name: 'Supino com halteres',                   sets: '3 séries de 15' },
      { key: 'casa-triceps-frances',   name: 'Flexão tradicional',         sets: '3 séries de 12' },
      { key: 'casa-mergulho-banco',    name: 'Tríceps francês',        sets: '3 séries de 12' }
    ]
  },
  sexta: {
    title: 'Sexta-feira – Costas, Bíceps e Abdômen (Casa)',
    items: [
      { key: 'casa-sumo-halter',            name: 'Barra fixa',              sets: '3 séries de 10' },
      { key: 'casa-elevacao-pelvica-barra', name: 'Remada curvada', sets: '4 séries de 10' },
      { key: 'casa-stiff-barra',            name: 'Rosca direta',                          sets: '4 séries de 10' },
      { key: 'casa-passada-halteres',       name: 'Rosca martelo',                     sets: '3 séries de 12' },
      { key: 'casa-coice-halter',           name: 'Prancha',                         sets: '4 séries de 10' },
      { key: 'extensao-lombar',             name: 'Extensão Lombar no Chão',                  sets: '3 séries de 10' }
    ]
  },
  sabado:  { title: 'Sábado – Descanso',  items: [] },
  domingo: { title: 'Domingo – Descanso', items: [] }
};

/* =========================================================
   IMAGENS
   ========================================================= */
const images = {
  /* Academia — Feminino */
  'elevação pélvica':     'images/elevação pélvica.png',
  'stiff':                'images/stiff.png',
  'mesa-flexora':         'images/mesa-flexora.png',
  'flexora-unilateral':   'images/flexora-unilateral.jpg',
  'abdutora':             'images/abdutora.jpg',
  'panturrilha':          'images/panturrilha.jpg',
  'puxada-alta':          'images/puxada-alta.jpg',
  'remada-baixa':         'images/remada-baixa.jpg',
  'remada-unilateral':    'images/remada-unilateral.jpg',
  'desenvolvimento-halteres': 'images/desenvolvimento-halteres.jpg',
  'elevacao-lateral':     'images/elevacao-lateral.jpg',
  'rosca-direta':         'images/rosca-direta.jpg',
  'abdomen':              'images/abdomen.jpg',
  'agachamento-livre':    'images/agachamento-livre.jpg',
  'leg-press':            'images/leg-press.jpg',
  'cadeira-extensora':    'images/cadeira-extensora.jpg',
  'afundo':               'images/afundo.jpg',
  'agachamento-bulgaro':  'images/agachamento-bulgaro.jpg',
  'supino-halteres':      'images/supino-halteres.jpg',
  'crucifixo':            'images/crucifixo.jpg',
  'desenvolvimento-militar': 'images/desenvolvimento-militar.jpg',
  'triceps-corda':        'images/triceps-corda.jpg',
  'triceps-frances':      'images/triceps-frances.jpg',
  'passada':              'images/passada.jpg',
  'coice-no-cabo':        'images/coice-no-cabo.jpg',
  'extensao-lombar':      'images/extensao-lombar.jpg',
  'hip-thrust':           'images/hip-thrust.jpg',

  /* Academia — Masculino */
  'supino-reto':          'images/supino-reto.jpg',
  'supino-inclinado':     'images/supino-inclinado.jpg',
  'triceps-pulley':       'images/triceps-pulley.jpg',
  'remada':               'images/remada.jpg',
  'rosca-martelo':        'images/rosca-martelo.jpg',
  'elevacao-frontal':     'images/elevacao-frontal.jpg',
  'prancha':              'images/prancha.jpg',

  /* Calistenia — Feminino */
  'calistenia-fem-agachamento':   'images/calistenia-fem-agachamento.jpg',
  'calistenia-fem-afundo':        'images/calistenia-fem-afundo.jpg',
  'calistenia-fem-bulgaro':       'images/calistenia-fem-bulgaro.jpg',
  'calistenia-fem-ponte':         'images/calistenia-fem-ponte.jpg',
  'calistenia-fem-elevacao':      'images/calistenia-fem-elevacao.jpg',
  'calistenia-fem-panturrilha':   'images/calistenia-fem-panturrilha.jpg',
  'calistenia-fem-barra-fixa':    'images/calistenia-fem-barra-fixa.jpg',
  'calistenia-fem-remada':        'images/calistenia-fem-remada.jpg',
  'calistenia-fem-pike':          'images/calistenia-fem-pike.jpg',
  'calistenia-fem-lateral':       'images/calistenia-fem-lateral.jpg',
  'calistenia-fem-rosca':         'images/calistenia-fem-rosca.jpg',
  'calistenia-fem-abdomen':       'images/calistenia-fem-abdomen.jpg',
  'calistenia-fem-sumo':          'images/calistenia-fem-sumo.jpg',
  'calistenia-fem-coice':         'images/calistenia-fem-coice.jpg',
  'calistenia-fem-flexao':        'images/calistenia-fem-flexao.jpg',

  /* Calistenia — Masculino */
  'calistenia-masc-flexao':           'images/calistenia-masc-flexao.jpg',
  'calistenia-masc-flexao-fechada':   'images/calistenia-masc-flexao-fechada.jpg',
  'calistenia-masc-flexao-inclinada': 'images/calistenia-masc-flexao-inclinada.jpg',
  'calistenia-masc-mergulho':         'images/calistenia-masc-mergulho.jpg',
  'calistenia-masc-barra-fixa':       'images/calistenia-masc-barra-fixa.jpg',
  'calistenia-masc-barra-supinada':   'images/calistenia-masc-barra-supinada.jpg',
  'calistenia-masc-remada':           'images/calistenia-masc-remada.jpg',
  'calistenia-masc-segurar-barra':    'images/calistenia-masc-segurar-barra.jpg',
  'calistenia-masc-agachamento':      'images/calistenia-masc-agachamento.jpg',
  'calistenia-masc-agachamento-salto':'images/calistenia-masc-agachamento-salto.jpg',
  'calistenia-masc-afundo':           'images/calistenia-masc-afundo.jpg',
  'calistenia-masc-panturrilha':      'images/calistenia-masc-panturrilha.jpg',
  'calistenia-masc-flexao-pike':      'images/calistenia-masc-flexao-pike.jpg',
  'calistenia-masc-elevacao-pernas':  'images/calistenia-masc-elevacao-pernas.jpg',
  'calistenia-masc-abdominal':        'images/calistenia-masc-abdominal.jpg',
  'calistenia-masc-prancha':          'images/calistenia-masc-prancha.jpg',

  /* Casa — Feminino */
  'casa-elevacao-pelvica-barra': 'images/casa-elevacao-pelvica-barra.jpg',
  'casa-stiff-halteres':         'images/casa-stiff-halteres.jpg',
  'casa-stiff-barra':            'images/casa-stiff-barra.jpg',
  'casa-afundo-halteres':        'images/casa-afundo-halteres.jpg',
  'casa-bulgaro-halteres':       'images/casa-bulgaro-halteres.jpg',
  'casa-coice-halter':           'images/casa-coice-halter.jpg',
  'casa-panturrilha-halteres':   'images/casa-panturrilha-halteres.jpg',
  'casa-remada-unilateral':      'images/casa-remada-unilateral.jpg',
  'casa-remada-curvada':         'images/casa-remada-curvada.jpg',
  'casa-desenvolvimento':        'images/casa-desenvolvimento.jpg',
  'casa-elevacao-lateral':       'images/casa-elevacao-lateral.jpg',
  'casa-rosca-direta':           'images/casa-rosca-direta.jpg',
  'casa-rosca-martelo':          'images/casa-rosca-martelo.jpg',
  'casa-agachamento-barra':      'images/casa-agachamento-barra.jpg',
  'casa-sumo-halter':            'images/casa-sumo-halter.jpg',
  'casa-supino-chao':            'images/casa-supino-chao.jpg',
  'casa-crucifixo-chao':         'images/casa-crucifixo-chao.jpg',
  'casa-triceps-frances':        'images/casa-triceps-frances.jpg',
  'casa-mergulho-banco':         'images/casa-mergulho-banco.jpg',
  'casa-passada-halteres':       'images/casa-passada-halteres.jpg'
};

/* Fallback SVG caso a imagem não exista */
const fallbackImage = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <rect width="100%" height="100%" fill="#f3ede1"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
          font-family="Inter, sans-serif" font-size="10" fill="#6b5b4a">imagem</text>
  </svg>`
);

/* =========================================================
   HTML auxiliar (cardio + descanso)
   ========================================================= */
const cardioHTML = `
  <hr class="retro">
  <h3 style="margin:8px 0 6px">Cardio</h3>
  <p style="margin:0 0 8px; color:#a8d4f5">
    2 a 3 vezes por semana — 20 minutos após o treino ou em dias separados.
  </p>
`;

/* =========================================================
   Utilidades
   ========================================================= */
function normalize(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"'`=\/]/g, s => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
    "'": '&#39;', '/': '&#x2F;', '`': '&#x60;', '=': '&#x3D;'
  })[s]);
}

/* =========================================================
   Seleção do dia
   ========================================================= */
const dayMatchers = [
  { key: 'segunda', patterns: ['segunda'] },
  { key: 'terca',   patterns: ['terca', 'terça'] },
  { key: 'quarta',  patterns: ['quarta'] },
  { key: 'quinta',  patterns: ['quinta'] },
  { key: 'sexta',   patterns: ['sexta'] },
  { key: 'sabado',  patterns: ['sabado', 'sábado'] },
  { key: 'domingo', patterns: ['domingo'] }
];

function getDayKey(normalizedText) {
  const found = dayMatchers.find(dm =>
    dm.patterns.map(normalize).some(p => normalizedText.includes(p))
  );
  return found ? found.key : null;
}

/* =========================================================
   Getters de seleção
   ========================================================= */
function getSelectedDia() {
  const checked = diaInputs.find(r => r.checked);
  return checked ? checked.value : null;
}
function getSelectedSexo() {
  const checked = sexoInputs.find(r => r.checked);
  return checked ? checked.value : 'feminino';
}
function getSelectedTreino() {
  const checked = treinoInputs.find(r => r.checked);
  return checked ? checked.value : 'academia';
}
function getSelectedBodyPart() {
  const checked = bodyPartInputs.find(r => r.checked);
  return checked ? checked.value : 'padrao';
}

function getPlanSet(sexo, treino) {
  if (sexo === 'masculino') {
    if (treino === 'calistenia') return planosCalisteniaMasculino;
    if (treino === 'casa') return planosCasaMasculino;
    return planosAcademiaMasculino;
  }

  if (treino === 'calistenia') return planosCalisteniaFeminino;
  if (treino === 'casa') return planosCasaFeminino;
  return planosAcademiaFeminino;
}

const bodyPartMatchers = {
  peito: /\b(supino|crucifixo|flexao|mergulho)\b/,
  costas: /\b(puxada|remada|barra fixa|barra supinada|pullover|extensao lombar)\b/,
  ombros: /\b(desenvolvimento|elevacao lateral|elevacao frontal|flexao pike)\b/,
  bracos: /\b(rosca|triceps|biceps|flexao fechada|mergulho|flexao)\b/,
  pernas: /\b(agachamento|leg press|extensora|flexora|stiff|afundo|passada|panturrilha|sumo|quadriceps|pernas|posterior)\b/,
  gluteos: /\b(glute|pelvica|quadril|hip thrust|abdutora|coice|afundo|passada|bulgaro|sumo|agachamento|stiff)\b/,
  abdomen: /\b(abdomen|abdominal|prancha|elevacao de pernas)\b/,
  panturrilhas: /\bpanturrilha\b/
};
const bodyPartLabels = {
  peito: 'Peito',
  costas: 'Costas',
  ombros: 'Ombros',
  bracos: 'Braços',
  pernas: 'Pernas',
  gluteos: 'Glúteos',
  abdomen: 'Abdômen',
  panturrilhas: 'Panturrilhas'
};
const dayLabels = {
  segunda: 'Segunda-feira',
  terca: 'Terça-feira',
  quarta: 'Quarta-feira',
  quinta: 'Quinta-feira',
  sexta: 'Sexta-feira',
  sabado: 'Sábado',
  domingo: 'Domingo'
};

function matchesBodyPart(item, bodyPart) {
  if (bodyPart === 'padrao') return true;

  const name = normalize(item.name);
  if (name.includes('flexao pike') && (bodyPart === 'peito' || bodyPart === 'bracos')) {
    return false;
  }

  return bodyPartMatchers[bodyPart]?.test(name) || false;
}

/* =========================================================
   Feedback ao trocar o dia
   ========================================================= */
diaInputs.forEach(radio => {
  radio.addEventListener('change', () => {
    const selected = getSelectedDia();
    preview.textContent = selected ? 'Dia selecionado: ' + selected : '';
  });
});

/* =========================================================
   Renderização do plano
   ========================================================= */
function renderPlanStructured(plan, showCardio = false, bodyPart = 'padrao') {
  resultado.innerHTML = '';
  const items = (plan.items || []).filter(item => matchesBodyPart(item, bodyPart));

  const title = document.createElement('strong');
  title.textContent = plan.title;
  title.style.display = 'block';
  title.style.marginBottom = '10px';
  title.style.color = 'var(--accent-2)';
  resultado.appendChild(title);

  if (!plan.items || plan.items.length === 0) {
    const msg = document.createElement('p');
    msg.textContent = 'Dia de descanso — aproveite para recuperar as energias.';
    msg.style.margin = '4px 0 0';
    resultado.appendChild(msg);
  } else if (items.length === 0) {
    const msg = document.createElement('p');
    msg.textContent = 'Não há exercícios deste grupo muscular no treino selecionado.';
    msg.style.margin = '4px 0 0';
    resultado.appendChild(msg);
  }

  const ul = document.createElement('ul');
  ul.className = 'plan-list';

  for (const item of items) {
    const li = document.createElement('li');
    li.className = 'plan-item';
    li.dataset.key = item.key;

    const img = document.createElement('img');
    const imageId = exerciseImageIds[item.key];
    const imageRoot = imageId ? `images/exercises/${imageId}` : null;
    const exerciseImages = imageRoot ? [`${imageRoot}/0.jpg`, `${imageRoot}/1.jpg`] : [];
    img.src = exerciseImages[0] || fallbackImage;
    img.alt = item.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.dataset.gallery = JSON.stringify(exerciseImages);
    img.dataset.fallback = exerciseImages.length ? 'false' : 'true';
    img.addEventListener('error', () => {
      if (img.dataset.fallback === 'false') {
        img.dataset.fallback = 'true';
        img.src = fallbackImage;
      }
    });

    const meta = document.createElement('div');
    meta.className = 'meta';
    const ex = document.createElement('div');
    ex.className = 'exercise';
    ex.textContent = item.name;
    const st = document.createElement('div');
    st.className = 'sets';
    st.textContent = item.day
      ? `${item.day} · ${item.sets}`
      : item.sets;
    meta.appendChild(ex);
    meta.appendChild(st);

    const handle = document.createElement('span');
    handle.className = 'drag-handle';
    handle.setAttribute('aria-hidden', 'true');
    handle.textContent = '≡';

    const completion = document.createElement('input');
    completion.type = 'checkbox';
    completion.className = 'completion-checkbox';
    completion.setAttribute('aria-label', `Marcar ${item.name} como realizado`);
    completion.addEventListener('change', () => {
      li.classList.toggle('is-complete', completion.checked);
    });

    li.appendChild(img);
    li.appendChild(meta);
    li.appendChild(completion);
    li.appendChild(handle);
    ul.appendChild(li);
  }

  if (items.length > 0) {
    resultado.appendChild(ul);
    setupDragAndDrop(ul);
  }

  if (showCardio) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = cardioHTML;
    resultado.appendChild(wrapper);
  }
}

/* =========================================================
   Handler de submit
   ========================================================= */
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const sexo   = getSelectedSexo();
  const treino = getSelectedTreino();
  const bodyPart = getSelectedBodyPart();

  const planosSelecionados = getPlanSet(sexo, treino);
  if (bodyPart !== 'padrao') {
    const items = Object.entries(planosSelecionados).flatMap(([day, plan]) =>
      (plan.items || [])
        .filter(item => matchesBodyPart(item, bodyPart))
        .map(item => ({ ...item, day: dayLabels[day] }))
    );

    renderPlanStructured({
      title: `Treinos da semana – ${bodyPartLabels[bodyPart]}`,
      items
    });
    return;
  }

  const dia = getSelectedDia();
  if (!dia) {
    resultado.innerHTML = '<span class="erro">Por favor, selecione um dia.</span>';
    return;
  }

  const chave = getDayKey(dia);
  if (!chave) {
    resultado.textContent = 'Não foi possível identificar o dia selecionado.';
    return;
  }

  const plano = planosSelecionados[chave];
  if (!plano) {
    resultado.innerHTML =
      '<span class="erro">Perdão, esta combinação de sexo e tipo de treino ainda não está disponível.</span>';
    return;
  }

  renderPlanStructured(plano, treino === 'academia');
});

/* =========================================================
   Drag and drop
   ========================================================= */
function setupDragAndDrop(list) {
  let dragged = null;
  let activePointerId = null;

  function moveDraggedItem(clientX, clientY) {
    if (!dragged) return;
    const target = document.elementFromPoint(clientX, clientY)?.closest('.plan-item');
    if (!target || target === dragged || target.parentElement !== list) return;

    const rect = target.getBoundingClientRect();
    const insertAfter = clientY > rect.top + rect.height / 2;
    list.insertBefore(dragged, insertAfter ? target.nextSibling : target);
  }

  function finishPointerDrag(pointerId) {
    if (!dragged || pointerId !== activePointerId) return;
    dragged.classList.remove('dragging');
    dragged = null;
    activePointerId = null;
  }

  list.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || dragged) return;
    const handle = event.target.closest('.drag-handle');
    if (!handle) return;

    dragged = handle.closest('.plan-item');
    activePointerId = event.pointerId;
    dragged.classList.add('dragging');
    event.preventDefault();
  });

  document.addEventListener('pointermove', (event) => {
    if (event.pointerId !== activePointerId) return;
    moveDraggedItem(event.clientX, event.clientY);
  });

  document.addEventListener('pointerup', (event) => {
    finishPointerDrag(event.pointerId);
  });

  document.addEventListener('pointercancel', (event) => {
    finishPointerDrag(event.pointerId);
  });
}

/* =========================================================
   Lightbox
   ========================================================= */
(function setupLightbox() {
  let overlay, imgEl, closeBtn, prevBtn, nextBtn;
  let currentIndex = -1;
  let currentPairStart = 0;
  let imagesList = [];
  let lastFocused = null;
  let animationInterval = null;
  let isAnimating = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Visualização ampliada');
    overlay.tabIndex = -1;

    const inner = document.createElement('div');
    inner.className = 'lightbox-inner';

    imgEl = document.createElement('img');
    imgEl.alt = '';

    closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.type = 'button';
    closeBtn.textContent = 'Fechar';
    closeBtn.addEventListener('click', closeLightbox);

    const animationToggle = document.createElement('button');
    animationToggle.className = 'lightbox-toggle';
    animationToggle.type = 'button';
    animationToggle.addEventListener('click', toggleAnimation);
    overlay.animationToggle = animationToggle;

    prevBtn = document.createElement('button');
    prevBtn.className = 'lightbox-nav lightbox-prev';
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Anterior');
    prevBtn.innerHTML = '‹';
    prevBtn.addEventListener('click', showPrev);

    nextBtn = document.createElement('button');
    nextBtn.className = 'lightbox-nav lightbox-next';
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Próxima');
    nextBtn.innerHTML = '›';
    nextBtn.addEventListener('click', showNext);

    inner.appendChild(imgEl);
    overlay.appendChild(inner);
    overlay.appendChild(closeBtn);
    overlay.appendChild(prevBtn);
    overlay.appendChild(nextBtn);
    overlay.appendChild(animationToggle);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeLightbox();
    });

    document.body.appendChild(overlay);
  }

  function openLightbox(src, alt, index = -1, list = []) {
    if (!overlay) createOverlay();
    lastFocused = document.activeElement;
    imagesList = list;
    currentIndex = index;
    currentPairStart = Math.floor(index / 2) * 2;

    imgEl.src = src;
    imgEl.alt = alt || '';

    overlay.classList.add('open');
    overlay.focus();

    prevBtn.style.display = currentPairStart > 0 ? 'flex' : 'none';
    nextBtn.style.display = currentPairStart + 2 < imagesList.length ? 'flex' : 'none';

    document.addEventListener('keydown', keyHandler);
    if (!reducedMotion.matches && imagesList.length > 1) startAnimation();
    else updateAnimationButton();
  }

  function closeLightbox() {
    if (!overlay) return;
    stopAnimation();
    overlay.classList.remove('open');
    imgEl.src = '';
    document.removeEventListener('keydown', keyHandler);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function keyHandler(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'ArrowLeft')  showPrev();
    else if (e.key === 'ArrowRight') showNext();
  }

  function showPrev() {
    if (currentPairStart <= 0) return;
    currentPairStart -= 2;
    currentIndex = currentPairStart;
    showCurrentImage();
  }

  function showNext() {
    if (currentPairStart + 2 >= imagesList.length) return;
    currentPairStart += 2;
    currentIndex = currentPairStart;
    showCurrentImage();
  }

  function showCurrentImage() {
    const image = imagesList[currentIndex];
    if (!image) return;
    imgEl.src = image.src;
    imgEl.alt = image.alt || '';
    prevBtn.style.display = currentPairStart > 0 ? 'flex' : 'none';
    nextBtn.style.display = currentPairStart + 2 < imagesList.length ? 'flex' : 'none';
  }

  function updateAnimationButton() {
    const button = overlay?.animationToggle;
    if (!button) return;
    button.innerHTML = isAnimating
      ? '<span aria-hidden="true">Ⅱ</span> Pausar'
      : '<span aria-hidden="true">▶</span> Animar';
    button.setAttribute('aria-label', isAnimating ? 'Pausar animação' : 'Iniciar animação');
    button.setAttribute('aria-pressed', String(isAnimating));
  }

  function startAnimation() {
    if (animationInterval || imagesList.length <= 1) return;
    isAnimating = true;
    updateAnimationButton();
    animationInterval = window.setInterval(() => {
      const nextIndex = currentIndex === currentPairStart ? currentPairStart + 1 : currentPairStart;
      if (nextIndex >= imagesList.length) {
        stopAnimation();
        return;
      }
      currentIndex = nextIndex;
      showCurrentImage();
    }, 1200);
  }

  function stopAnimation() {
    window.clearInterval(animationInterval);
    animationInterval = null;
    isAnimating = false;
    updateAnimationButton();
  }

  function toggleAnimation() {
    if (isAnimating) stopAnimation();
    else startAnimation();
  }

  document.getElementById('resultado').addEventListener('click', (e) => {
    const clickedImg = e.target.closest && e.target.closest('img');
    if (!clickedImg) return;

    const visibleImgs = Array.from(document.querySelectorAll('#resultado img'));
    const list = [];
    let idx = 0;
    visibleImgs.forEach((image) => {
      const gallery = JSON.parse(image.dataset.gallery || '[]');
      const sources = gallery.length ? gallery : [image.src];
      if (image === clickedImg) idx = list.length;
      sources.forEach((src, imageIndex) => {
        list.push({ src, alt: `${image.alt}, posição ${imageIndex + 1}` });
      });
    });

    openLightbox(clickedImg.src, clickedImg.alt, idx, list);
  });
})();