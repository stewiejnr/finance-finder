const form = document.querySelector('#finder-form');
const steps = [...document.querySelectorAll('.step')];
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const stepLabel = document.querySelector('#step-label');
const progressBar = document.querySelector('#progress-bar');
const footerHint = document.querySelector('#footer-hint');
const quiz = document.querySelector('#quiz');
const results = document.querySelector('#results');
const matchList = document.querySelector('#match-list');
let currentStep = 0;

const programmes = [
  {
    name: 'DBJ Tool Loan',
    category: 'TOOLS & EQUIPMENT',
    description: 'For businesses looking to purchase tools and machinery.',
    detail: 'DBJ advertises financing up to J$500,000.',
    url: 'https://dbankjm.com/',
    matches: ({ purpose, amount }) => purpose === 'equipment' && amount <= 500000,
    reason: 'You’re looking for equipment and your estimate is within the advertised maximum.'
  },
  {
    name: 'DBJ M5 Energy Loan',
    category: 'ENERGY & RESILIENCE',
    description: 'For clean energy and energy-efficiency investments, including solar and efficient equipment.',
    detail: 'DBJ advertises financing up to J$50 million.',
    url: 'https://dbankjm.com/dbj-energy-loan/',
    matches: ({ purpose, amount }) => purpose === 'energy' && amount <= 50000000,
    reason: 'You’re planning an energy investment within the advertised maximum.'
  },
  {
    name: 'DBJ AgriBiz',
    category: 'AGRICULTURE',
    description: 'Financing designed to help agricultural businesses grow.',
    detail: 'DBJ advertises financing up to J$40 million.',
    url: 'https://dbankjm.com/',
    matches: ({ sector, purpose, amount }) => (sector === 'agriculture' || purpose === 'farm') && amount <= 40000000,
    reason: 'Your business or financing goal relates to agriculture.'
  },
  {
    name: 'DBJ ORBIT Loan',
    category: 'PRIORITY SECTORS',
    description: 'Financing for manufacturing, health, agriculture and creative industries.',
    detail: 'DBJ advertises financing up to J$30 million for equipment, production expansion or exports.',
    url: 'https://dbankjm.com/orbit/',
    matches: ({ sector, purpose, amount }) => ['agriculture', 'manufacturing', 'health', 'creative'].includes(sector) && ['equipment', 'expand'].includes(purpose) && amount <= 30000000,
    reason: 'Your sector and goal align with the programme’s advertised focus.'
  }
];

function showStep(index) {
  currentStep = index;
  steps.forEach((step, i) => { step.hidden = i !== index; });
  stepLabel.textContent = `${String(index + 1).padStart(2, '0')} / 04`;
  progressBar.style.width = `${(index + 1) * 25}%`;
  back.hidden = index === 0;
  footerHint.hidden = index !== 0;
  next.innerHTML = index === steps.length - 1 ? 'See my options <span aria-hidden="true">↗</span>' : 'Next question <span aria-hidden="true">→</span>';
}

function makeMatch(programme, index) {
  const article = document.createElement('article');
  article.className = 'match';
  const category = document.createElement('div');
  category.className = 'match-category';
  category.textContent = `${String(index + 1).padStart(2, '0')} / ${programme.category}`;
  const title = document.createElement('h4');
  title.textContent = programme.name;
  const description = document.createElement('p');
  description.textContent = programme.description;
  const reason = document.createElement('p');
  reason.className = 'match-reason';
  reason.textContent = `${programme.reason} ${programme.detail}`;
  const link = document.createElement('a');
  link.href = programme.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'View programme ↗';
  article.append(category, title, description, reason, link);
  return article;
}

function showResults() {
  const answers = Object.fromEntries(new FormData(form));
  answers.amount = Number(answers.amount);
  const matches = programmes.filter(programme => programme.matches(answers));
  const general = {
    name: 'DBJ business loans',
    category: 'EXPLORE MORE',
    description: 'DBJ offers business financing through approved financial institutions.',
    reason: matches.length ? 'Explore other options with a participating lender.' : 'A DBJ representative can help you explore options for your needs.',
    detail: 'Discuss your project, amount and eligibility with DBJ or an approved financial institution.',
    url: 'https://dbankjm.com/loans/'
  };
  matchList.replaceChildren(...[...matches, general].map(makeMatch));
  const note = document.querySelector('#collateral-note');
  note.textContent = answers.collateral === 'yes'
    ? 'Next step: ask your lender what security and documents they require.'
    : 'Need help with security? Ask your lender about DBJ’s Credit Enhancement Facility, which may help support eligible loans.';
  quiz.hidden = true;
  results.hidden = false;
  results.querySelector('h3').setAttribute('tabindex', '-1');
  results.querySelector('h3').focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const currentInput = steps[currentStep].querySelector('input');
  if (!currentInput.reportValidity()) return;
  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
    steps[currentStep].querySelector('input').focus();
  } else {
    showResults();
  }
});

back.addEventListener('click', () => {
  showStep(currentStep - 1);
  steps[currentStep].querySelector('input').focus();
});

document.querySelector('#restart').addEventListener('click', () => {
  form.reset();
  results.hidden = true;
  quiz.hidden = false;
  showStep(0);
  steps[0].querySelector('input').focus();
});

showStep(0);
