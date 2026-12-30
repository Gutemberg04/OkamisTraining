'use strict';

const formSuplementacoes = document.getElementById('formSuplementacoes');
const resultadoSuplementacao = document.getElementById('resultadoSuplementacao');
const previewSuplementacao = document.getElementById('previewSuplementacao');

const indicacoesEmagrecimento = [
  { momento: 'Café da manhã', suplemento: 'Creatina monohidratada', quantidade: '3–5 g' },
  { momento: '30–60 min antes do treino', suplemento: 'Cafeína', quantidade: '100–200 mg' },
  { momento: 'Pós-treino', suplemento: 'Whey protein', quantidade: '20–30 g' },
  { momento: 'Antes de dormir', suplemento: 'Glutamina', quantidade: '3–5 g' }
];

const indicacoesHipertrofia = [
  { momento: 'Café da manhã', suplemento: 'Creatina monohidratada', quantidade: '3–5 g' },
  { momento: 'Café da manhã ou lanche', suplemento: 'Whey protein', quantidade: '20–30 g' },
  { momento: '30–60 min antes do treino', suplemento: 'Cafeína', quantidade: '100–200 mg' },
  { momento: 'Pós-treino', suplemento: 'Whey protein', quantidade: '20–30 g' },
  { momento: 'Antes de dormir', suplemento: 'Caseína ou whey', quantidade: '20–30 g' }
];

const indicacoesMassaMuscular = [
  { momento: 'Café da manhã', suplemento: 'Creatina', quantidade: '3–5 g' },
  { momento: 'Meio da manhã', suplemento: 'Whey protein', quantidade: '20–30 g' },
  { momento: 'Almoço', suplemento: '—', quantidade: 'Alimentação completa' },
  { momento: 'Pré-treino', suplemento: 'Cafeína', quantidade: '100–200 mg' },
  { momento: 'Pós-treino', suplemento: 'Whey protein', quantidade: '20–30 g' },
  { momento: 'Entre refeições', suplemento: 'Hipercalórico', quantidade: 'Conforme necessidade' },
  { momento: 'Antes de dormir', suplemento: 'Caseína/whey', quantidade: '20–30 g' }
];

const focos = {
  emagrecimento: 'Emagrecimento',
  hipertrofia: 'Hipertrofia',
  'massa-muscular': 'Ganho de massa muscular'
};

const indicacoesPorFoco = {
  emagrecimento: indicacoesEmagrecimento,
  hipertrofia: indicacoesHipertrofia,
  'massa-muscular': indicacoesMassaMuscular
};

function getFocoSelecionado() {
  const radio = document.querySelector('input[name="foco"]:checked');
  return radio ? radio.value : 'emagrecimento';
}

function renderSuplementacao() {
  const foco = getFocoSelecionado();
  const nomeFoco = focos[foco];
  const indicacoes = indicacoesPorFoco[foco];

  resultadoSuplementacao.innerHTML = '';

  if (!nomeFoco || !indicacoes) {
    resultadoSuplementacao.textContent = 'Indicações indisponíveis no momento.';
    return;
  }

  const title = document.createElement('strong');
  title.textContent = `Indicações para ${nomeFoco}`;
  title.style.display = 'block';
  title.style.marginBottom = '10px';
  title.style.color = 'var(--accent-2)';
  resultadoSuplementacao.appendChild(title);

  const table = document.createElement('table');
  table.className = 'supplement-table';
  const caption = document.createElement('caption');
  caption.className = 'visually-hidden';
  caption.textContent = `Indicações de suplementação para ${nomeFoco}`;
  table.appendChild(caption);

  const head = document.createElement('thead');
  const headingRow = document.createElement('tr');
  ['Quando', 'Suplemento', 'Quantidade'].forEach((heading) => {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = heading;
    headingRow.appendChild(cell);
  });
  head.appendChild(headingRow);
  table.appendChild(head);

  const body = document.createElement('tbody');

  indicacoes.forEach(({ momento, suplemento, quantidade }) => {
    const row = document.createElement('tr');
    [momento, suplemento, quantidade].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
  table.appendChild(body);
  resultadoSuplementacao.appendChild(table);

  const note = document.createElement('p');
  note.className = 'supplement-note';
  note.textContent = '* Cafeína e whey protein devem ser ajustados à tolerância, rotina e necessidades individuais. Consulte um profissional de saúde para uma orientação personalizada.';
  resultadoSuplementacao.appendChild(note);

  previewSuplementacao.textContent = nomeFoco;
}

formSuplementacoes.addEventListener('submit', (event) => {
  event.preventDefault();
  renderSuplementacao();
});
