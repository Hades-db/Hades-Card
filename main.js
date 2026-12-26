// Язык: русский текст лежит в index.html, английский здесь
const en = {
    title: 'Hades: apps, websites and bots from Kyrgyzstan',
    lead: 'I build apps, websites and Telegram bots for people and shops in Kyrgyzstan.',
    about: 'I’m an entrepreneur and a vibe coder with a programming background. AI writes most of the code, I decide what to build and spot what’s wrong.',
    support: 'I also have several years in tech support behind me, from trainee to lead specialist.',
    write: 'Message me on Telegram',
    commercial: 'Commercial projects',
    zakup: 'Shops order goods from suppliers: catalog, orders, delivery, deferred payment. It started as my idea, and I’m building it with a friend.',
    zakupLink: 'See the mockups',
    zsklad: 'Stock and checkout for shops. Connected to Zakup.KG.',
    zskladLink: 'Try the demo',
    onoy: 'Electricity, gas, water, taxes and cards in one Android app. Your data stays on the phone.',
    bereke: 'Smartphones in installments, no paperwork: catalog, ID check, decision and payment schedule. A working prototype for now.',
    personal: 'Personal projects',
    warden: 'Watches Docker and open ports, sends alerts to Telegram',
    downloader: 'Turns a link into a video, music or photo right in the chat',
    teacher: 'Teaches programming and reviews your code with AI',
    admin: 'Moderates groups: welcome, anti-spam, warnings',
    ip: 'Calculates subnets and writes commands for Cisco Packet Tracer',
    stack: 'What I build with',
    learning: 'Learning now',
    learningText: 'UX research, design systems, product analytics and customer interviews',
    contact: 'Need a bot, a website or an app?',
    contactText: 'I take orders from businesses. Tell me on Telegram what you need.',
    source: 'This site’s code on GitHub'
};

const ru = { title: document.title };
const nodes = document.querySelectorAll('[data-t]');
const pictures = document.querySelectorAll('[data-en-src]');
const buttons = document.querySelectorAll('[data-lang]');
nodes.forEach(node => { ru[node.dataset.t] = node.textContent; });
pictures.forEach(img => { img.dataset.ruSrc = img.getAttribute('src'); });

function setLang(lang) {
    const text = lang === 'en' ? en : ru;
    document.documentElement.lang = lang;
    document.title = text.title;
    nodes.forEach(node => { node.textContent = text[node.dataset.t]; });
    pictures.forEach(img => {
        const src = lang === 'en' ? img.dataset.enSrc : img.dataset.ruSrc;
        if (img.getAttribute('src') !== src) img.src = src;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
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

buttons.forEach(button => button.addEventListener('click', () => {
    setLang(button.dataset.lang);
    try { localStorage.setItem('lang', button.dataset.lang); } catch { /* не запомним, не страшно */ }
}));
setLang(firstLang());

// Коты смотрят на курсор или палец, а от клика щурятся
const cats = document.querySelectorAll('.cat');
let calm;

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
cats.forEach(cat => cat.addEventListener('click', () => {
    cat.classList.add('happy');
    setTimeout(() => cat.classList.remove('happy'), 1400);
}));
