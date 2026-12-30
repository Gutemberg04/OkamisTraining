# OkamisTraining — JG Performance

Plataforma web de treino, nutrição e suplementação criada para ajudar qualquer pessoa a montar e seguir uma rotina mais estratégica, seja na **academia**, na **calistenia** ou **em casa com halteres e barras**.

- 🌐 **Site em produção:** https://okamistraining.vercel.app
- 📦 **Repositório:** https://github.com/Gutemberg04/OkamisTraining

---

## Propósito

O **JG Performance** reúne, em um só lugar e de forma simples e objetiva, as três bases de uma rotina de resultados:

1. **Treinar com direção** — saber o que fazer em cada dia da semana, com imagens de execução e séries.
2. **Comer com estratégia** — orientações nutricionais alinhadas ao seu objetivo.
3. **Suplementar com critério** — o que tomar, quando e em qual quantidade.

Tudo funciona **100% no navegador**: é um site estático, sem cadastro, sem backend e sem coleta de dados — o usuário apenas seleciona suas opções e recebe o conteúdo na hora.

---

## Principais funcionalidades

### 🏋️ Guia de Treino
- **Planos personalizados por perfil:** combina sexo biológico (feminino/masculino), estilo de treino (**Academia**, **Calistenia** ou **Casa**) e dia da semana (segunda a domingo) — 6 planos semanais completos, com dias de descanso e treino de cardio quando aplicável.
- **Filtro por grupo muscular:** treino completo (padrão), peito, costas, ombros, braços, pernas, glúteos, abdômen ou panturrilhas.
- **Fotos reais de execução:** cada exercício exibe imagens de demonstração (2 quadros por exercício, 56 exercícios disponíveis) com fallback visual caso alguma imagem falhe.
- **Galeria em lightbox:** clique na imagem para ampliar, navegar entre exercícios e alternar a animação dos dois quadros do movimento (respeitando `prefers-reduced-motion`).
- **Checklist de treino:** marque cada exercício como concluído.
- **Reordenação por arrastar e soltar:** os exercícios da lista podem ser reorganizados para se adequar à sua rotina.
- **Cronômetro de descanso:** contador de 1 minuto com iniciar/pausar/reiniciar e alerta sonoro ao final (Web Audio API).
- **Seleção guiada em etapas:** as perguntas aparecem de forma progressiva, com resumo das escolhas.

### 🥗 Dietas
- Seleção de **sexo biológico** e **foco estético** (Emagrecimento, Hipertrofia ou Ganho de massa muscular).
- Recomendações nutricionais práticas para cada uma das **6 combinações** possíveis, com foco em proteínas, carboidratos, fibras, hidratação e ajuste calórico.

### 💊 Suplementações
- Seleção do **objetivo** (Emagrecimento, Hipertrofia ou Ganho de massa muscular).
- **Cronograma ao longo do dia** em tabela (momento, suplemento e quantidade), com orientações sobre creatina, cafeína, whey protein, caseína, glutamina e hipercalórico.
- Aviso de que as doses devem ser ajustadas à rotina e às necessidades individuais.

### 🎨 Experiência e acessibilidade
- **Layout responsivo** para celular, tablet e desktop.
- **Tema escuro** com identidade visual própria (tons de azul, tipografia Manrope e Space Grotesk).
- **Acessibilidade:** atributos ARIA (`aria-live`, `aria-labelledby`, rótulos), navegação por teclado no lightbox (`Esc`, setas) e suporte a movimento reduzido.
- **Sem dependências de build:** HTML, CSS e JavaScript puros.

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Estrutura | HTML5 |
| Estilos | CSS3 (variáveis, grid, flexbox, animações) |
| Lógica | JavaScript (ES6+, DOM API, Pointer Events, Web Audio API) |
| Imagens de exercícios | [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) (Unlicense) |
| Hospedagem | [Vercel](https://vercel.com) |

---

## Estrutura do projeto

```text
OkamisTraining/
├── index.html               # Página inicial (hub dos três pilares)
├── guia-treino.html         # Página do guia de treino (planos + cronômetro)
├── dietas.html              # Página de dietas e orientações nutricionais
├── suplementacoes.html      # Página de suplementação
├── script.js                # Lógica dos planos de treino, timer, lightbox e drag & drop
├── suplementacoes.js        # Dados e renderização do cronograma de suplementos
├── exercise-image-map.js    # Mapeia exercícios -> pastas de imagens
├── styles.css               # Estilos globais e responsivos
├── images/
│   ├── favicon.svg
│   ├── togurobg.png
│   └── exercises/           # Fotos de execução (2 quadros por exercício)
├── Interface/               # Redireciona para a página inicial
└── README.md
```

---

## Como rodar localmente

Não há instalação de dependências nem etapa de build. Basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor estático:

```bash
# Opção 1: abrir direto
start index.html        # Windows

# Opção 2: servidor local (Node.js)
npx serve .

# Opção 3: servidor local (Python)
python -m http.server 8080
```

Depois acesse `http://localhost:8080`.

---

## Deploy

O deploy é feito automaticamente pela **Vercel** a cada `git push` na branch `main`.

- **URL de produção:** https://okamistraining.vercel.app
- **Painel do projeto:** https://vercel.com/okami-s/okamistraining

Para publicar manualmente pela CLI:

```bash
npm i -g vercel
vercel --prod
```

---

## Créditos

- **Criador:** Josué Gutemberg — [@gutemjo](https://github.com/Gutemberg04)
- **Imagens de exercícios:** [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), licença Unlicense (detalhes em [`images/exercises/SOURCE.md`](images/exercises/SOURCE.md)).
- **Fontes:** Manrope e Space Grotesk (Google Fonts).

---

> ⚠️ **Aviso:** o conteúdo deste site tem fins informativos e educacionais. Dietas, treinos e suplementações devem ser adaptados por profissionais de saúde e educação física às condições e necessidades individuais de cada pessoa.
