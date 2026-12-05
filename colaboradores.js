// ========================================
// CONFIGURAÇÃO BASE (PADRÕES)
// ========================================

function obterConfiguracoesMesAtual() {
    const diasSemana = [
        "domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"
    ];

    const nomesMeses = [
        "janeiro", "fevereiro", "março", "abril", "maio", "junho",
        "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];

    // Obtém a data real do Brasil sem depender do fuso horário do navegador/servidor.
    const partesData = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
    }).formatToParts(new Date());

    const dataBrasil = Object.fromEntries(
        partesData
            .filter(parte => ['year', 'month', 'day'].includes(parte.type))
            .map(parte => [parte.type, Number(parte.value)])
    );

    const anoAtual = dataBrasil.year;
    const mesAtual = dataBrasil.month - 1;
    const diaAtual = dataBrasil.day;

    // Usa UTC apenas para calcular o calendário, evitando deslocamentos de fuso.
    const ultimoDiaMesAtual = new Date(Date.UTC(anoAtual, mesAtual + 1, 0));
    const diasRestantes = ultimoDiaMesAtual.getUTCDate() - diaAtual;
    const deveUsarProximoMes = diasRestantes <= 3;

    const ano = deveUsarProximoMes
        ? (mesAtual === 11 ? anoAtual + 1 : anoAtual)
        : anoAtual;
    const mes = deveUsarProximoMes ? (mesAtual + 1) % 12 : mesAtual;
    const primeiroDia = new Date(Date.UTC(ano, mes, 1));
    const ultimoDia = new Date(Date.UTC(ano, mes + 1, 0));
    const numeroMes = mes + 1;

    return {
        ano,
        numeroMes,
        nomeMes: nomesMeses[mes],
        mesConfig: [1, diasSemana[primeiroDia.getUTCDay()], ultimoDia.getUTCDate()],
        periodo: `01/${String(numeroMes).padStart(2, '0')}/${ano} a ${String(ultimoDia.getUTCDate()).padStart(2, '0')}/${String(numeroMes).padStart(2, '0')}/${ano}`,
        primeiroDiaMes: primeiroDia,
        ultimoDiaMes: ultimoDia,
        totalDias: ultimoDia.getUTCDate(),
        diaSemanaInicial: diasSemana[primeiroDia.getUTCDay()],
        usandoProximoMes: deveUsarProximoMes,
        diasRestantesMesAtual: diasRestantes
    };
}

const configMes = obterConfiguracoesMesAtual();
const mesConfig = configMes.mesConfig;
const periodo = configMes.periodo;
const intermediariosPadrao = [];
const jovensAprendizesPadrao = [];
let colaboradoresPadrao = [
  { nome: 'AISLA HOLLANA CRUZ', turno: '08:00', folgaFixa: 'quinta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'marco', dia: 25 } },
  { nome: 'ALEFE CHAGAS SILVA', turno: '15:00', folgaFixa: 'quinta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'abril', dia: 10 } },
  { nome: 'AMAURI SOARES DA ROCHA', turno: '15:00', folgaFixa: 'quarta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'maio', dia: 12 } },
  { nome: 'BEATRIZ GONÇALVES DA S.', turno: '08:00', folgaFixa: 'quarta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'janeiro', dia: 22 } },
  { nome: 'CARLOS EDUARDO (EXP.)', turno: '15:00', folgaFixa: 'terça', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'julho', dia: 5 } },
  { nome: 'GRACIENE SILVA DA PAZ', turno: '08:00', folgaFixa: 'sábado', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'fevereiro', dia: 14 } },
  { nome: 'JADISON SILVA ARAUJO', turno: '15:00', folgaFixa: 'segunda', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'junho', dia: 19 } },
  { nome: 'KARLA MAYARA RODRIGUES', turno: '15:00', folgaFixa: 'segunda', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'maio', dia: 3 } },
  { nome: 'LEANDRO ARAUJO DE A.', turno: '08:00', folgaFixa: 'sábado', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'abril', dia: 20 } },
  { nome: 'MARCOS VINICIUS P.', turno: '15:00', folgaFixa: 'terça', domingos: [], descansoExtra: [], ferias: [8, 30], aniversario: { mes: 'julho', dia: 9 } },
  { nome: 'MARIA EDUARDA C.', turno: '15:00', folgaFixa: null, domingos: [7, 14, 21, 28], descansoExtra: [1, 2, 8, 9, 15, 16, 22, 23, 29, 30], ferias: [], aniversario: { mes: 'agosto', dia: 30 } },
  { nome: 'MARIA EDUARDA SILVA M.', turno: '15:00', folgaFixa: 'terça', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'junho', dia: 7 } },
  { nome: 'PALOMA GABRIELA VIANA', turno: '15:00', folgaFixa: 'segunda', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'julho', dia: 23 } },
  { nome: 'PEDRO THAYRO MELO O.', turno: '15:00', folgaFixa: 'quarta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'marco', dia: 5 } },
  { nome: 'TAYNARA FELIPE DE FARIAS', turno: '15:00', folgaFixa: 'terça', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'maio', dia: 28 } },
  { nome: 'THALYSOM KAIQUE DOS S.', turno: '15:00', folgaFixa: 'quarta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'agosto', dia: 11 } },
  { nome: 'VICTOR DEIVID BORGES S.', turno: '08:00', folgaFixa: 'segunda', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'fevereiro', dia: 8 } },
  { nome: 'WANDERSON ALVES P.', turno: '08:00', folgaFixa: 'sexta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'janeiro', dia: 15 } },
  { nome: 'WEBERSON HENRIQUE D.', turno: '15:00', folgaFixa: 'sexta', domingos: [], descansoExtra: [], ferias: [], aniversario: { mes: 'marco', dia: 18 } },
];

let liderancaPadrao = [
  { nome: 'THIAGO DE SOUZA', cargo: 'Gerente', turno: 'I', folga: 'terça', folgasExtras: [], folgaDominical: [], ferias: [], aniversario: { mes: 'setembro', dia: 15 } },
  { nome: 'VANESSA', cargo: 'Coordenadora', turno: '08:00-16:20', folga: 'quarta', folgasExtras: [], folgaDominical: [], ferias: [], aniversario: { mes: 'outubro', dia: 22 } },
  { nome: 'RAYRA', cargo: 'Coordenadora', turno: '15:00-23:20', folga: 'quinta', folgasExtras: [], folgaDominical: [], ferias: [], aniversario: { mes: 'novembro', dia: 5 } }
];

const folgasMesReferencia = `${configMes.ano}-${String(configMes.numeroMes).padStart(2, '0')}`;

function chaveMesDoPeriodo(valor) {
    const inicio = String(valor || '').match(/^(?:\d{1,2})\/(\d{1,2})\/(\d{4})/);
    return inicio ? `${inicio[2]}-${String(inicio[1]).padStart(2, '0')}` : null;
}

function diasDaSemanaNoMes(diaSemanaLegado) {
    if (!diaSemanaLegado) return [];
    const normalizar = valor => String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const alvo = normalizar(diaSemanaLegado);
    const [ , diaSemanaInicial, ultimoDia] = mesConfig;
    const indiceInicial = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"]
        .findIndex(dia => normalizar(dia) === normalizar(diaSemanaInicial));
    const indiceAlvo = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"]
        .findIndex(dia => normalizar(dia) === alvo);
    if (indiceInicial < 0 || indiceAlvo < 0) return [];
    // Domingos continuam sendo definidos pelo campo próprio (domingos/folgaDominical).
    if (indiceAlvo === 0) return [];

    const dias = [];
    for (let numero = 1; numero <= ultimoDia; numero++) {
        if ((indiceInicial + numero - 1) % 7 === indiceAlvo) dias.push(numero);
    }
    return dias;
}

function normalizarFolgasDoMes(colaboradores, lideranca, mesSalvo, periodoSalvo) {
    const chaveSalva = mesSalvo || chaveMesDoPeriodo(periodoSalvo);
    const mesmosMes = !chaveSalva || chaveSalva === folgasMesReferencia;
    const ultimoDia = mesConfig[2];
    const preparar = (registro, campoLegado) => {
        const atualizado = { ...registro };
        if (Array.isArray(registro.folgas)) {
            atualizado.folgas = mesmosMes
                ? [...new Set(registro.folgas.map(Number).filter(dia => Number.isInteger(dia) && dia >= 1 && dia <= ultimoDia && new Date(Date.UTC(configMes.ano, configMes.numeroMes - 1, dia)).getUTCDay() !== 0))].sort((a, b) => a - b)
                : [];
        } else {
            atualizado.folgas = diasDaSemanaNoMes(registro[campoLegado]);
        }
        delete atualizado.folgaFixa;
        delete atualizado.folga;
        return atualizado;
    };

    return {
        colaboradores: (colaboradores || []).map(registro => preparar(registro, 'folgaFixa')),
        lideranca: (lideranca || []).map(registro => preparar(registro, 'folga')),
        folgasMes: folgasMesReferencia
    };
}

// Migra os padrões locais para a estrutura mensal antes de qualquer tela consumi-los.
{
    const padroesNormalizados = normalizarFolgasDoMes(colaboradoresPadrao, liderancaPadrao, folgasMesReferencia, periodo);
    colaboradoresPadrao = padroesNormalizados.colaboradores;
    liderancaPadrao = padroesNormalizados.lideranca;
}

// Disponibiliza a mesma referência mensal (inclusive a regra dos 3 dias) para as telas.
window.configuracaoMesEscala = configMes;
window.obterConfiguracoesMesAtual = obterConfiguracoesMesAtual;


var metasLunchPadrao = { 'segunda': 5, 'terça': 5, 'quarta': 5, 'quinta': 6, 'sexta': 7, 'sábado': 7, 'domingo': 5 };
var metasDinnerPadrao = { 'segunda': 11, 'terça': 12, 'quarta': 12, 'quinta': 12, 'sexta': 13, 'sábado': 15, 'domingo': 11 };
const historicoFuncionariosMesPadrao = {
    'janeiro': { nome: 'WANDERSON ALVES P.', motivo: 'Liderança exemplar e dedicação ao treinamento' },
    'fevereiro': { nome: 'VICTOR DEIVID BORGES S.', motivo: 'Excelente desempenho operacional e colaboração' },
    'março': { nome: 'BEATRIZ GONÇALVES DA S.', motivo: 'Dedicação ao cliente e organização impecável' },
    'abril': { nome: 'PEDRO THAYRO MELO O.', motivo: 'Profissionalismo e contribuição significativa' },
    'maio': { nome: 'GRACIENE SILVA DA PAZ', motivo: 'Excelência no atendimento e paciência com clientes' },
    'junho': { nome: 'WEBERSON HENRIQUE D.', motivo: 'Desempenho excepcional e liderança na equipe' }
};

// ========================================
// HELPERS DE DATA
// ========================================
function obterNomeMesAtual() {
    return obterConfiguracoesMesAtual().nomeMes;
}

function gerarPeriodoAutomatico(config) {
    // Usa o período já calculado pela configuração de referência.
    // Assim, a transição para o próximo mês permanece consistente.
    if (config?.periodo) return config.periodo;

    const [diaInicial, , ultimoDia] = config;
    const referencia = obterConfiguracoesMesAtual();
    const fmt = d => `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`;

    return `${fmt(new Date(Date.UTC(referencia.ano, referencia.numeroMes - 1, diaInicial)))}` +
           ` a ${fmt(new Date(Date.UTC(referencia.ano, referencia.numeroMes - 1, ultimoDia)))}`;
}

// ========================================
// ESTADO GLOBAL INICIAL
// ========================================
window.dadosEscala = {
    intermediarios: [...intermediariosPadrao],
    jovensAprendizes: [...jovensAprendizesPadrao],
    colaboradores: JSON.parse(JSON.stringify(colaboradoresPadrao)),
    lideranca: JSON.parse(JSON.stringify(liderancaPadrao)),
    metasLunch: { ...metasLunchPadrao },
    metasDinner: { ...metasDinnerPadrao },
    historicoFuncionariosMes: { ...historicoFuncionariosMesPadrao },
    folgasMes: folgasMesReferencia,
    dadosCarregados: false,
    origemDados: 'padrao'
};

// ========================================
// HELPERS DE LOJA / FIREBASE
// ========================================
function obterColecaoLoja() {
    const idLoja = window.authManager?.obterIdLoja?.() ?? null;
    // O editor salva em escala_loja_{id}/dados, sem o segmento mes_ano.
    return idLoja ? `escala_loja_${idLoja}` : 'escala_geral';
}

function obterIdLoja() {
    return window.authManager?.obterIdLoja?.() ?? null;
}

async function carregarDadosFirebase() {
    // O editor usa um documento fixo por loja: escala_loja_{id}/dados.
    const docId = 'dados';
    const colecao = obterColecaoLoja();

    if (!window.firebaseDb) return null;

    try {
        const { doc, getDoc, getFirestore } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js');
        const firestore = getFirestore();
        const docSnap = await getDoc(doc(firestore, colecao, docId));

        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                mesConfig: mesConfig,
                periodo: data.periodo ?? periodo,
                folgasMes: data.folgasMes ?? null,
                intermediarios: data.intermediarios ?? null,
                jovensAprendizes: data.jovensAprendizes ?? null,
                colaboradores: data.colaboradores ?? null,
                lideranca: data.lideranca ?? null,
                metasLunch: data.metasLunch ?? null,
                metasDinner: data.metasDinner ?? null,
                historicoFuncionariosMes: data.historicoFuncionariosMes ?? null,
                origem: 'firebase'
            };
        }
        return { origem: 'padrao_para_criar' };
    } catch (erro) {
        console.error('[Colaboradores.js] Erro ao carregar do Firebase:', erro);
        return null;
    }
}

async function criarDadosLojaFirestore() {
    // Criar no mesmo documento utilizado pelo editor_escalas.html.
    const docId = 'dados';
    const colecao = obterColecaoLoja();
    const periodoGerado = periodo;

    if (!window.firebaseDb) return false;

    try {
        const { doc, setDoc, getFirestore, Timestamp } = await import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js');
        const firestore = getFirestore();

        await setDoc(doc(firestore, colecao, docId), {
            mesConfig,
            periodo: periodoGerado,
            folgasMes: folgasMesReferencia,
            intermediarios: intermediariosPadrao,
            jovensAprendizes: jovensAprendizesPadrao,
            colaboradores: colaboradoresPadrao,
            lideranca: liderancaPadrao,
            metasLunch: metasLunchPadrao,
            metasDinner: metasDinnerPadrao,
            historicoFuncionariosMes: historicoFuncionariosMesPadrao,
            ultimaAtualizacao: Timestamp.now()
        });
        return true;
    } catch (erro) {
        console.error('[Colaboradores.js] Erro ao criar no Firebase:', erro);
        return false;
    }
}

async function inicializarDadosEscala() {
    const idLoja = obterIdLoja();
    const resultado = await carregarDadosFirebase();
    const periodoGerado = periodo;

    if (resultado && resultado.origem === 'firebase') {
        // Se os dados vêm do Firebase, vamos extrair os jovens e intermediários dos colaboradores
        const colaboradores = resultado.colaboradores ?? JSON.parse(JSON.stringify(colaboradoresPadrao));
        
        // Nova lógica solicitada: ler as propriedades jovemAprendiz e intermediario de cada colaborador
        const novosJovens = colaboradores
            .filter(c => c.jovemAprendiz === true)
            .map(c => c.nome);
            
        const novosIntermediarios = colaboradores
            .filter(c => c.intermediario === true)
            .map(c => c.nome);
        const folgasNormalizadas = normalizarFolgasDoMes(
            colaboradores,
            resultado.lideranca ?? JSON.parse(JSON.stringify(liderancaPadrao)),
            resultado.folgasMes,
            resultado.periodo
        );

        window.dadosEscala = {
            mesConfig: mesConfig,
            periodo: periodoGerado,
            folgasMes: folgasNormalizadas.folgasMes,
            // Prioriza os arrays calculados a partir das flags dos colaboradores
            intermediarios: novosIntermediarios.length > 0 ? novosIntermediarios : (resultado.intermediarios ?? [...intermediariosPadrao]),
            jovensAprendizes: novosJovens.length > 0 ? novosJovens : (resultado.jovensAprendizes ?? [...jovensAprendizesPadrao]),
            colaboradores: folgasNormalizadas.colaboradores,
            lideranca: folgasNormalizadas.lideranca,
            metasLunch: resultado.metasLunch ?? { ...metasLunchPadrao },
            metasDinner: resultado.metasDinner ?? { ...metasDinnerPadrao },
            historicoFuncionariosMes: resultado.historicoFuncionariosMes ?? { ...historicoFuncionariosMesPadrao },
            dadosCarregados: true,
            origemDados: 'firebase'
        };
    } else if (resultado && resultado.origem === 'padrao_para_criar') {
        window.dadosEscala.dadosCarregados = true;
        window.dadosEscala.origemDados = 'padrao_criado';
        criarDadosLojaFirestore();
    } else {
        window.dadosEscala.dadosCarregados = true;
        window.dadosEscala.origemDados = 'local';
    }

     // Disponibilizar variáveis globais compatíveis com editor_escalas.html
    window.intermediarios = window.dadosEscala.intermediarios;
    window.jovensAprendizes = window.dadosEscala.jovensAprendizes;
    window.colaboradores = window.dadosEscala.colaboradores;
    window.lideranca = window.dadosEscala.lideranca;
    window.mesConfig = mesConfig;
    window.colaboradoresPadrao = colaboradoresPadrao;
    window.liderancaPadrao = liderancaPadrao;
    window.intermediariosPadrao = intermediariosPadrao;
    window.jovensAprendizesPadrao = jovensAprendizesPadrao;
    window.metasDinner = resultado?.metasDinner || metasDinnerPadrao;
    window.metasLunch = resultado?.metasLunch || metasLunchPadrao;
    
    console.log('[Colaboradores.js] Inicialização concluída.');
    window.dispatchEvent(new CustomEvent('dadosEscalaProntos'));
}

inicializarDadosEscala();

// ========================================
// PROCESSAR DADOS (RELATÓRIO)
// ========================================
function processarDados() {
    const dados = window.dadosEscala;
    if (!dados.colaboradores) return { total: 0, counts: { manha: 0, tarde: 0, noite: 0, intermediario: 0, jovem: 0 } };

    // Lógica atualizada para usar as flags diretamente nos objetos de colaborador
    const counts = dados.colaboradores.reduce((acc, colab) => {
        if (colab.jovemAprendiz === true) { 
            acc.jovem++; 
            return acc; 
        }

        if (colab.intermediario === true) { 
            acc.intermediario++; 
            return acc; 
        }

        acc.manha += colab.turno === '08:00' ? 1 : 0;
        acc.tarde += colab.turno === '15:00' ? 1 : 0;
        acc.noite += colab.turno === '22:00' ? 1 : 0;
        return acc;
    }, { manha: 0, tarde: 0, intermediario: 0, noite: 0, jovem: 0 });

    return {
        periodo: periodo,
        counts,
        total: counts.manha + counts.tarde + counts.intermediario + counts.noite + counts.jovem
    };
}
