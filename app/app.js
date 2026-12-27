// بيانات التطبيق: نفس لينكات صفحة اللينكات بتاعة مستر حامد، زي ما هي بالظبط.
const LINKS = [
    { id: 'ar-full', group: 'ar', name: 'المنهج الكامل — الوحدات الأربعة', detail: 'الصفحة الأم: من هنا تدخل على الوحدات الأربعة، بالشرح وبنك التدريبات.', url: 'https://files.instinct.com/i760zfbiug6z' },
    { id: 'ar-u1', group: 'ar', name: 'الوحدة ١ — تكنولوجيا المعلومات والمجتمع', detail: '٤ دروس: شرح تفاعلي، مثال محلول قبل كل تمرين، بنك تدريبات، وامتحان الوحدة.', url: 'https://files.instinct.com/ll2inoai2wq6' },
    { id: 'ar-u2', group: 'ar', name: 'الوحدة ٢ — الأمن السيبراني', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/7ce8cj6umjl1' },
    { id: 'ar-u3', group: 'ar', name: 'الوحدة ٣ — تطبيقات الويب', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/cji63iopve4e' },
    { id: 'ar-u4', group: 'ar', name: 'الوحدة ٤ — تصميم الويب والوسائط', detail: '٤ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/97crcl0hzi9o' },
    { id: 'ar-guide', group: 'ar', name: 'دليل استخدام المنهج', detail: 'إزاي تستخدم الموقع صح: منين تبدأ، وإزاي تذاكر كل درس.', url: 'https://files.instinct.com/jiit9jyvy3za' },
    { id: 'ar-exam-1-1', group: 'ar', name: 'صفحة امتحان درس ١-١', detail: 'أربع خطوات مقفولة: تمهيدي، بكالوريا، مقالي، وامتحان نهائي بكود الصف UNIT1LESSON1.', url: 'https://files.instinct.com/layd5dmtimla' },
    { id: 'ar-qbank', group: 'ar', name: 'امتحن نفسك — الدرس الأول: تطور تكنولوجيا المعلومات', detail: '٦٨ سؤال بنماذج الإجابة وتحليل مستوى بعد الامتحان', url: 'https://files.instinct.com/jo4hq4q70ibj' },
    { id: 'langs-full', group: 'langs', name: 'المنهج كامل بالإنجليزي', detail: 'كل دروس كتاب الوزارة، كل درس في صفحة كاملة: شرح، أسئلة بعد كل جزء، ومقالي بروبرك.', url: 'https://files.instinct.com/slmm9xgciwrd-programming-ai-all-lessons' },
    { id: 'langs-u1', group: 'langs', name: 'امتحان الوحدة ١', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة. التصحيح فوري، وكل سؤال معاه سطر الكتاب ورقم الصفحة.', url: 'https://files.instinct.com/2adg9pp9avba-unit-1-exam-information-technology-and' },
    { id: 'langs-u2', group: 'langs', name: 'امتحان الوحدة ٢', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/cqpg4xdrm351-unit-2-exam-cybersecurity' },
    { id: 'langs-u3', group: 'langs', name: 'امتحان الوحدة ٣', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/myvj5j43xb6v-unit-3-exam-web-applications' },
    { id: 'langs-u4', group: 'langs', name: 'امتحان الوحدة ٤', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/otu9k2djc4yn-unit-4-web-and-media' },
    { id: 'langs-l33', group: 'langs', name: 'صفحة درس ٣-٣', detail: 'Front-end Basics: تمهيدي ١٠ أسئلة، وامتحان ١٥ سؤال، وزرار المساعدة بيخصم نص درجة.', url: 'https://files.instinct.com/x0glmwikups9-lesson-3-3-front-end-basics' },
    { id: 'prep3-ict', group: 'prep3', name: 'صفحة تالتة إعدادي ICT', detail: '٩ دروس بالشرح وتمارين الكتاب والتقييم الأسبوعي، وامتحان الوحدة، وامتحان الدروس ١–٣.', url: 'https://files.instinct.com/u31pxbfgb7wh-ict' },
    { id: 'g6-d4', group: 'g6', name: 'بلوكيت — درس ٤: أدوات البحث وقواعد البيانات', detail: '٣٨ سؤال. الميعاد اللي كان محدّد للتسليم: ٢٠ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b254e4389d4d196ce9a295d' },
    { id: 'g6-d5', group: 'g6', name: 'بلوكيت — درس ٥: أنظمة التشغيل', detail: '٢٣ سؤال. الميعاد اللي كان محدّد للتسليم: ١٩ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b254f195c29da8d21807758' },
    { id: 'g6-d6', group: 'g6', name: 'بلوكيت — درس ٦: أنا مصمم مواقع', detail: '٢٣ سؤال. الميعاد اللي كان محدّد للتسليم: ١٩ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b255b6ce5025c022576097c' },
    { id: 'other-site', group: 'other', name: 'صفحة الطلبة — موقعك', detail: 'الموقع اللي بيتبعت للطلبة: المواد بالمراحل، الحصص، وزرار التواصل على واتساب.', url: 'https://files.instinct.com/9ijqjrjyvsrg' },
    { id: 'other-plan', group: 'other', name: 'خطة أول ٣٠ يوم', detail: 'أربع جمعات من ٢٥ ديسمبر لـ ١٥ يناير، بالسعر والرسايل الجاهزة للنسخ. الصفحة دي خاصة بحسابك، مفتوحة ليك لوحدك.', url: 'https://files.instinct.com/v5i8iheoumts' }
];

const GROUPS = [
    { id: 'ar', label: 'تانية ثانوي · بكالوريا', title: 'عربي — المنهج والامتحانات' },
    { id: 'langs', label: 'تانية ثانوي · لغات', title: 'المنهج بالإنجليزي وامتحانات الوحدات' },
    { id: 'prep3', label: 'تالتة إعدادي · لغات', title: 'ICT' },
    { id: 'prep1', label: 'أولى إعدادي · لغات', title: 'ICT', note: 'لسه مفيش صفحة على النت لأولى إعدادي. درس ٨ (قواعد البيانات) عندك كملف، وأول ما تعمله صفحة هتلاقي لينكها هنا.' },
    { id: 'g6', label: 'سادسة ابتدائي · لغات', title: 'ICT على بلوكيت', note: 'روابط بلوكيت دي واجبات بميعاد تسليم، والميعاد اللي كان محدّد عدّى. لو عايز تشغّلها تاني، غيّر تاريخ التسليم من صفحة الواجب في بلوكيت قبل ما تبعتها للطلبة.' },
    { id: 'other', label: 'صفحات تانية', title: 'موقعك وخطة الشغل' }
];

const EPISODES = [
    { n: 1, title: 'تطور تكنولوجيا المعلومات والتحول الاجتماعى', meta: '٣٥ دقيقة تقريبًا' },
    { n: 2, title: 'إزاي الذكاء الاصطناعي بيفكر', meta: '٢٥ دقيقة تقريبًا' },
    { n: 3, title: 'الذكاء الاصطناعي في الحياة اليومية والصناعة', meta: '٢٠ دقيقة تقريبًا' },
    { n: 4, title: 'القضايا الأخلاقية', meta: '٣٠ دقيقة تقريبًا' },
    { n: 5, title: 'مراجعة ليلة الامتحان', meta: '٢٢–٢٥ دقيقة' }
];

const SECTIONS = {
    exams: [
        { label: 'عربي — بكالوريا', ids: ['ar-exam-1-1'], note: 'امتحانات الوحدات العربية جوه صفحة كل وحدة في تبويب بنوك الأسئلة.' },
        { label: 'لغات', ids: ['langs-u1', 'langs-u2', 'langs-u3', 'langs-u4', 'langs-l33'] }
    ],
    banks: [
        { label: 'المنهج عربي', ids: ['ar-full', 'ar-u1', 'ar-u2', 'ar-u3', 'ar-u4', 'ar-guide'] },
        { label: 'المنهج إنجليزي', ids: ['langs-full'] },
        { label: 'إعدادي', ids: ['prep3-ict'] }
    ]
};

const byId = new Map(LINKS.map((link) => [link.id, link]));
const WHATSAPP = 'https://wa.me/201273517798';

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function linkCard(link) {
    const card = el('article', 'card link-row');
    card.appendChild(el('p', 'link-head', link.name));
    card.appendChild(el('p', 'link-detail', link.detail));

    const actions = el('div', 'link-actions');
    const open = el('a', 'mini mini-open', 'افتح');
    open.href = link.url;
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    actions.appendChild(open);

    const copy = el('button', 'mini mini-copy', 'انسخ اللينك');
    copy.type = 'button';
    copy.addEventListener('click', () => copyUrl(link.url, copy));
    actions.appendChild(copy);

    card.appendChild(actions);
    return card;
}

function copyUrl(url, button) {
    const done = () => {
        button.textContent = 'اتنسخ';
        window.setTimeout(() => { button.textContent = 'انسخ اللينك'; }, 1600);
    };
    const failed = () => {
        button.textContent = 'اضغط مطولًا على اللينك';
        window.setTimeout(() => { button.textContent = 'انسخ اللينك'; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(failed);
        return;
    }
    try {
        const field = document.createElement('textarea');
        field.value = url;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy') ? done() : failed();
        document.body.removeChild(field);
    } catch (error) {
        failed();
    }
}

function sectionBlocks(host, sections) {
    sections.forEach((section) => {
        host.appendChild(el('h3', 'group-title', section.label));
        const list = el('div', 'list');
        section.ids.forEach((id) => {
            const link = byId.get(id);
            if (link) list.appendChild(linkCard(link));
        });
        host.appendChild(list);
        if (section.note) host.appendChild(el('p', 'callout', section.note));
    });
}

function renderVideos() {
    const host = document.getElementById('videos-list');
    EPISODES.forEach((episode) => {
        const card = el('article', 'card ep');
        card.appendChild(el('span', 'ep-num', String(episode.n)));
        const body = el('div');
        const title = el('p', 'ep-title', episode.title);
        title.appendChild(el('span', 'chip', 'قريب'));
        body.appendChild(title);
        body.appendChild(el('p', 'ep-meta', `الحلقة ${episode.n} · ${episode.meta}`));
        card.appendChild(body);
        host.appendChild(card);
    });
}

function renderQuiz() {
    const host = document.getElementById('quiz-body');
    const card = el('article', 'card link-row');
    card.appendChild(el('p', 'link-head', 'بنك أسئلة الدرس الأول — تطور تكنولوجيا المعلومات'));
    card.appendChild(el('p', 'link-detail', '٦٨ سؤال بنماذج الإجابة وتحليل مستوى بعد الامتحان.'));
    const actions = el('div', 'link-actions');
    const open = el('a', 'btn btn-gold', 'ابدأ الامتحان');
    open.href = byId.get('ar-qbank').url;
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    actions.appendChild(open);
    card.appendChild(actions);
    host.appendChild(card);
}

function renderContact() {
    const host = document.getElementById('contact-body');
    const card = el('article', 'card link-row');
    const head = el('p', 'link-head', 'واتساب — ');
    const number = document.createElement('bdi');
    number.textContent = '٠١٢٧٣٥١٧٧٩٨';
    head.appendChild(number);
    card.appendChild(head);
    card.appendChild(el('p', 'link-detail', 'ابعت رسالة على واتساب للاستفسار عن المواعيد والمجموعات.'));
    const actions = el('div', 'link-actions');
    const wa = el('a', 'btn btn-gold', 'افتح واتساب');
    wa.href = WHATSAPP;
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    actions.appendChild(wa);
    card.appendChild(actions);
    host.appendChild(card);

    const site = byId.get('other-site');
    const second = el('article', 'card link-row');
    second.appendChild(el('p', 'link-head', 'صفحة الطلبة — موقعك'));
    second.appendChild(el('p', 'link-detail', site.detail));
    const siteActions = el('div', 'link-actions');
    const siteOpen = el('a', 'mini mini-open', 'افتح الصفحة');
    siteOpen.href = site.url;
    siteOpen.target = '_blank';
    siteOpen.rel = 'noopener noreferrer';
    siteActions.appendChild(siteOpen);
    second.appendChild(siteActions);
    host.appendChild(second);
}

function renderLinks() {
    const host = document.getElementById('links-body');
    GROUPS.forEach((group) => {
        host.appendChild(el('h3', 'group-title', `${group.label} — ${group.title}`));
        const list = el('div', 'list');
        LINKS.filter((link) => link.group === group.id).forEach((link) => list.appendChild(linkCard(link)));
        host.appendChild(list);
        if (group.note) host.appendChild(el('p', 'callout', group.note));
    });
}

function renderHome() {
    const host = document.getElementById('home-tiles');
    const tiles = [
        { title: 'الامتحانات', sub: 'امتحانات الوحدات', href: '#/exams' },
        { title: 'بنوك الأسئلة', sub: 'تدريبات كل درس', href: '#/banks' },
        { title: 'كل اللينكات', sub: '٢٠ لينك', href: '#/links' },
        { title: 'تواصل', sub: 'واتساب', href: '#/contact' }
    ];
    tiles.forEach((tile) => {
        const node = el('a', 'tile');
        node.href = tile.href;
        node.appendChild(el('span', 'tile-title', tile.title));
        node.appendChild(el('span', 'tile-sub', tile.sub));
        host.appendChild(node);
    });
}

const ROUTES = ['home', 'videos', 'exams', 'quiz', 'banks', 'contact', 'links'];
const TITLES = {
    home: 'مستر حامد — برمجة وذكاء اصطناعي',
    videos: 'الفيديوهات · مستر حامد',
    exams: 'الامتحانات · مستر حامد',
    quiz: 'امتحن نفسك · مستر حامد',
    banks: 'بنوك الأسئلة · مستر حامد',
    contact: 'تواصل · مستر حامد',
    links: 'كل اللينكات · مستر حامد'
};

function currentRoute() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
    return ROUTES.includes(raw) ? raw : 'home';
}

function showRoute(scroll) {
    const route = currentRoute();
    ROUTES.forEach((name) => {
        const panel = document.getElementById(`panel-${name}`);
        if (panel) panel.hidden = name !== route;
    });
    document.querySelectorAll('.tab').forEach((tab) => {
        if (tab.dataset.tab === route) {
            tab.setAttribute('aria-current', 'page');
            tab.scrollIntoView({ inline: 'center', block: 'nearest' });
        } else {
            tab.removeAttribute('aria-current');
        }
    });
    document.title = TITLES[route];
    if (scroll) window.scrollTo({ top: 0, behavior: 'auto' });
}

function start() {
    renderHome();
    renderVideos();
    sectionBlocks(document.getElementById('exams-body'), SECTIONS.exams);
    renderQuiz();
    sectionBlocks(document.getElementById('banks-body'), SECTIONS.banks);
    renderContact();
    renderLinks();
    showRoute(false);
    window.addEventListener('hashchange', () => showRoute(true));

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
    }
}

start();
