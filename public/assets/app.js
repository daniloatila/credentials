const words = {
  pt: {
    skip: 'Ir para o conteúdo', navigation: 'Navegação principal', language: 'Idioma',
    navCatalog: 'Acervo',
    dark: 'Ativar modo escuro', light: 'Ativar modo claro',
    introLabel: 'Portfólio profissional', defaultName: 'Credenciais profissionais',
    browseAll: 'Explorar credenciais', metricsLabel: 'Indicadores de credenciais',
    qualifications: 'Qualificações registradas', academicHours: 'Horas de formação acadêmica',
    complementaryHours: 'Horas de formação complementar',
    durationUnits: {
      clock: { hour: ['hora', 'horas'], minute: ['minuto', 'minutos'] },
      class: { hour: ['hora-aula', 'horas-aula'], minute: ['minuto-aula', 'minutos-aula'] },
    },
    areasHeading: 'Áreas de formação', catalog: 'Acervo de credenciais',
    loading: 'Carregando credenciais…', catalogView: 'Visualização do acervo',
    summaryView: 'Resumida', fullView: 'Completa', moreCredentials: 'Mostrar mais credenciais',
    searchLabel: 'Pesquisar credenciais', searchPlaceholder: 'Título, instituição ou tema',
    clearFilters: 'Limpar filtros', filterCategory: 'Categoria', filterIssuer: 'Instituição',
    filterYear: 'Ano', sortLabel: 'Ordenar por',
    allCategories: 'Todas', allIssuers: 'Todas', allYears: 'Todos',
    relevance: 'Relevância', newest: 'Mais recentes', oldest: 'Mais antigas',
    retry: 'Tentar novamente',
    loadIssues: {
      offline: 'Conexão indisponível. Reconecte-se para carregar o acervo.',
      timeout: 'O acervo demorou para responder. Tente novamente.',
      fallback: 'O acervo não pôde ser aberto agora.',
    },
    filterEmpty: 'Nenhuma credencial corresponde aos filtros.',
    emptyCollection: 'Nenhuma credencial disponível.',
    totalOne: 'credencial', totalMany: 'credenciais',
    untitledCategory: 'Outras qualificações',
    view: 'Ver detalhes', close: 'Fechar',
    issuer: 'Instituição emissora', issue: 'Emissão', completion: 'Conclusão', activation: 'Ativação',
    hours: 'Carga horária', openValidation: 'Consultar no emissor', progressCertificate: 'Certificado de progresso',
    openDocument: 'Ver certificado', microCertificate: 'Microcertificação',
    opensTab: 'abre em outra guia',
    description: 'Portfólio de certificações profissionais, formação acadêmica e cursos complementares.',
    topics: { programming: 'Python', 'business-intelligence': 'Power BI', data: 'Dados e análise', finance: 'Finanças e contabilidade', process: 'Processos e qualidade', automation: 'Automação' },
    types: { professional: 'Certificação profissional', license: 'Licença', academic: 'Formação acadêmica', course: 'Certificado de curso', badge: 'Badge' },
    categories: { finance: 'Finanças', data: 'Dados e BI', technology: 'Tecnologia', process: 'Processos e qualidade', business: 'Negócios e gestão', communication: 'Comunicação', productivity: 'Produtividade', language: 'Idiomas', other: 'Outras qualificações' },
  },
  en: {
    skip: 'Skip to content', navigation: 'Main navigation', language: 'Language',
    navCatalog: 'Collection',
    dark: 'Switch to dark mode', light: 'Switch to light mode',
    introLabel: 'Professional portfolio', defaultName: 'Professional credentials',
    browseAll: 'Explore credentials', metricsLabel: 'Credential metrics',
    qualifications: 'Recorded credentials', academicHours: 'Academic education hours',
    complementaryHours: 'Continuing education hours',
    durationUnits: {
      clock: { hour: ['hour', 'hours'], minute: ['minute', 'minutes'] },
      class: { hour: ['class hour', 'class hours'], minute: ['class minute', 'class minutes'] },
    },
    areasHeading: 'Areas of study', catalog: 'Credential collection',
    loading: 'Loading credentials…', catalogView: 'Collection view',
    summaryView: 'Summary', fullView: 'Full collection', moreCredentials: 'Show more credentials',
    searchLabel: 'Search credentials', searchPlaceholder: 'Title, institution, or topic',
    clearFilters: 'Clear filters', filterCategory: 'Category', filterIssuer: 'Institution',
    filterYear: 'Year', sortLabel: 'Sort by',
    allCategories: 'All', allIssuers: 'All', allYears: 'All',
    relevance: 'Relevance', newest: 'Newest first', oldest: 'Oldest first',
    retry: 'Try again',
    loadIssues: {
      offline: 'You are offline. Reconnect to load the collection.',
      timeout: 'The collection took too long to respond. Try again.',
      fallback: 'The collection could not be opened right now.',
    },
    filterEmpty: 'No credentials match these filters.',
    emptyCollection: 'No credentials available.',
    totalOne: 'credential', totalMany: 'credentials',
    untitledCategory: 'Other qualifications',
    view: 'View details', close: 'Close',
    issuer: 'Issuing institution', issue: 'Issue date', completion: 'Completion', activation: 'Activation',
    hours: 'Duration', openValidation: 'Check with issuer', progressCertificate: 'Progress certificate',
    openDocument: 'View certificate', microCertificate: 'Microcredential',
    opensTab: 'opens in a new tab',
    description: 'Portfolio of professional certifications, academic qualifications, and continuing education.',
    topics: { programming: 'Python', 'business-intelligence': 'Power BI', data: 'Data and analytics', finance: 'Finance and accounting', process: 'Processes and quality', automation: 'Automation' },
    types: { professional: 'Professional certification', license: 'License', academic: 'Academic qualification', course: 'Course certificate', badge: 'Badge' },
    categories: { finance: 'Finance', data: 'Data and BI', technology: 'Technology', process: 'Processes and quality', business: 'Business and management', communication: 'Communication', productivity: 'Productivity', language: 'Languages', other: 'Other qualifications' },
  },
};

const legacyCatalogAnchors = new Set(['#certificacoes', '#formacao', '#complementar']);
const credentialTypes = new Set(['professional', 'license', 'academic', 'course', 'badge']);
const technicalCategories = new Set(['technology', 'data', 'finance', 'process']);
const facetIds = ['category', 'issuer', 'year'];
const featureRules = {
  programming: (item) => item.category === 'technology' && /\bpython\b/u.test(titleIndex(item)),
  'business-intelligence': (item) => /\bpower\s*bi\b/u.test(titleIndex(item)),
  data: (item) => item.category === 'data',
  finance: (item) => item.category === 'finance',
  process: (item) => item.category === 'process',
  automation: (item) => /\b(vba|macros?|automat\w*)\b/u.test(titleIndex(item)),
};
const areas = {
  programming: { icon: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16' },
  'business-intelligence': { icon: 'M3 3v18h18M8 16v-4m5 4V8m5 8V5' },
  data: { category: 'data', icon: 'M3 4h18v16H3zM3 9h18M10 9v11m5-6h2' },
  finance: { category: 'finance', icon: 'M3 8h18v12H3zM8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-11 0v2h4v-2' },
  process: { category: 'process', icon: 'M3 4h7v5H3zM14 15h7v5h-7zM6.5 9v8.5H14M14 6h6v5m-3-2 3 3 3-3' },
  automation: { icon: 'm13 2-8 12h6l-1 8 9-12h-6l1-8Z' },
};
const synonyms = new Map([
  ['powerbi', 'pbi'],
  ['automation', 'automacao', 'automatizacao', 'automate', 'automated', 'automatizar', 'macro', 'macros', 'vba'],
  ['data', 'dados'], ['analysis', 'analise', 'analytics', 'analitica'],
  ['finance', 'financas', 'financa', 'financial', 'financeiro', 'financeira'],
  ['accounting', 'contabilidade', 'contabil'], ['management', 'gestao', 'gerenciamento'],
  ['process', 'processes', 'processo', 'processos'], ['quality', 'qualidade'],
].flatMap(([key, ...aliases]) => aliases.map((word) => [word, key])));
const searchConnectors = new Set(['a', 'an', 'and', 'as', 'da', 'das', 'de', 'do', 'dos', 'e', 'em', 'for', 'in', 'of', 'para', 'the']);
const analyticsTopics = {
  programming: ['python', 'programming', 'programacao', 'javascript'],
  'business-intelligence': ['powerbi', 'tableau', 'dax', 'bi'],
  sql: ['sql', 'postgresql', 'mysql'],
  spreadsheet: ['excel', 'spreadsheet', 'planilha', 'planilhas'],
  automation: ['automation'],
  'artificial-intelligence': ['ia', 'ai', 'inteligencia', 'chatgpt', 'copilot', 'llm'],
  cloud: ['cloud', 'aws', 'azure', 'gcp', 'nuvem'],
  'professional-certifications': ['anbima', 'cpa', 'cpror'],
  tax: ['fiscal', 'tributario', 'tributaria', 'imposto', 'impostos', 'tributos', 'tax'],
  accounting: ['accounting', 'contabeis'],
  finance: ['finance', 'investimentos'],
  english: ['ingles', 'english'],
  academic: ['graduacao', 'bacharelado', 'degree', 'mba', 'posgraduacao', 'postgraduate'],
  data: ['data', 'analysis', 'estatistica', 'statistics'],
  process: ['process', 'quality', 'lean'],
  management: ['management', 'lideranca', 'leadership', 'negocios', 'business'],
};
const analyticsInteractions = new Set();
const dateFormat = Object.fromEntries(Object.keys(words).map((language) => [language,
  new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : language, { month: 'short', year: 'numeric', timeZone: 'UTC' }),
]));
const loadTimeout = 12000;
const coursePreviewLimit = 6;
const root = document.documentElement;
const node = (id) => document.getElementById(id);
const dataUrl = new URL('../data/credentials.json', import.meta.url);
const siteUrl = new URL('../', dataUrl);
let lang = root.lang === 'en' ? 'en' : 'pt';
let collection = null;
let activeDetail = null;
let dialogAnchor = null;
let loadState = 'idle';
let loadIssue = '';
let loadAttempts = 0;
let view = readPreference('pch-view') === 'full' ? 'full' : 'summary';
let secondaryOpen = false;
let resultsAnimation;
let searchAnalyticsTimer;

function strings() {
  return words[lang];
}

function locale() {
  return lang === 'pt' ? 'pt-BR' : 'en';
}

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function localize(value) {
  if (typeof value === 'string') return value.trim();
  if (!value || typeof value !== 'object') return '';
  const alternate = lang === 'pt' ? 'en' : 'pt';
  return [value[lang], value[alternate]].find((item) => typeof item === 'string' && item.trim())?.trim() || '';
}

function withTitle(target, title) {
  target.textContent = localize(title);
  if (typeof title === 'object' && title && !title[lang] && title[lang === 'pt' ? 'en' : 'pt']) {
    target.lang = lang === 'pt' ? 'en' : 'pt-BR';
  }
  return target;
}

function readDate(value) {
  if (typeof value !== 'string' || !/^\d{4}(?:-\d{2}){0,2}$/.test(value)) return '';
  const [year, month = '01', day = '01'] = value.split('-');
  const full = `${year}-${month}-${day}`;
  const parsed = new Date(`${full}T12:00:00Z`);
  return Number.isFinite(+parsed) && parsed.toISOString().startsWith(full) ? value : '';
}

function count(value) {
  return new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(value);
}

function formatDuration(seconds, unit) {
  const minutes = seconds < 3600;
  const divisor = minutes ? 60 : 3600;
  const value = Math.floor(seconds / divisor) + Number(seconds % divisor >= divisor / 2);
  const labels = strings().durationUnits[unit][minutes ? 'minute' : 'hour'];
  return [value ? count(value) : '<1', labels[Number(value > 1)]];
}

function quantity(value) {
  return `${count(value)} ${value === 1 ? strings().totalOne : strings().totalMany}`;
}

function displayDate(value) {
  if (!value || value.length === 4) return value;
  const full = value.length === 7 ? `${value}-01` : value;
  return dateFormat[lang].format(new Date(`${full}T12:00:00Z`));
}

function normalize(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

function safeExternal(value, allowedDomain) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return '';
    if (allowedDomain && url.hostname !== allowedDomain && url.hostname !== `www.${allowedDomain}`) return '';
    return url.href;
  } catch {
    return '';
  }
}

function documentLink(value) {
  return typeof value === 'string' && /^\.\/documents\/[\w.-]+\.pdf$/i.test(value)
    ? new URL(value, siteUrl).href : '';
}

function external(label, href, className = '') {
  const link = el('a', className, label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${label} (${strings().opensTab})`);
  return link;
}

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Storage is optional. */ }
}

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function eventDate(item) {
  return item.completed || item.issued || item.activated;
}

function readCollection(value) {
  if (!value || value.version !== 2 || !Array.isArray(value.credentials)) {
    throw new Error('Invalid credential collection.');
  }
  const categories = new Map();
  for (const entry of Array.isArray(value.categories) ? value.categories : []) {
    if (typeof entry?.id === 'string' && localize(entry.label)) categories.set(entry.id, entry.label);
  }
  const seen = new Set();
  const credentials = [];
  for (const row of value.credentials) {
    const id = row?.id ?? row?.key;
    const type = row?.type;
    if (typeof id !== 'string' || !id || seen.has(id) || !credentialTypes.has(type) || !localize(row.title)) continue;
    if (row.verified === false) continue;
    seen.add(id);
    const issuer = typeof row.issuer === 'string' ? row.issuer.trim() : '';
    const category = typeof row.category === 'string' ? row.category : 'other';
    const issued = readDate(row.issued ?? row.issuedDate);
    const completed = readDate(row.completed);
    const activated = readDate(row.activated);
    const duration = row.duration;
    const hasDuration = duration && Number.isSafeInteger(duration.seconds) && duration.seconds > 0 &&
      (duration.unit === 'clock' || duration.unit === 'class');
    const item = {
      id, title: row.title, type, category, issuer, issued, completed, activated,
      duration: hasDuration ? duration : null,
      classHours: Number.isSafeInteger(row.classHours) && row.classHours > 0 ? row.classHours : null,
      progressCertificate: issuer === 'EF English Live' && category === 'language' && type === 'course',
      priority: Number.isFinite(row.priority) ? row.priority : 0,
      featuredTopic: Object.hasOwn(featureRules, row.featuredTopic) ? row.featuredTopic : '',
      validationUrl: safeExternal(row.validationUrl ?? row.verificationUrl),
      documentUrl: documentLink(row.documentUrl),
    };
    item.searchIndex = buildSearchIndex(item, categories.get(category));
    credentials.push(item);
  }
  return { profile: value.profile || {}, categories, credentials };
}

function categoryName(id) {
  const labels = strings().categories;
  return localize(collection?.categories.get(id)) || (Object.hasOwn(labels, id) ? labels[id] : strings().untitledCategory);
}

function compareNewest(a, b) {
  return eventDate(b).localeCompare(eventDate(a));
}

function relevanceTier(item) {
  if (item.type === 'professional' || item.type === 'license') return 0;
  if (item.type === 'academic') return 1;
  if (technicalCategories.has(item.category) || featureRules.automation(item)) return 2;
  return 3;
}

function compareRelevance(a, b) {
  return relevanceTier(a) - relevanceTier(b) ||
    b.priority - a.priority || compareNewest(a, b);
}

function compareOldest(a, b) {
  const first = eventDate(a);
  const second = eventDate(b);
  return first && second ? first.localeCompare(second) : compareNewest(a, b);
}

function comparator(order) {
  const comparison = order === 'newest' ? compareNewest : order === 'oldest' ? compareOldest : compareRelevance;
  return (a, b) => comparison(a, b) || localize(a.title).localeCompare(localize(b.title), locale());
}

function themeLabel() {
  const label = root.dataset.theme === 'dark' ? strings().light : strings().dark;
  node('theme').setAttribute('aria-label', label);
  node('theme').title = label;
}

function translatePage() {
  root.lang = locale();
  const t = strings();
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t[element.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-label]').forEach((element) => {
    element.setAttribute('aria-label', t[element.dataset.i18nLabel]);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelector('meta[property="og:description"]').content = t.description;
  themeLabel();
}

function renderProfile() {
  const t = strings();
  const profile = collection?.profile ?? {};
  const name = typeof profile.name === 'string' ? profile.name.trim() : '';
  node('person-name').textContent = name || t.defaultName;
  document.title = name ? `${name} | Professional Credentials Hub` : 'Professional Credentials Hub';
  document.querySelector('meta[property="og:title"]').content = document.title;
  const headline = localize(profile.headline);
  node('headline').textContent = headline;
  node('headline').hidden = !headline;
  const summary = localize(profile.summary);
  node('summary').textContent = summary;
  node('summary').hidden = !summary;
  const profiles = [
    ['LinkedIn', safeExternal(profile.linkedin, 'linkedin.com')],
    ['GitHub', safeExternal(profile.github, 'github.com')],
  ].filter(([, href]) => href);
  for (const target of ['intro-links', 'footer-links']) {
    const container = node(target);
    container.replaceChildren(...profiles.map(([label, href]) => external(label, href)));
    container.hidden = profiles.length === 0;
  }
}

function renderHours(id, totals) {
  const metric = node(id);
  metric.replaceChildren();
  if (totals.clock) {
    const [number, unit] = formatDuration(totals.clock, 'clock');
    const value = el('span', 'metric-value', `${number} `);
    value.append(el('span', 'metric-unit', unit));
    metric.append(value);
  }
  if (totals.class) metric.append(el('span', totals.clock ? 'metric-class' : '',
    formatDuration(totals.class, 'class').join(' ')));
  if (!metric.childNodes.length) metric.textContent = '—';
}

function renderMetrics() {
  if (!collection) return;
  const totals = { academic: { clock: 0, class: 0 }, complementary: { clock: 0, class: 0 } };
  for (const { type, duration } of collection.credentials) {
    if (duration) totals[type === 'academic' ? 'academic' : 'complementary'][duration.unit] += duration.seconds;
  }
  node('credential-count').textContent = count(collection.credentials.length);
  renderHours('academic-hours', totals.academic);
  renderHours('complementary-hours', totals.complementary);
}

function options(id, firstLabel, pairs) {
  const element = node(id);
  const selected = element.value;
  const first = firstLabel ? [new Option(firstLabel, '')] : [];
  element.replaceChildren(...first, ...pairs.map(([value, label]) => new Option(label, value)));
  if (Array.from(element.options).some((choice) => choice.value === selected)) element.value = selected;
}

function renderControls() {
  const t = strings();
  const credentials = collection.credentials;
  const values = (key) => Array.from(new Set(credentials.map((item) => item[key]).filter(Boolean)));
  const sortLabels = (pairs) => pairs.sort(([, a], [, b]) => a.localeCompare(b, locale()));
  options('category', t.allCategories, sortLabels(values('category').map((key) => [key, categoryName(key)])));
  options('issuer', t.allIssuers, sortLabels(values('issuer').map((key) => [key, key])));
  const years = Array.from(new Set(credentials.map((item) => eventDate(item).slice(0, 4)).filter(Boolean))).sort().reverse();
  options('year', t.allYears, years.map((year) => [year, year]));
  options('sort', '', [['relevance', t.relevance], ['newest', t.newest], ['oldest', t.oldest]]);
  node('catalog-tools').hidden = !credentials.length;
}

function renderView() {
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  });
}

function detailButton(item) {
  const button = el('button', 'detail-button', strings().view);
  button.type = 'button';
  button.setAttribute('aria-label', `${strings().view} · ${localize(item.title)}`);
  button.addEventListener('click', () => showDetail(item, button));
  return button;
}

function typeLabel(item) {
  if (item.progressCertificate) return strings().progressCertificate;
  if (item.issuer === 'ANBIMA' && item.type === 'badge') return strings().microCertificate;
  return strings().types[item.type];
}

function meta(item) {
  return [item.issuer, categoryName(item.category), typeLabel(item)].filter(Boolean).join(' · ');
}

function titleIndex(item) {
  return normalize([localize(item.title), item.title?.pt, item.title?.en].filter(Boolean).join(' '));
}

function featuredTopics() {
  const available = collection.credentials
    .filter((item) => item.type === 'course')
    .sort(comparator('relevance'));
  const chosen = new Map();
  for (const [topic, match] of Object.entries(featureRules)) {
    const index = available.findIndex((item) => item.featuredTopic === topic);
    const selection = index >= 0 ? index : available.findIndex((item) => !item.featuredTopic && match(item));
    if (selection >= 0) chosen.set(topic, available.splice(selection, 1)[0]);
  }
  return chosen;
}

function areaIcon(pathData) {
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('class', 'area-icon');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.6');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', pathData);
  icon.append(path);
  return icon;
}

function applyArea(label, category) {
  resetFilters();
  if (category) node('category').value = category;
  else node('search').value = label;
  view = 'full';
  renderView();
  renderResults(true);
  const heading = node('catalog-heading');
  heading.focus({ preventScroll: true });
  node('credenciais').scrollIntoView({ block: 'start' });
}

function buildArea(topic, { icon, category }) {
  const row = el('li', 'featured-topic');
  const label = strings().topics[topic];
  const button = el('button', 'area-card');
  button.type = 'button';
  button.dataset.area = topic;
  button.setAttribute('aria-controls', 'results');
  const copy = el('span', 'area-copy');
  copy.append(el('strong', '', label));
  button.append(areaIcon(icon), copy);
  button.addEventListener('click', () => {
    applyArea(label, category);
    reportAnalytics('catalog_area', { topic });
  });
  row.append(button);
  return row;
}

function renderAreas() {
  const topics = Object.entries(areas).filter(([topic, { category }]) => {
    const query = tokenize(words.en.topics[topic]);
    return collection.credentials.some((item) => category ? item.category === category :
      query.every((token) => item.searchIndex.has(token)));
  }).map(([topic, area]) => buildArea(topic, area));
  node('featured-topics').replaceChildren(...topics);
  node('featured-areas').hidden = topics.length === 0;
}

function tokenize(value) {
  return normalize(value)
    .replace(/\bpower[\p{P}\s]*bi\b/gu, 'powerbi')
    .replace(/\bc[\p{P}\s]*pro[\p{P}\s]*r\b/gu, 'cpror')
    .match(/[\p{L}\p{N}]+/gu) || [];
}

function criteria() {
  const tokens = tokenize(node('search').value);
  const keywords = tokens.filter((token) => !searchConnectors.has(token));
  return {
    query: [...new Set((keywords.length ? keywords : tokens).map((token) => synonyms.get(token) || token))],
    category: node('category').value,
    issuer: node('issuer').value,
    year: node('year').value,
    sort: node('sort').value,
  };
}

function activeFilters(chosen) {
  return Boolean(chosen.query.length || chosen.category || chosen.issuer || chosen.year);
}

function buildSearchIndex(item, category) {
  const tokens = tokenize([
    typeof item.title === 'string' ? item.title : '', item.title?.pt, item.title?.en, item.issuer,
    typeof category === 'string' ? category : '', category?.pt, category?.en,
    words.pt.categories[item.category], words.en.categories[item.category],
    words.pt.types[item.type], words.en.types[item.type],
    item.progressCertificate ? words.pt.progressCertificate : '', item.progressCertificate ? words.en.progressCertificate : '',
    item.issuer === 'ANBIMA' && item.type === 'badge' ? `${words.pt.microCertificate} ${words.en.microCertificate}` : '',
    words.pt.topics[item.featuredTopic], words.en.topics[item.featuredTopic],
    item.issued, item.completed, item.activated,
  ].filter(Boolean).join(' '));
  return new Set(tokens.flatMap((token) => synonyms.has(token) ? [token, synonyms.get(token)] : [token]));
}

function oneEditAway(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  if (b.length < a.length) return a.slice(i + 1) === b.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function searchScore(item, query) {
  let score = 0;
  for (const token of query) {
    if (item.searchIndex.has(token)) continue;
    const fuzzy = token.length >= 4 && /^\p{L}+$/u.test(token);
    let best = Infinity;
    for (const word of item.searchIndex) {
      if (token.length >= 3 && word.includes(token)) {
        best = 1;
        break;
      }
      if (fuzzy && word.length >= 4 && oneEditAway(token, word)) best = 2;
    }
    if (!Number.isFinite(best)) return Infinity;
    score += best;
  }
  return score;
}

function filterItem(item, chosen) {
  const year = eventDate(item).slice(0, 4);
  if (chosen.category && item.category !== chosen.category) return false;
  if (chosen.issuer && item.issuer !== chosen.issuer) return false;
  return !chosen.year || year === chosen.year;
}

function eventDateLabel(item) {
  const { completion, issue, activation } = strings();
  return item.completed ? completion : item.issued ? issue : activation;
}

function buildRow(item) {
  const row = el('li', 'credential-row');
  const content = el('div', 'credential-content');
  content.append(withTitle(el('h3'), item.title), el('p', 'item-meta', meta(item)));
  row.append(content);
  const recordedDate = eventDate(item);
  if (recordedDate) {
    const date = el('time', 'credential-date');
    date.dateTime = recordedDate;
    date.append(el('span', 'sr-only', `${eventDateLabel(item)} `), displayDate(recordedDate));
    row.append(date);
  }
  row.append(detailButton(item));
  return row;
}

function buildList(items) {
  const list = el('ul', 'credential-list');
  list.setAttribute('role', 'list');
  list.append(...items.map(buildRow));
  return list;
}

function buildCompactList(items) {
  const courses = items.filter((item) => item.type === 'course' || item.type === 'badge');
  if (courses.length <= coursePreviewLimit) return [buildList(items)];
  const selected = new Set(featuredTopics().values());
  for (const item of courses) {
    if (selected.size === coursePreviewLimit) break;
    selected.add(item);
  }
  const additional = new Set(courses.filter((item) => !selected.has(item)));
  const details = el('details', 'secondary-credentials');
  details.open = secondaryOpen;
  details.append(el('summary', '', `${strings().moreCredentials} (${count(additional.size)})`), buildList([...additional]));
  return [buildList(items.filter((item) => !additional.has(item))), details];
}

function renderResults(animate = false) {
  if (!collection) return;
  const chosen = criteria();
  const applied = activeFilters(chosen);
  const compact = view === 'summary' && !applied && chosen.sort === 'relevance';
  const order = comparator(chosen.sort);
  const results = collection.credentials.filter((item) => filterItem(item, chosen))
    .map((item) => [item, searchScore(item, chosen.query)])
    .filter(([, score]) => Number.isFinite(score))
    .sort(([a, aScore], [b, bScore]) => (chosen.sort === 'relevance' ? aScore - bScore : 0) || order(a, b))
    .map(([item]) => item);
  node('clear-filters').disabled = !applied;
  node('result-status').textContent = quantity(results.length);
  const container = node('results');
  const expandedList = container.querySelector('.secondary-credentials');
  if (expandedList) secondaryOpen = expandedList.open;
  if (results.length) {
    container.replaceChildren(...(compact ? buildCompactList(results) : [buildList(results)]));
  } else {
    container.replaceChildren(el('p', 'empty', applied ? strings().filterEmpty : strings().emptyCollection));
  }
  resultsAnimation?.cancel();
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    resultsAnimation = container.animate?.([{ opacity: 0.84 }, { opacity: 1 }], { duration: 140, easing: 'ease-out' });
  }
}

function field(label, value) {
  const container = el('div');
  container.append(el('dt', '', label), el('dd', '', value));
  return container;
}

function renderDetail(item) {
  const t = strings();
  const title = withTitle(el('h2'), item.title);
  title.id = 'credential-title';
  const details = el('dl', 'credential-fields');
  const duration = item.duration;
  const reference = item.classHours ? ` (${count(item.classHours)} ${t.durationUnits.class.hour[Number(item.classHours !== 1)]})` : '';
  const fields = [
    [t.issuer, item.issuer],
    [eventDateLabel(item), displayDate(eventDate(item))],
    [t.hours, duration ? `${formatDuration(duration.seconds, duration.unit).join(' ')}${reference}` : ''],
  ].filter(([, value]) => value);
  details.append(...fields.map(([label, value]) => field(label, value)));
  const content = node('credential-detail');
  content.replaceChildren(title, el('p', 'credential-type', typeLabel(item)));
  if (fields.length) content.append(details);
  const destination = item.validationUrl || item.documentUrl;
  if (destination) {
    const actions = el('div', 'credential-actions');
    const link = external(item.validationUrl ? t.openValidation : t.openDocument, destination, 'button button-secondary');
    const reportOpen = () => reportCredential(item.validationUrl ? 'credential_validation' : 'credential_pdf', item);
    link.addEventListener('click', reportOpen);
    link.addEventListener('auxclick', (event) => { if (event.button === 1) reportOpen(); });
    actions.append(link);
    content.append(actions);
  }
}

function showDetail(item, anchor) {
  activeDetail = item;
  dialogAnchor = anchor;
  renderDetail(item);
  node('credential-dialog').showModal();
  reportCredential('credential_view', item);
}

function resetFilters() {
  window.clearTimeout(searchAnalyticsTimer);
  node('search').value = '';
  for (const id of facetIds) node(id).value = '';
}

function renderLoadState() {
  root.dataset.loadState = loadState;
  node('results').setAttribute('aria-busy', String(loadState === 'loading'));
  node('loading-panel').hidden = loadState !== 'loading';
  node('error-panel').hidden = loadState !== 'error';
  if (loadState !== 'ready') node('result-status').textContent = '';
  const issues = strings().loadIssues;
  node('load-error-message').textContent = loadState === 'error' ? issues[loadIssue] || issues.fallback : '';
}

function redirectLegacyCatalogAnchor() {
  if (!legacyCatalogAnchors.has(location.hash)) return;
  history.replaceState(history.state, '', '#credenciais');
  node('credenciais').scrollIntoView();
}

function reportAnalytics(name, data) {
  const page = new URL(window.location.href);
  if (page.origin !== 'https://daniloatila.github.io' ||
      !['/credentials/', '/credentials/index.html'].includes(page.pathname)) return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  const website = document.querySelector('meta[name="umami-website-id"]')?.content.trim();
  if (!website || !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(website)) return;
  if (name) {
    const interaction = `${name}:${JSON.stringify(data)}`;
    if (analyticsInteractions.has(interaction)) return;
    analyticsInteractions.add(interaction);
  }

  const { searchParams } = page;
  const content = searchParams.get('utm_content');
  const linkedin = searchParams.get('utm_source') === 'linkedin' &&
    searchParams.get('utm_medium') === 'profile' && ['destaque_pt', 'destaque_en'].includes(content);
  const query = linkedin ? `?utm_source=linkedin&utm_medium=profile&utm_content=${content}` : '';
  const referrer = URL.canParse(document.referrer) ? new URL(document.referrer) : null;
  const fromLinkedIn = referrer?.protocol === 'https:' &&
    /^(?:[a-z\d-]+\.)*linkedin\.com$|^lnkd\.in$/i.test(referrer.hostname);

  fetch('https://gateway.umami.is/api/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    redirect: 'error',
    keepalive: true,
    body: JSON.stringify({
      type: 'event',
      payload: {
        website,
        hostname: page.hostname,
        title: 'Professional Credentials Hub',
        url: `/credentials/${query}`,
        referrer: fromLinkedIn ? 'https://www.linkedin.com/' : '',
        ...(name ? { name, data } : {}),
      },
    }),
  }).catch(() => {});
}

function reportSearch() {
  if (!collection) return;
  const { query } = criteria();
  if (!query.some((token) => /\p{L}{2}/u.test(token))) return;
  const topic = Object.keys(analyticsTopics).find((key) => query.some((word) => analyticsTopics[key].includes(word)));
  const outcome = node('results').querySelector('.credential-row') ? 'results' : 'empty';
  reportAnalytics('catalog_search', { topic: topic || 'unclassified', outcome });
}

function reportCredential(name, item) {
  if (!/^credential-[a-f0-9]{18}$/.test(item.id)) return;
  const category = Object.hasOwn(words.en.categories, item.category) ? item.category : 'other';
  reportAnalytics(name, { credential: item.id, category });
}

function reportFilter(facet, value) {
  if (!collection || !value) return;
  const approved = {
    category: () => Object.hasOwn(words.en.categories, value),
    issuer: () => collection.credentials.some((item) => item.issuer === value),
    year: () => /^\d{4}$/.test(value) && collection.credentials.some((item) => eventDate(item).startsWith(value)),
  };
  if (approved[facet]()) reportAnalytics('catalog_filter', { facet, value });
}

function render() {
  translatePage();
  renderProfile();
  if (collection) {
    renderMetrics();
    renderControls();
    renderView();
    renderAreas();
    renderResults();
  }
  renderLoadState();
  if (activeDetail) renderDetail(activeDetail);
}

async function load(focusAfter = false) {
  if (loadState === 'loading') return;
  root.dataset.portalStarted = 'true';
  node('startup-panel').hidden = true;
  loadState = 'loading';
  loadIssue = '';
  renderLoadState();
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), loadTimeout);
  let failure = 'network';
  try {
    const cache = loadAttempts++ ? 'reload' : 'default';
    const response = await fetch(dataUrl, {
      credentials: 'same-origin',
      cache,
      signal: controller.signal,
    });
    failure = 'http';
    if (!response.ok) throw new Error('Collection response failed.');
    failure = 'data';
    collection = readCollection(await response.json());
    failure = 'render';
    loadState = 'ready';
    render();
    redirectLegacyCatalogAnchor();
  } catch {
    loadState = 'error';
    loadIssue = controller.signal.aborted ? 'timeout' : failure;
    if (failure === 'network' && navigator.onLine === false) loadIssue = 'offline';
    if (failure === 'render') {
      collection = null;
      node('results').replaceChildren();
      for (const id of ['featured-areas', 'catalog-tools']) node(id).hidden = true;
      node('credential-count').textContent = '—';
      renderHours(null);
      renderProfile();
    }
    renderLoadState();
  } finally {
    window.clearTimeout(timer);
    delete root.dataset.hydrating;
    if (focusAfter) node(loadState === 'ready' ? 'result-status' : 'retry').focus();
  }
}

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => {
    lang = button.dataset.lang;
    remember('pch-language', lang);
    render();
  });
});

node('theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  remember('pch-theme', root.dataset.theme);
  themeLabel();
});

node('search').addEventListener('input', (event) => {
  renderResults(true);
  window.clearTimeout(searchAnalyticsTimer);
  if (!event.isComposing) searchAnalyticsTimer = window.setTimeout(reportSearch, 800);
});
node('search').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing) return;
  window.clearTimeout(searchAnalyticsTimer);
  reportSearch();
});
for (const facet of facetIds) node(facet).addEventListener('change', (event) => {
  renderResults(true);
  reportFilter(facet, event.currentTarget.value);
});
node('sort').addEventListener('change', () => renderResults(true));
document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    view = button.dataset.view;
    remember('pch-view', view);
    renderView();
    renderResults(true);
  });
});
node('clear-filters').addEventListener('click', () => {
  resetFilters();
  renderResults(true);
  node('search').focus();
});
node('retry').addEventListener('click', () => load(true));
window.addEventListener('online', () => {
  if (loadState === 'error' && loadIssue === 'offline') load();
});
node('credential-dialog').addEventListener('close', () => {
  activeDetail = null;
  dialogAnchor?.focus();
  dialogAnchor = null;
});
node('credential-dialog').querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  node('credential-dialog').close();
});
node('nav-catalog').addEventListener('click', () => {
  if (collection && activeFilters(criteria())) {
    resetFilters();
    renderResults();
  }
});
window.addEventListener('hashchange', redirectLegacyCatalogAnchor);

render();
load();
reportAnalytics();
