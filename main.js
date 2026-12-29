// ---------- Тексты. Русские лежат в index.html, английские здесь ----------
const en = {
    title: 'Hades: apps, websites and bots from Kyrgyzstan',
    navProjects: 'Projects',
    navAbout: 'About',
    automation: 'Automation',
    services: 'Services',
    contacts: 'Contacts',
    lead: 'I build apps, websites and Telegram bots for people and shops in Kyrgyzstan.',
    about: 'I’m an entrepreneur and a vibe coder with a programming background. AI writes most of the code, I decide what to build and spot what’s wrong.',
    aboutShort: 'An entrepreneur and a vibe coder with a programming background.',
    write: 'Message me on Telegram',
    zakupShort: 'Shops order from suppliers',
    zskladShort: 'Stock and checkout for shops',
    onoyShort: 'Bills, taxes and cards on your phone',
    berekeShort: 'Smartphones in installments',
    kontoraShort: 'AI employees for Windows',
    mockups: 'Mockups',
    demo: 'Demo',
    support: 'I also have several years in tech support behind me, from trainee to lead specialist.',
    automationText: 'Routine work can be handed to a program. For example, a request from a chat gets sorted, lands in a spreadsheet, and the customer gets a reply right away.',
    node1: 'Request',
    node2: 'AI sorts it',
    node3: 'Spreadsheet',
    node4: 'Reply',
    s1: 'Telegram bots',
    s1Text: 'They take requests, answer, send notifications and keep groups in order.',
    s1Link: 'Example: Downloader-Bot',
    s2: 'Websites',
    s2Text: 'From a page with contacts to a working dashboard with goods, checkout and reports.',
    s2Link: 'Example: ZSklad demo',
    s3: 'Apps',
    s3Text: 'Small apps for business: a mockup first, then a Flutter build.',
    s3Link: 'Example: OnoY',
    s4: 'Automation',
    s4Text: 'I connect services so that repetitive work runs by itself.',
    s4Link: 'Example: Server-Warden',
    contactsText: 'I take orders from businesses. Tell me on Telegram what you need, a couple of sentences is enough.',
    source: 'This site’s code on GitHub'
};

// ---------- IDE: проекты как файлы ----------
const files = {
    zakup: {
        name: 'Zakup.KG', img: { ru: 'assets/zakup.svg' },
        run: { href: 'https://zakup-kg.github.io/Zakup.KG/', ru: 'Посмотреть макеты', en: 'See the mockups' },
        repo: 'https://github.com/Zakup-KG/Zakup.KG',
        ru: `// Магазины заказывают товар
// у поставщиков Кыргызстана
export const zakup = {
  role: 'основатель',
  team: 2,
  stack: [
    'Flutter',
    'PocketBase',
  ],
  next: 'запуск',
};`,
        en: `// Shops order goods from
// suppliers in Kyrgyzstan
export const zakup = {
  role: 'founder',
  team: 2,
  stack: [
    'Flutter',
    'PocketBase',
  ],
  next: 'launch',
};`
    },
    zsklad: {
        name: 'ZSklad', img: { ru: 'assets/zsklad-ru.svg', en: 'assets/zsklad-en.svg' },
        run: { href: 'https://zakup-kg.github.io/ZSklad/demo/', ru: 'Открыть демо', en: 'Try the demo' },
        repo: 'https://github.com/Zakup-KG/ZSklad',
        ru: `// Склад и касса для магазинов
import { zakup } from './zakup';

export const zsklad = {
  goodsFrom: zakup,
  scanner: true,
  debts: true,
  reports: 'Excel',
  demo: 'в браузере',
};`,
        en: `// Stock and checkout for shops
import { zakup } from './zakup';

export const zsklad = {
  goodsFrom: zakup,
  scanner: true,
  debts: true,
  reports: 'Excel',
  demo: 'in the browser',
};`
    },
    onoy: {
        name: 'OnoY', img: { ru: 'assets/onoy.svg' },
        run: { href: 'https://github.com/Hades-db/OnoY', ru: 'Открыть на GitHub', en: 'Open on GitHub' },
        ru: `// Свет, газ, вода, налоги
// и карты в одном приложении
class OnoY extends App {
  final platform = 'Android';
  final data = 'на телефоне';
  final cloud = false;

  final reminders = true;
  final receipts = 'QR, PDF';
}`,
        en: `// Electricity, gas, water,
// taxes and cards in one app
class OnoY extends App {
  final platform = 'Android';
  final data = 'on the phone';
  final cloud = false;

  final reminders = true;
  final receipts = 'QR, PDF';
}`
    },
    bereke: {
        name: 'Bereke', img: { ru: 'assets/bereke-ru.svg', en: 'assets/bereke-en.svg' },
        run: { href: 'https://github.com/Hades-db/Bereke', ru: 'Открыть на GitHub', en: 'Open on GitHub' },
        ru: `# Смартфоны в рассрочку
# без бумаг
class Bereke(Project):
    months = [3, 6, 12, 24]
    stack = ["FastAPI", "JS"]
    status = "рабочий макет"

    def decide(self, client):
        check_id(client)
        return schedule(client)`,
        en: `# Smartphones in installments,
# no paperwork
class Bereke(Project):
    months = [3, 6, 12, 24]
    stack = ["FastAPI", "JS"]
    status = "prototype"

    def decide(self, client):
        check_id(client)
        return schedule(client)`
    },
    kontora: {
        name: 'Kontora', img: { ru: 'assets/kontora.svg' },
        run: { href: 'https://github.com/Hades-db/Kontora/releases/latest', ru: 'Скачать', en: 'Download' },
        repo: 'https://github.com/Hades-db/Kontora',
        ru: `// ИИ-сотрудники для Windows
import { you } from './you';

export const kontora = {
  read: true,
  change: you.say('Можно'),
  staff: ['директор',
    'юрист', 'маркетолог',
    'завхоз', 'хакер'],
};`,
        en: `// AI employees for Windows
import { you } from './you';

export const kontora = {
  read: true,
  change: you.say('OK'),
  staff: ['director',
    'lawyer', 'marketer',
    'caretaker', 'hacker'],
};`
    }
};

// ---------- Терминал: ответы на команды ----------
const bots = [
    ['Server-Warden', 'следит за Docker и портами', 'watches Docker and ports'],
    ['Downloader-Bot', 'видео и музыка по ссылке', 'video and music from a link'],
    ['Teacher-Bot', 'учит программировать', 'teaches programming'],
    ['Admin-Bot', 'модерирует группы', 'moderates groups'],
    ['IP-Conversion', 'считает подсети для Cisco', 'calculates subnets for Cisco']
];
const words = {
    ru: {
        help: 'Команды: bots, projects, stack, learn, contact, cat, clear',
        whoami: 'hades, предприниматель и вайбкодер',
        stack: 'Python, Dart, JavaScript, Flutter, Electron, FastAPI, aiogram, SQLAlchemy, PocketBase, Docker',
        learn: 'UX-исследования, дизайн-системы, продуктовая аналитика, интервью с клиентами',
        cat: 'Мяу. Коты на меню вас услышали.',
        sudo: 'Нет прав. Тут главные коты.',
        unknown: command => `Не знаю команду «${command}». Наберите help.`,
        hint: 'Наберите help или нажмите команду внизу.'
    },
    en: {
        help: 'Commands: bots, projects, stack, learn, contact, cat, clear',
        whoami: 'hades, entrepreneur and vibe coder',
        stack: 'Python, Dart, JavaScript, Flutter, Electron, FastAPI, aiogram, SQLAlchemy, PocketBase, Docker',
        learn: 'UX research, design systems, product analytics, customer interviews',
        cat: 'Meow. The cats on the menu heard you.',
        sudo: 'Permission denied. The cats are in charge here.',
        unknown: command => `Unknown command “${command}”. Type help.`,
        hint: 'Type help or tap a command below.'
    }
};

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
let lang = 'ru';
let file = 'zakup';

// ---------- IDE ----------
const tokens = /(\/\/.*|#.*)|('[^']*'|"[^"]*")|\b(export|const|import|from|class|extends|final|def|return|self)\b|\b(true|false|\d+)\b/g;

function paint(line) {
    const parts = [];
    let end = 0;
    for (const match of line.matchAll(tokens)) {
        parts.push(line.slice(end, match.index));
        const span = document.createElement('span');
        span.className = 'cskd'[match.slice(1).findIndex(Boolean)];
        span.textContent = match[0];
        parts.push(span);
        end = match.index + match[0].length;
    }
    parts.push(line.slice(end));
    return parts;
}

function openFile(name) {
    file = name;
    const project = files[name];
    $$('[data-file]').forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.file === name)));
    $('.code').replaceChildren(...project[lang].split('\n').map((line, i) => {
        const row = document.createElement('li');
        const text = document.createElement('span');
        row.style.setProperty('--i', i);
        text.append(...paint(line));
        row.append(text);
        return row;
    }));
    $('.preview').dataset.brand = name;
    $('.preview h2').textContent = project.name;
    $('.preview img').src = project.img[lang] || project.img.ru;
    $('.run').href = project.run.href;
    $('.run').textContent = project.run[lang];
    $('.repo').hidden = !project.repo;
    if (project.repo) $('.repo').href = project.repo;
}
$$('[data-file]').forEach(tab => tab.addEventListener('click', () => openFile(tab.dataset.file)));

// ---------- Терминал ----------
const screen = $('.screen');

function print(content, className) {
    const row = document.createElement('p');
    if (className) row.className = className;
    row.append(...[content].flat());
    screen.append(row);
}

function link(text, href) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
}

function run(command) {
    const say = words[lang];
    const name = command.toLowerCase().replace(/^ls\s+/, '').replace(/\/$/, '');
    if (name === 'clear') return screen.replaceChildren();
    print(command, 'cmd');
    if (name === 'bots') {
        bots.forEach(([bot, ru, english]) => {
            print([link(bot, `https://github.com/Hades-db/${bot}`), document.createElement('br'), lang === 'ru' ? ru : english]);
        });
    } else if (name === 'projects' || name === 'ls') {
        Object.values(files).forEach(project => print(link(project.name, project.run.href)));
    } else if (name === 'contact' || name === 'contacts') {
        print(link('t.me/God_Hades_db', 'https://t.me/God_Hades_db'));
    } else if (/^sudo\b/.test(name)) {
        print(say.sudo);
    } else if (['help', 'whoami', 'stack', 'learn', 'cat'].includes(name)) {
        print(say[name]);
        if (name === 'cat') $$('.cat').forEach(smile);
    } else {
        print(say.unknown(command));
    }
    screen.scrollTop = screen.scrollHeight;
}

function restart() {
    screen.replaceChildren();
    run('whoami');
    run('ls bots');
    run('stack');
    run('learn');
    print(words[lang].hint, 'hint');
    screen.scrollTop = 0;
}

$('.prompt').addEventListener('submit', event => {
    event.preventDefault();
    const input = $('#command');
    const command = input.value.trim();
    input.value = '';
    if (command) run(command);
});
$$('.quick button').forEach(button => button.addEventListener('click', () => run(button.textContent)));

// ---------- Коты смотрят на курсор или палец, а от клика щурятся ----------
const cats = $$('.cat');
let calm;

function smile(cat) {
    cat.classList.add('happy');
    setTimeout(() => cat.classList.remove('happy'), 1400);
}

function look(event) {
    cats.forEach(cat => {
        const box = cat.querySelector('.head').getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        const far = Math.max(Math.hypot(dx, dy), 160);
        cat.style.setProperty('--x', (dx / far).toFixed(2));
        cat.style.setProperty('--y', (dy / far).toFixed(2));
    });
    clearTimeout(calm);
    calm = setTimeout(() => cats.forEach(cat => {
        cat.style.setProperty('--x', 0);
        cat.style.setProperty('--y', 0);
    }), 4000);
}

addEventListener('pointermove', look, { passive: true });
addEventListener('pointerdown', look, { passive: true });
cats.forEach(cat => cat.addEventListener('click', () => smile(cat)));

// ---------- Язык ----------
const ru = { title: document.title };
const nodes = $$('[data-t]');
const pictures = $$('[data-en-src]');
nodes.forEach(node => { ru[node.dataset.t] = node.textContent; });
pictures.forEach(img => { img.dataset.ruSrc = img.getAttribute('src'); });

function setLang(next) {
    lang = next;
    const text = lang === 'en' ? en : ru;
    document.documentElement.lang = lang;
    document.title = text.title;
    nodes.forEach(node => { node.textContent = text[node.dataset.t]; });
    pictures.forEach(img => {
        const src = lang === 'en' ? img.dataset.enSrc : img.dataset.ruSrc;
        if (img.getAttribute('src') !== src) img.src = src;
    });
    $$('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    openFile(file);
    restart();
}

function firstLang() {
    const fromLink = new URLSearchParams(location.search).get('lang');
    if (fromLink === 'ru' || fromLink === 'en') return fromLink;
    try {
        const saved = localStorage.getItem('lang');
        if (saved === 'ru' || saved === 'en') return saved;
    } catch { /* хранилище закрыто, решаем по языку браузера */ }
    return navigator.languages.some(code => /^(ru|ky)\b/i.test(code)) ? 'ru' : 'en';
}

$$('[data-lang]').forEach(button => button.addEventListener('click', () => {
    setLang(button.dataset.lang);
    try { localStorage.setItem('lang', button.dataset.lang); } catch { /* не запомним, не страшно */ }
}));
setLang(firstLang());
