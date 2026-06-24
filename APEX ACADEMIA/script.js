
const exercisesDB = {
    peito: {
        portions: {
            all: "Todas as Porções",
            clavicular: "Porção Clavicular (Superior)",
            esternocostal: "Porção Esternocostal",
            costal: "Porção Inferior"
        },
        exercises: [
            {
                name: "Supino Inclinado com Halteres",
                portion: "clavicular",
                focus: "Fibras superiores.",
                setup: "Banco inclinado de 30º a 45º, cotovelos alinhados.",
                cue: "Aproxima os bíceps no topo.",
                img: "imagens/supino-inclinado-halteres.jpg"
            },
            {
                name: "Supino Reto com Barra",
                portion: "esternocostal",
                focus: "Porção média.",
                setup: "Deitado plano no banco, adução de escápulas ativa.",
                cue: "Empurre a barra verticalmente.",
                img: "imagens/supino-reto-barra.jpg"
            },
            {
                name: "Supino Máquina Pegada Neutra",
                portion: "costal",
                focus: "Porção inferior e isolamento.",
                setup: "Ajuste o assento para que as manoplas fiquem na linha inferior do peito.",
                cue: "Esmague a porção inferior no pico de contração.",
                img: "imagens/supino-maquina-neutro.jpg"
            }
        ]
    },
    costas: {
        portions: {
            all: "Todas as Porções",
            latissimo: "Latíssimo (Foco em Largura)",
            trapezio: "Parte Alta / Trapézio (Foco em Espessura)"
        },
        exercises: [
            {
                name: "Puxada Triângulo",
                portion: "latissimo",
                focus: "Fibras inferiores do latíssimo.",
                setup: "Mantenha o tronco levemente inclinado para trás de forma estática.",
                cue: "Puxe direcionando o triângulo para o peito inferior.",
                img: "imagens/puxada-triangulo.jpg"
            },
            {
                name: "Pulldown",
                portion: "latissimo",
                focus: "Fibras do latíssimo sob alongamento.",
                setup: "Mantenha o quadril empurrado para trás, braços levemente semi-flexionados.",
                cue: "Realize a extensão de ombro puxando com os cotovelos.",
                img: "imagens/pulldown.jpg"
            },
            {
                name: "Puxada Unilateral no Banco",
                portion: "latissimo",
                focus: "Trabalho unilateral de latíssimo.",
                setup: "Banco posicionado ao lado do cabo para estabilização perfeita.",
                cue: "Puxe o cotovelo em direção ao bolso da calça.",
                img: "imagens/puxada-unilateral-banco.jpg"
            },
            {
                name: "Remada Curvada",
                portion: "trapezio",
                focus: "Espessura total de trapézio e romboides.",
                setup: "Pés firmes, joelhos semi-flexionados, inclinação de tronco a 45º.",
                cue: "Puxe a barra em direção ao umbigo esmagando as escápulas.",
                img: "imagens/remada-curvada.jpg"
            },
            {
                name: "Remada com Peito Apoiado",
                portion: "trapezio",
                focus: "Isolamento da parte alta das costas.",
                setup: "Apoie o esterno no acolchoado do banco inclinado.",
                cue: "Inicie o movimento pelas escápulas e finalize com os cotovelos.",
                img: "imagens/remada-peito-apoiado.jpg"
            },
            {
                name: "Puxada com Barra",
                portion: "trapezio",
                focus: "Fibras superiores e largura.",
                setup: "Pegada pronada aberta na barra da polia alta.",
                cue: "Puxe direcionando os cotovelos para fora e para baixo.",
                img: "imagens/puxada-barra.jpg"
            }
        ]
    },
    biceps: {
        portions: {
            all: "Todas as Porções",
            curta: "Cabeça Curta (Foco Interno)",
            longa: "Cabeça Longa (Foco Externo / Pico)"
        },
        exercises: [
            {
                name: "Rosca Bayesian",
                portion: "longa",
                focus: "Isolamento mecânico sob máximo alongamento.",
                setup: "De costas para a polia baixa, dê um passo à frente.",
                cue: "Puxe o cabo mantendo o cotovelo atrás da linha do corpo.",
                img: "imagens/rosca-bayesian.jpg"
            },
            {
                name: "Rosca Alternada",
                portion: "longa",
                focus: "Estímulo completo de bíceps com supinação.",
                setup: "Sentado ou em pé, segure os halteres de forma neutra.",
                cue: "Rode a palma da mão para cima durante a subida.",
                img: "imagens/rosca-alternada.jpg"
            },
            {
                name: "Rosca Direta na Polia",
                portion: "curta",
                focus: "Tensão contínua por cabos.",
                setup: "Em pé, de frente para a polia baixa com barra reta ou W.",
                cue: "Mantenha os cotovelos travados ao lado das costelas.",
                img: "imagens/rosca-direta-polia.jpg"
            }
        ]
    },
    triceps: {
        portions: {
            all: "Todas as Porções",
            longa: "Cabeça Longa (Foco em Volume Posterior)",
            lateral: "Cabeça Lateral / Medial"
        },
        exercises: [
            {
                name: "Pulley Tradicional com Barra ou Corda",
                portion: "lateral",
                focus: "Foco em porções externas.",
                setup: "Posicione o cabo no alto, ombros estabilizados.",
                cue: "Estenda completamente os braços apontando as mãos para o chão.",
                img: "imagens/pulley-tradicional.jpg"
            },
            {
                name: "Tríceps Francês com Corda",
                portion: "longa",
                focus: "Cabeça longa sob estiramento.",
                setup: "Cabo posicionado embaixo ou na altura média, puxe acima da cabeça.",
                cue: "Estenda os braços verticalmente mantendo os cotovelos apontados para a frente.",
                img: "imagens/triceps-frances-corda.jpg"
            }
        ]
    },
    pernas: {
        portions: {
            all: "Todas as Porções",
            quadriceps: "Quadríceps",
            posterior: "Posterior de Coxa",
            adutores: "Adutores"
        },
        exercises: [
            {
                name: "Agachamento",
                portion: "quadriceps",
                focus: "Estímulo global da coxa.",
                setup: "Pés na largura dos ombros, agache quebrando o paralelo.",
                cue: "Empurre o chão com a parte média do pé.",
                img: "imagens/agachamento.jpg"
            },
            {
                name: "Leg Press",
                portion: "quadriceps",
                focus: "Trabalho seguro com grande amplitude.",
                setup: "Apoie os pés na plataforma na largura do quadril.",
                cue: "Destrave a máquina e desça de forma controlada até quase 90º.",
                img: "imagens/leg-press.jpg"
            },
            {
                name: "Extensora",
                portion: "quadriceps",
                focus: "Isolamento em encurtamento máximo.",
                setup: "Sente-se com as costas bem apoiadas no encosto.",
                cue: "Estenda completamente as pernas e segure por 1 segundo no topo.",
                img: "imagens/extensora.jpg"
            },
            {
                name: "Mesa Flexora",
                portion: "posterior",
                focus: "Trabalho de posterior em flexão de joelho.",
                setup: "Deitado em decúbito ventral, ajuste o rolo logo acima do tendão.",
                cue: "Puxe o calcanhar em direção ao glúteo de forma firme.",
                img: "imagens/mesa-flexora.jpg"
            },
            {
                name: "Cadeira Flexora",
                portion: "posterior",
                focus: "Foco sob alongamento do posterior.",
                setup: "Sentado, trave o apoio de coxas firmemente.",
                cue: "Pressione o rolo para baixo e para trás controlando a subida.",
                img: "imagens/cadeira-flexora.jpg"
            },
            {
                name: "Cadeira Adutora",
                portion: "adutores",
                focus: "Isolamento da porção interna da coxa.",
                setup: "Ajuste os apoios para a máxima amplitude confortável.",
                cue: "Aproxime as pernas até que os apoios se encontrem no meio.",
                img: "imagens/cadeira-adutora.jpg"
            }
        ]
    }
};

// --- BASE DE DADOS DAS FICHAS DE TREINO ---
const workoutMethods = {
    // MÉTODO 1: Divisão ABC — 3 séries
    ABC: {
        days: [
            "Segunda (Costas e Bíceps)",
            "Terça (Pernas Completas)",
            "Quarta (Peito, Ombro e Tríceps)",
            "Quinta (Descanso)"
        ],
        exercises: {
            "Segunda (Costas e Bíceps)": [
                { id: 101, name: "Puxada Triângulo",          target: "Latíssimo",               setsCount: 3 },
                { id: 102, name: "Pulldown",                   target: "Latíssimo",               setsCount: 3 },
                { id: 103, name: "Puxada Unilateral no Banco", target: "Latíssimo",               setsCount: 3 },
                { id: 104, name: "Remada Curvada",             target: "Trapézio / Costas Altas", setsCount: 3 },
                { id: 105, name: "Remada com Peito Apoiado",   target: "Trapézio / Costas Altas", setsCount: 3 },
                { id: 106, name: "Puxada com Barra",           target: "Trapézio / Costas Altas", setsCount: 3 },
                { id: 107, name: "Rosca Bayesian",             target: "Bíceps (Cabeça Longa)",   setsCount: 3 },
                { id: 108, name: "Rosca Alternada",            target: "Bíceps (Geral)",          setsCount: 3 },
                { id: 109, name: "Rosca Direta na Polia",      target: "Bíceps (Cabeça Curta)",   setsCount: 3 }
            ],
            "Terça (Pernas Completas)": [
                { id: 110, name: "Agachamento",     target: "Quadríceps",            setsCount: 3 },
                { id: 111, name: "Leg Press",       target: "Quadríceps / Geral",    setsCount: 3 },
                { id: 112, name: "Extensora",       target: "Quadríceps (Isolador)", setsCount: 3 },
                { id: 113, name: "Mesa Flexora",    target: "Posterior de Coxa",     setsCount: 3 },
                { id: 114, name: "Cadeira Flexora", target: "Posterior de Coxa",     setsCount: 3 },
                { id: 115, name: "Cadeira Adutora", target: "Adutores",              setsCount: 3 }
            ],
            "Quarta (Peito, Ombro e Tríceps)": [
                { id: 116, name: "Supino Inclinado com Halteres",        target: "Peitoral Clavicular",   setsCount: 3 },
                { id: 117, name: "Supino Reto com Barra",                target: "Peitoral Esternocostal",setsCount: 3 },
                { id: 118, name: "Supino Máquina Pegada Neutra",         target: "Peitoral Inferior",     setsCount: 3 },
                { id: 119, name: "Elevação Lateral (Ombro)",             target: "Deltoide Lateral",      setsCount: 3 },
                { id: 120, name: "Pulley Tradicional com Barra ou Corda",target: "Tríceps",               setsCount: 3 },
                { id: 121, name: "Tríceps Francês com Corda",            target: "Tríceps (Cabeça Longa)",setsCount: 3 }
            ],
            "Quinta (Descanso)": []
        }
    },

    // MÉTODO 2: Upper / Lower — 2 séries
    UL: {
        days: [
            "Segunda (Superiores / Upper)",
            "Terça (Pernas Completas / Lower)"
        ],
        exercises: {
            "Segunda (Superiores / Upper)": [
                { id: 201, name: "Puxada Triângulo",                     target: "Dorsal 1",         setsCount: 2 },
                { id: 202, name: "Remada Curvada",                       target: "Dorsal 2",         setsCount: 2 },
                { id: 203, name: "Supino Reto com Barra",                target: "Peito 1",          setsCount: 2 },
                { id: 204, name: "Supino Inclinado com Halteres",        target: "Peito 2",          setsCount: 2 },
                { id: 205, name: "Rosca Bayesian",                       target: "Bíceps",           setsCount: 2 },
                { id: 206, name: "Pulley Tradicional com Barra ou Corda",target: "Tríceps",          setsCount: 2 },
                { id: 207, name: "Elevação Lateral (Ombro)",             target: "Deltoide Lateral", setsCount: 2 }
            ],
            "Terça (Pernas Completas / Lower)": [
                { id: 208, name: "Agachamento",     target: "Quadríceps 1",        setsCount: 2 },
                { id: 209, name: "Leg Press",       target: "Quadríceps 2",        setsCount: 2 },
                { id: 210, name: "Extensora",       target: "Quadríceps Isolador", setsCount: 2 },
                { id: 211, name: "Mesa Flexora",    target: "Posterior de Coxa",   setsCount: 2 },
                { id: 212, name: "Cadeira Flexora", target: "Posterior de Coxa",   setsCount: 2 },
                { id: 213, name: "Cadeira Adutora", target: "Adutores",            setsCount: 2 }
            ]
        }
    }
};

// --- ESTADOS GLOBAIS ---
let activeMuscleGroup = 'peito';
let activePortion     = 'all';
let currentMethod     = 'ABC';
let activeDayIndex    = 0;
let userProgress      = {};
let isDarkMode        = true;
let fontSizeLevel     = 100;
let highContrastMode  = false;
let activeSlideIndex  = 0;

// --- LOGIN ---
function handleLogin(event) {
    event.preventDefault();
    const ra = document.getElementById('login-ra').value;
    if (ra === '22551625' || ra.length > 3) {
        bypassLogin();
    } else {
        alert("RA inválido. Use o RA do estudante!");
    }
}

function bypassLogin() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    initializeAll();
}

function initializeAll() {
    lucide.createIcons();
    selectMuscleGroup('peito');
    initProgressStorage();
    renderFichaTabs();
    renderFicha();
    startCarouselAutoPlay();
}

// --- IMAGENS DO PAINEL MUSCULAR ---
function updateMusclePanelImage(group) {
    document.querySelectorAll('.muscle-panel').forEach(p => p.classList.add('hidden'));

    const panel = document.getElementById('panel-' + group);
    if (!panel) return;

    panel.classList.remove('hidden');

    const img   = panel.querySelector('img');
    const label = panel.querySelector('.fallback-label');

    if (img && img.getAttribute('src') && img.getAttribute('src') !== '') {
        if (label) label.classList.add('hidden');
        img.classList.remove('hidden');
    } else {
        if (img)   img.classList.add('hidden');
        if (label) label.classList.remove('hidden');
    }
}

function handleImageFallback(img) {
    img.classList.add('hidden');
    const label = img.closest('.muscle-panel')?.querySelector('.fallback-label');
    if (label) label.classList.remove('hidden');
}

// --- NAVEGAÇÃO DE ABAS ---
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    document.getElementById('tab-' + tabId).classList.remove('hidden');

    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
        btn.className = "nav-tab-btn px-4 py-2 rounded-lg text-xs font-black text-slate-400 transition-all uppercase tracking-wider";
    });
    document.getElementById('nav-btn-' + tabId).className =
        "nav-tab-btn px-4 py-2 rounded-lg text-xs font-black bg-slate-950 text-neon border border-neon/20 transition-all uppercase tracking-wider";
}

// --- ATLAS BIOMECÂNICO ---
function selectMuscleGroup(group) {
    activeMuscleGroup = group;
    activePortion     = 'all';

    document.querySelectorAll('.muscle-group-btn').forEach(btn => {
        btn.className = "muscle-group-btn flex items-center justify-between p-3 rounded-lg bg-cardBg border border-slate-800 text-slate-300 text-sm transition-all";
    });
    document.getElementById('btn-group-' + group).className =
        "muscle-group-btn flex items-center justify-between p-3 rounded-lg bg-neon text-slate-950 font-bold text-sm transition-all";

    updateMusclePanelImage(group);

    const container = document.getElementById('portions-container');
    container.innerHTML = '';
    const pData = exercisesDB[group].portions;

    Object.keys(pData).forEach(key => {
        const btn = document.createElement('button');
        btn.className = `px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
            key === activePortion
                ? 'bg-neon/15 text-neon border-neon/40'
                : 'bg-slate-900 text-slate-400 border-slate-800'
        }`;
        btn.innerText = pData[key];
        btn.onclick   = () => selectPortion(key);
        btn.id        = 'btn-portion-' + key;
        container.appendChild(btn);
    });

    renderExercises();
}

function selectPortion(portionKey) {
    activePortion = portionKey;
    const pData   = exercisesDB[activeMuscleGroup].portions;

    Object.keys(pData).forEach(key => {
        const btn = document.getElementById('btn-portion-' + key);
        if (btn) {
            btn.className = key === portionKey
                ? "px-3 py-1 rounded-lg text-xs font-bold border bg-neon/15 text-neon border-neon/40 transition-all"
                : "px-3 py-1 rounded-lg text-xs font-bold border bg-slate-900 text-slate-400 border-slate-800 transition-all";
        }
    });

    renderExercises();
}

function renderExercises() {
    const container = document.getElementById('exercises-list');
    container.innerHTML = '';

    const raw      = exercisesDB[activeMuscleGroup].exercises;
    const filtered = activePortion === 'all' ? raw : raw.filter(e => e.portion === activePortion);

    filtered.forEach(ex => {
        const card = document.createElement('div');
        card.className = "bg-cardBg rounded-2xl border border-slate-800 overflow-hidden flex flex-col";

        // Bloco da foto do exercício
        const imgBlock = ex.img
            ? `<div class="w-full bg-slate-900 border-b border-slate-800">
                   <img
                       src="${ex.img}"
                       alt="${ex.name}"
                       class="w-full h-44 object-cover"
                       onerror="this.closest('.exercise-img-block').style.display='none'"
                   >
               </div>`
            : '';

        card.innerHTML = `
            ${imgBlock ? `<div class="exercise-img-block">${imgBlock.replace('<div class="w-full', '<div class="w-full')}</div>` : ''}
            <div class="p-5 space-y-3 flex flex-col justify-between flex-1">
                <div class="space-y-1">
                    <div class="flex justify-between items-start gap-2">
                        <h4 class="font-bold text-slate-100 leading-tight">${ex.name}</h4>
                        <span class="shrink-0 px-2 py-0.5 bg-neon/10 border border-neon/30 text-[9px] font-bold text-neon uppercase rounded">${ex.portion}</span>
                    </div>
                    <p class="text-[11px] text-neon font-semibold">${ex.focus}</p>
                    <p class="text-xs text-slate-400 border-t border-slate-800 pt-2">${ex.setup}</p>
                </div>
                <div class="bg-slate-950 p-2 rounded-lg text-[11px] italic text-slate-300">"${ex.cue}"</div>
            </div>
        `;
        container.appendChild(card);
    });

    lucide.createIcons();
}

// --- FICHA ATIVA ---
function changeMethod(method) {
    currentMethod  = method;
    activeDayIndex = 0;

    document.getElementById('btn-method-ABC').className = method === 'ABC'
        ? 'px-3 py-1 text-xs font-black rounded transition-all uppercase bg-neon text-slate-950'
        : 'px-3 py-1 text-xs font-black rounded transition-all uppercase text-slate-400';
    document.getElementById('btn-method-UL').className = method === 'UL'
        ? 'px-3 py-1 text-xs font-black rounded transition-all uppercase bg-neon text-slate-950'
        : 'px-3 py-1 text-xs font-black rounded transition-all uppercase text-slate-400';

    renderFichaTabs();
    renderFicha();
}

function initProgressStorage() {
    ['ABC', 'UL'].forEach(m => {
        userProgress[m] = {};
        workoutMethods[m].days.forEach(day => {
            userProgress[m][day] = {};
            workoutMethods[m].exercises[day].forEach(ex => {
                userProgress[m][day][ex.id] = Array(ex.setsCount).fill(null).map(() => ({ weight: "", done: false }));
            });
        });
    });
}

function renderFichaTabs() {
    const container = document.getElementById('days-container');
    container.innerHTML = '';

    workoutMethods[currentMethod].days.forEach((day, idx) => {
        const isActive = activeDayIndex === idx;
        const btn = document.createElement('button');
        btn.className = `px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
            isActive
                ? 'bg-neon/15 text-neon border-neon/40'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
        }`;
        btn.innerText = day;
        btn.onclick   = () => {
            activeDayIndex = idx;
            renderFichaTabs();
            renderFicha();
        };
        container.appendChild(btn);
    });
}

function renderFicha() {
    const container = document.getElementById('active-exercises-container');
    container.innerHTML = '';

    const activeDay = workoutMethods[currentMethod].days[activeDayIndex];
    const exercises = workoutMethods[currentMethod].exercises[activeDay];

    if (!exercises || exercises.length === 0) {
        container.innerHTML = `
            <div class="p-8 text-center bg-slate-900/40 rounded-xl border border-dashed border-slate-800">
                <i data-lucide="sun-moon" class="w-8 h-8 text-neon mx-auto mb-2 opacity-55"></i>
                <p class="text-neon text-sm font-black uppercase">Dia de Descanso Ativo</p>
                <p class="text-slate-500 text-xs mt-1">Aproveite para focar em regeneração metabólica e alongamento.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    exercises.forEach(ex => {
        const block = document.createElement('div');
        block.className = "bg-cardBg p-4 rounded-xl border border-slate-800 space-y-3";

        let setsHTML = '';
        const setsData = userProgress[currentMethod][activeDay][ex.id];

        setsData.forEach((set, setIdx) => {
            setsHTML += `
                <div class="flex justify-between items-center p-2 bg-slate-950/60 rounded-lg">
                    <span class="text-xs font-bold text-slate-400">Série ${setIdx + 1}</span>
                    <div class="flex gap-2">
                        <input type="number" placeholder="kg" value="${set.weight}"
                            onchange="updateWeight('${activeDay}', ${ex.id}, ${setIdx}, this.value)"
                            class="w-16 bg-slate-900 border border-slate-800 text-xs text-center rounded focus:outline-none">
                        <button onclick="toggleSetDone('${activeDay}', ${ex.id}, ${setIdx})"
                            class="p-1 rounded ${set.done ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-500'}">
                            <i data-lucide="${set.done ? 'check-circle' : 'circle'}" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            `;
        });

        block.innerHTML = `
            <div class="flex justify-between items-center">
                <h4 class="font-bold text-xs">${ex.name}</h4>
                <span class="text-[9px] uppercase font-bold text-slate-500">${ex.target}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${setsHTML}</div>
        `;
        container.appendChild(block);
    });

    lucide.createIcons();
}

function updateWeight(day, exId, setIdx, val) {
    userProgress[currentMethod][day][exId][setIdx].weight = val;
}

function toggleSetDone(day, exId, setIdx) {
    const set = userProgress[currentMethod][day][exId][setIdx];
    set.done = !set.done;
    renderFicha();
    if (set.done) { setTimerPreset(120); startTimer(); }
}

// --- TIMER DE DESCANSO ---
let timerInterval         = null;
let timerRemainingSeconds = 120;
let timerIsRunning        = false;
let isMuted               = false;

function updateTimerDisplay() {
    const m = Math.floor(timerRemainingSeconds / 60).toString().padStart(2, '0');
    const s = (timerRemainingSeconds % 60).toString().padStart(2, '0');
    document.getElementById('timer-display').innerText = `${m}:${s}`;
}

function toggleTimer() { if (timerIsRunning) stopTimer(); else startTimer(); }

function startTimer() {
    if (timerIsRunning) return;
    timerIsRunning = true;
    document.getElementById('timer-status').innerText    = "A descansar...";
    document.getElementById('btn-timer-start').innerText = "Pausar";
    timerInterval = setInterval(() => {
        if (timerRemainingSeconds > 0) { timerRemainingSeconds--; updateTimerDisplay(); }
        else { triggerTimerAlert(); }
    }, 1000);
}

function stopTimer() {
    timerIsRunning = false;
    clearInterval(timerInterval);
    document.getElementById('timer-status').innerText    = "Pausado";
    document.getElementById('btn-timer-start').innerText = "Iniciar";
}

function resetTimer()        { stopTimer(); timerRemainingSeconds = 120; updateTimerDisplay(); }
function setTimerPreset(sec) { stopTimer(); timerRemainingSeconds = sec; updateTimerDisplay(); }

function toggleMute() {
    isMuted = !isMuted;
    document.getElementById('btn-mute').innerHTML =
        `<i data-lucide="${isMuted ? 'volume-x' : 'volume-2'}" class="w-4 h-4"></i>`;
    lucide.createIcons();
}

function triggerTimerAlert() {
    stopTimer();
    if (!isMuted) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            osc.connect(ctx.destination);
            osc.frequency.value = 880;
            osc.start();
            setTimeout(() => osc.stop(), 500);
        } catch(e) {}
    }
    document.getElementById('custom-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('custom-modal').classList.add('hidden');
    resetTimer();
}

// --- CALCULADORA 1RM ---
function calculateOneRepMax() {
    const w  = parseFloat(document.getElementById('input-weight').value);
    const r  = parseInt(document.getElementById('input-reps').value);
    if (isNaN(w) || isNaN(r)) return;
    const rm = w * (1 + r / 30);
    document.getElementById('result-1rm').innerText  = `${rm.toFixed(1)} kg`;
    document.getElementById('weight-90').innerText   = `${(rm * 0.9).toFixed(1)} kg`;
    document.getElementById('weight-80').innerText   = `${(rm * 0.8).toFixed(1)} kg`;
    document.getElementById('weight-70').innerText   = `${(rm * 0.7).toFixed(1)} kg`;
}

// --- ACESSIBILIDADE E TEMAS ---
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    const body = document.getElementById('app-body');
    const icon = document.getElementById('theme-icon');
    if (isDarkMode) {
        body.classList.remove('bg-lightBg', 'text-slate-900');
        body.classList.add('bg-darkBg', 'text-slate-100');
        icon.setAttribute('data-lucide', 'sun');
    } else {
        body.classList.remove('bg-darkBg', 'text-slate-100');
        body.classList.add('bg-lightBg', 'text-slate-900');
        icon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
}

function toggleHighContrast() {
    highContrastMode = !highContrastMode;
    document.getElementById('app-body').classList.toggle('high-contrast', highContrastMode);
}

function changeFontSize(dir) {
    fontSizeLevel = Math.min(140, Math.max(80, fontSizeLevel + dir * 10));
    document.getElementById('main-content-container').style.fontSize = `${fontSizeLevel}%`;
}

function resetAccessibility() {
    highContrastMode = false;
    isDarkMode       = true;
    fontSizeLevel    = 100;
    const body = document.getElementById('app-body');
    body.classList.remove('high-contrast', 'bg-lightBg', 'text-slate-900');
    body.classList.add('bg-darkBg', 'text-slate-100');
    document.getElementById('main-content-container').style.fontSize = "100%";
    document.getElementById('theme-icon').setAttribute('data-lucide', 'sun');
    lucide.createIcons();
}

// --- CARROSSEL ---
function nextSlide() {
    activeSlideIndex = (activeSlideIndex + 1) % 2;
    document.getElementById('carousel-container').style.transform = `translateX(-${activeSlideIndex * 100}%)`;
}
function prevSlide() {
    activeSlideIndex = (activeSlideIndex - 1 + 2) % 2;
    document.getElementById('carousel-container').style.transform = `translateX(-${activeSlideIndex * 100}%)`;
}
function startCarouselAutoPlay() {
    setInterval(nextSlide, 6000);
}