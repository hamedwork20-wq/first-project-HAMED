// بيانات التطبيق: نفس لينكات صفحة اللينكات بتاعة مستر حامد، زي ما هي بالظبط.
const LINKS = [
    { id: 'ar-full', group: 'ar', track: 'ar', name: 'المنهج الكامل — الوحدات الأربعة', detail: 'الصفحة الأم: من هنا تدخل على الوحدات الأربعة، بالشرح وبنك التدريبات.', url: 'https://files.instinct.com/i760zfbiug6z' },
    { id: 'ar-u1', group: 'ar', track: 'ar', name: 'الوحدة ١ — تكنولوجيا المعلومات والمجتمع', detail: '٤ دروس: شرح تفاعلي، مثال محلول قبل كل تمرين، بنك تدريبات، وامتحان الوحدة.', url: 'https://files.instinct.com/ll2inoai2wq6' },
    { id: 'ar-u2', group: 'ar', track: 'ar', name: 'الوحدة ٢ — الأمن السيبراني', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/7ce8cj6umjl1' },
    { id: 'ar-u3', group: 'ar', track: 'ar', name: 'الوحدة ٣ — تطبيقات الويب', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/cji63iopve4e' },
    { id: 'ar-u4', group: 'ar', track: 'ar', name: 'الوحدة ٤ — تصميم الويب والوسائط', detail: '٤ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/97crcl0hzi9o' },
    { id: 'ar-guide', group: 'ar', track: 'ar', name: 'دليل استخدام المنهج', detail: 'إزاي تستخدم الموقع صح: منين تبدأ، وإزاي تذاكر كل درس.', url: 'https://files.instinct.com/jiit9jyvy3za' },
    { id: 'ar-exam-1-1', group: 'ar', track: 'ar', name: 'صفحة امتحان درس ١-١', detail: 'أربع خطوات مقفولة: تمهيدي، بكالوريا، مقالي، وامتحان نهائي بكود الصف UNIT1LESSON1.', url: 'https://files.instinct.com/layd5dmtimla' },
    { id: 'ar-qbank', group: 'ar', track: 'ar', name: 'امتحن نفسك — الدرس الأول: تطور تكنولوجيا المعلومات', detail: '٦٨ سؤال بنماذج الإجابة وتحليل مستوى بعد الامتحان', url: 'https://files.instinct.com/jo4hq4q70ibj' },
    { id: 'langs-full', group: 'langs', track: 'langs', name: 'المنهج كامل بالإنجليزي', detail: 'كل دروس كتاب الوزارة، كل درس في صفحة كاملة: شرح، أسئلة بعد كل جزء، ومقالي بروبرك.', url: 'https://files.instinct.com/slmm9xgciwrd-programming-ai-all-lessons' },
    { id: 'langs-u1', group: 'langs', track: 'langs', name: 'امتحان الوحدة ١', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة. التصحيح فوري، وكل سؤال معاه سطر الكتاب ورقم الصفحة.', url: 'https://files.instinct.com/2adg9pp9avba-unit-1-exam-information-technology-and' },
    { id: 'langs-u2', group: 'langs', track: 'langs', name: 'امتحان الوحدة ٢', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/cqpg4xdrm351-unit-2-exam-cybersecurity' },
    { id: 'langs-u3', group: 'langs', track: 'langs', name: 'امتحان الوحدة ٣', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/myvj5j43xb6v-unit-3-exam-web-applications' },
    { id: 'langs-u4', group: 'langs', track: 'langs', name: 'امتحان الوحدة ٤', detail: '٢٤ اختيار و٤ مقالي، ٤٨ درجة، بنفس التصحيح والتحليل.', url: 'https://files.instinct.com/otu9k2djc4yn-unit-4-web-and-media' },
    { id: 'langs-l33', group: 'langs', track: 'langs', name: 'صفحة درس ٣-٣', detail: 'Front-end Basics: تمهيدي ١٠ أسئلة، وامتحان ١٥ سؤال، وزرار المساعدة بيخصم نص درجة.', url: 'https://files.instinct.com/x0glmwikups9-lesson-3-3-front-end-basics' },
    { id: 'prep3-ict', group: 'prep3', track: 'prep3', name: 'صفحة تالتة إعدادي ICT', detail: '٩ دروس بالشرح وتمارين الكتاب والتقييم الأسبوعي، وامتحان الوحدة، وامتحان الدروس ١–٣.', url: 'https://files.instinct.com/u31pxbfgb7wh-ict' },
    { id: 'g6-d4', group: 'g6', track: 'g6', name: 'بلوكيت — درس ٤: أدوات البحث وقواعد البيانات', detail: '٣٨ سؤال. الميعاد اللي كان محدّد للتسليم: ٢٠ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b254e4389d4d196ce9a295d', past: true },
    { id: 'g6-d5', group: 'g6', track: 'g6', name: 'بلوكيت — درس ٥: أنظمة التشغيل', detail: '٢٣ سؤال. الميعاد اللي كان محدّد للتسليم: ١٩ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b254f195c29da8d21807758', past: true },
    { id: 'g6-d6', group: 'g6', track: 'g6', name: 'بلوكيت — درس ٦: أنا مصمم مواقع', detail: '٢٣ سؤال. الميعاد اللي كان محدّد للتسليم: ١٩ ديسمبر.', url: 'https://play.blooket.com/play?hwId=6b255b6ce5025c022576097c', past: true },
    { id: 'other-site', group: 'other', track: 'all', name: 'صفحة الطلبة — موقعك', detail: 'الموقع اللي بيتبعت للطلبة: المواد بالمراحل، الحصص، وزرار التواصل على واتساب.', url: 'https://files.instinct.com/9ijqjrjyvsrg' },
    { id: 'other-plan', group: 'other', track: 'all', name: 'خطة أول ٣٠ يوم', detail: 'أربع جمعات من ٢٥ ديسمبر لـ ١٥ يناير، بالسعر والرسايل الجاهزة للنسخ. الصفحة دي خاصة بحسابك، مفتوحة ليك لوحدك.', url: 'https://files.instinct.com/v5i8iheoumts' }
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

const TRACKS = [
    { id: 'all', label: 'الكل' },
    { id: 'ar', label: '٢ ثانوي · بكالوريا' },
    { id: 'langs', label: '٢ ثانوي · لغات' },
    { id: 'prep3', label: 'تالتة إعدادي' },
    { id: 'g6', label: 'سادسة ابتدائي' }
];

const LESSON_IDS = {
    all: ['ar-full', 'ar-u1', 'ar-u2', 'ar-u3', 'ar-u4', 'ar-guide', 'langs-full', 'prep3-ict', 'g6-d4', 'g6-d5', 'g6-d6'],
    ar: ['ar-full', 'ar-u1', 'ar-u2', 'ar-u3', 'ar-u4', 'ar-guide'],
    langs: ['langs-full'],
    prep3: ['prep3-ict'],
    g6: ['g6-d4', 'g6-d5', 'g6-d6']
};

const EXAM_IDS = {
    all: ['ar-exam-1-1', 'langs-u1', 'langs-u2', 'langs-u3', 'langs-u4', 'langs-l33'],
    ar: ['ar-exam-1-1'],
    langs: ['langs-u1', 'langs-u2', 'langs-u3', 'langs-u4', 'langs-l33'],
    prep3: [],
    g6: []
};

const TRACK_NOTES = {
    exams: {
        prep3: 'امتحان الوحدة وامتحان الدروس ١–٣ جوه صفحة تالتة إعدادي — افتحها من تبويب الدروس.',
        g6: 'سادسة ابتدائي شغلهم على بلوكيت — الواجبات في تبويب الدروس.'
    },
    lessons: {
        prep3: '',
        g6: 'روابط بلوكيت دي واجبات بميعاد تسليم، والميعاد اللي كان محدّد عدّى. غيّر تاريخ التسليم من صفحة الواجب قبل ما تبعتها للطلبة.'
    }
};

const byId = new Map(LINKS.map((link) => [link.id, link]));
const WHATSAPP = 'https://wa.me/201273517798';

const state = {
    track: 'all',
    query: ''
};

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function store(key, value) {
    try {
        if (value === undefined) return window.localStorage.getItem(key);
        window.localStorage.setItem(key, value);
        return value;
    } catch (error) {
        return null;
    }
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

function linkCard(link) {
    const card = el('article', 'card link-row');
    const head = el('p', 'link-head', link.name);
    if (link.past) head.appendChild(el('span', 'chip chip-past', 'الميعاد عدّى'));
    card.appendChild(head);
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

function trackChips(host) {
    host.textContent = '';
    if (!profile || profile.track !== 'all') return;
    const row = el('div', 'chips');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'اختار الصف');
    TRACKS.forEach((track) => {
        const button = el('button', 'chip-btn', track.label);
        button.type = 'button';
        button.setAttribute('aria-pressed', String(state.track === track.id));
        button.addEventListener('click', () => {
            state.track = track.id;
            store('track.v1', track.id);
            renderAll();
        });
        row.appendChild(button);
    });
    host.appendChild(row);
}

function featureCard(title, detail, actionLabel, actionHref, extra) {
    const card = el('article', 'feature');
    card.appendChild(el('p', 'feature-title', title));
    card.appendChild(el('p', 'feature-detail', detail));
    const actions = el('div', 'link-actions');
    const link = el('a', 'btn btn-gold', actionLabel);
    link.href = actionHref;
    if (extra && extra.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    }
    actions.appendChild(link);
    card.appendChild(actions);
    return card;
}

function renderHome() {
    const title = document.getElementById('home-title');
    if (title && profile) title.textContent = profile.track === 'all' ? 'كل شغلك في مكان واحد' : `أهلاً يا ${profile.name}`;
    const intro = document.getElementById('home-intro');
    if (intro && profile) {
        intro.textContent = profile.track === 'all'
            ? 'أهلاً يا مستر حامد. كل شغلك هنا: الدروس، الامتحانات، الفيديوهات، واللينكات.'
            : `أهلاً يا ${profile.name}. كل حاجة خاصة بصف ${gradeLabel(profile.track)} هنا.`;
    }
    trackChips(document.getElementById('home-tracks'));
    renderHomeProgress();

    const featured = document.getElementById('home-featured');
    featured.textContent = '';

    const bank = byId.get('ar-qbank');
    if (state.track === 'all' || state.track === 'ar') {
        featured.appendChild(featureCard('امتحن نفسك في الدرس الأول', '٦٨ سؤال بنماذج الإجابة، وتحليل لمستواك بعد الامتحان.', 'ابدأ الامتحان', bank.url, { external: true }));
    }

    featured.appendChild(featureCard('خطة إنقاذ الوحدة الأولى', 'خمس حلقات مراجعة للوحدة الأولى — لسه بتتسجل، وأول ما تترفع هتلاقي لينكاتها هنا.', 'شوف الحلقات', '#/videos'));

    const wa = el('article', 'card link-row');
    wa.appendChild(el('p', 'link-head', 'محتاج حاجة؟ كلمني على واتساب'));
    wa.appendChild(el('p', 'link-detail', 'ابعت رسالة على واتساب للاستفسار عن المواعيد والمجموعات.'));
    const waActions = el('div', 'link-actions');
    const waBtn = el('a', 'mini mini-open', 'افتح واتساب');
    waBtn.href = WHATSAPP;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waActions.appendChild(waBtn);
    wa.appendChild(waActions);
    featured.appendChild(wa);

    renderInstallHint();
}

function renderInstallHint() {
    const host = document.getElementById('install-hint');
    host.textContent = '';
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (standalone || store('install-hint.v1') === 'off') return;

    const card = el('section', 'install');
    card.appendChild(el('p', 'install-title', 'ثبّت التطبيق على شاشة موبايلك'));
    const ios = /iPad|iPhone|iPod/.test(window.navigator.userAgent);
    card.appendChild(el('p', 'install-text', ios
        ? 'من سفاري: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية». بعدها بيفتح زي أي تطبيق على جهازك.'
        : 'من كروم: قائمة ⋮ ← «إضافة إلى الشاشة الرئيسية». بعدها بيفتح زي أي تطبيق على جهازك.'));

    const actions = el('div', 'install-actions');
    if (window.__installPrompt) {
        const install = el('button', 'mini mini-open', 'ثبّت الآن');
        install.type = 'button';
        install.addEventListener('click', async () => {
            const prompt = window.__installPrompt;
            window.__installPrompt = null;
            if (!prompt) return;
            prompt.prompt();
            try { await prompt.userChoice; } catch (error) { /* المستخدم قفل القائمة */ }
            renderInstallHint();
        });
        actions.appendChild(install);
    }
    const later = el('button', 'mini mini-copy', 'مش دلوقتي');
    later.type = 'button';
    later.addEventListener('click', () => {
        store('install-hint.v1', 'off');
        renderInstallHint();
    });
    actions.appendChild(later);
    card.appendChild(actions);
    host.appendChild(card);
}

function groupLabel(track) {
    const found = TRACKS.find((item) => item.id === track);
    return found ? found.label : '';
}

function renderGrouped(host, ids) {
    let lastTrack = null;
    ids.forEach((id) => {
        const link = byId.get(id);
        if (!link) return;
        if (state.track === 'all' && link.track !== lastTrack) {
            host.appendChild(el('p', 'group-label', groupLabel(link.track)));
            lastTrack = link.track;
        }
        host.appendChild(linkCard(link));
    });
}

function renderLessons() {
    trackChips(document.getElementById('lessons-tracks'));
    const host = document.getElementById('lessons-list');
    host.textContent = '';
    renderGrouped(host, LESSON_IDS[state.track] || []);
    const note = TRACK_NOTES.lessons[state.track];
    if (note) host.appendChild(el('p', 'callout', note));
    const generic = document.getElementById('lessons-callout');
    if (generic) generic.hidden = state.track === 'g6';
}

function renderExams() {
    trackChips(document.getElementById('exams-tracks'));

    const featured = document.getElementById('exams-featured');
    featured.textContent = '';
    if (state.track === 'all' || state.track === 'ar') {
        const bank = byId.get('ar-qbank');
        featured.appendChild(featureCard('امتحن نفسك — الدرس الأول', '٦٨ سؤال بنماذج الإجابة وتحليل مستوى بعد الامتحان.', 'ابدأ الامتحان', bank.url, { external: true }));
    }

    const host = document.getElementById('exams-list');
    host.textContent = '';
    const ids = EXAM_IDS[state.track] || [];
    renderGrouped(host, ids);
    if (ids.length === 0) {
        const note = TRACK_NOTES.exams[state.track];
        host.appendChild(el('p', 'empty', note || 'مفيش امتحانات مستقلة للصف ده.'));
    }
    if (state.track === 'all' || state.track === 'ar') {
        host.appendChild(el('p', 'callout', 'امتحانات الوحدات العربية جوه صفحة كل وحدة — افتح الوحدة من تبويب الدروس.'));
    }
}

function renderVideos() {
    const host = document.getElementById('videos-list');
    host.textContent = '';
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

function normalize(text) {
    return text.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
}

function renderLinks() {
    const tools = document.getElementById('links-tools');
    tools.textContent = '';
    const search = el('input', 'search');
    search.type = 'search';
    search.placeholder = 'دوّر باسم الصفحة أو الدرس';
    search.setAttribute('aria-label', 'ابحث في اللينكات');
    search.value = state.query;
    search.addEventListener('input', () => {
        state.query = search.value;
        renderLinksBody();
    });
    tools.appendChild(search);
    const chipHost = el('div');
    tools.appendChild(chipHost);
    trackChips(chipHost);
    renderLinksBody();
}

function renderLinksBody() {
    const host = document.getElementById('links-body');
    host.textContent = '';
    const query = normalize(state.query.trim());
    let shown = 0;

    GROUPS.forEach((group) => {
        if (group.id === 'other' && state.track !== 'all') return;
        if (state.track !== 'all' && group.id !== state.track && group.id !== 'other') return;

        const items = LINKS.filter((link) => link.group === group.id).filter((link) => {
            if (!query) return true;
            return normalize(`${link.name} ${link.detail}`).includes(query);
        });

        if (items.length === 0 && !(group.note && !query)) return;

        const block = el('section', 'link-group');
        block.appendChild(el('p', 'group-label', group.label));
        block.appendChild(el('h3', 'group-title', group.title));
        const list = el('div', 'list');
        items.forEach((link) => {
            list.appendChild(linkCard(link));
            shown += 1;
        });
        block.appendChild(list);
        if (group.note && !query) block.appendChild(el('p', 'callout', group.note));
        host.appendChild(block);
    });

    if (shown === 0) {
        host.appendChild(el('p', 'empty', query ? 'مفيش لينك بالاسم ده. جرّب كلمة أقصر زي «الوحدة ٢» أو «بلوكيت» أو «امتحان».' : 'مفيش لينكات في الصف ده.'));
    }
}

// ===== الملف الشخصي والتقدم =====
const PROFILE_KEY = 'profile.v1';
const PROGRESS_KEY = 'progress.v1';

const UNITS = [
    { id: 'ar-u1', track: 'ar', name: 'الوحدة ١ — تكنولوجيا المعلومات والمجتمع', link: 'ar-u1', steps: ['درس ١', 'درس ٢', 'درس ٣', 'درس ٤'], badge: 'شارة عالم التكنولوجيا' },
    { id: 'ar-u2', track: 'ar', name: 'الوحدة ٢ — الأمن السيبراني', link: 'ar-u2', steps: ['درس ١', 'درس ٢', 'درس ٣'], badge: 'شارة حامي البيانات' },
    { id: 'ar-u3', track: 'ar', name: 'الوحدة ٣ — تطبيقات الويب', link: 'ar-u3', steps: ['درس ١', 'درس ٢', 'درس ٣'], badge: 'شارة باني الويب' },
    { id: 'ar-u4', track: 'ar', name: 'الوحدة ٤ — تصميم الويب والوسائط', link: 'ar-u4', steps: ['درس ١', 'درس ٢', 'درس ٣', 'درس ٤'], badge: 'شارة مصمم الوسائط' },
    { id: 'langs-u1', track: 'langs', name: 'Unit 1 — Information Technology', link: 'langs-u1', steps: ['امتحان الوحدة'], badge: 'شارة Unit 1' },
    { id: 'langs-u2', track: 'langs', name: 'Unit 2 — Cybersecurity', link: 'langs-u2', steps: ['امتحان الوحدة'], badge: 'شارة Unit 2' },
    { id: 'langs-u3', track: 'langs', name: 'Unit 3 — Web Applications', link: 'langs-u3', steps: ['امتحان الوحدة'], badge: 'شارة Unit 3' },
    { id: 'langs-u4', track: 'langs', name: 'Unit 4 — Web and Media', link: 'langs-u4', steps: ['امتحان الوحدة'], badge: 'شارة Unit 4' },
    { id: 'prep3-ict', track: 'prep3', name: 'منهج تالتة إعدادي ICT', link: 'prep3-ict', steps: ['درس ١', 'درس ٢', 'درس ٣', 'درس ٤', 'درس ٥', 'درس ٦', 'درس ٧', 'درس ٨', 'درس ٩'], badge: 'شارة ICT' },
    { id: 'g6-ict', track: 'g6', name: 'منهج سادسة ابتدائي ICT', link: 'g6-d4', steps: ['درس ٤', 'درس ٥', 'درس ٦'], badge: 'شارة المبتدئ' }
];

const MASCOT = '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D77A"/><stop offset="1" stop-color="#C9A227"/></linearGradient></defs><path d="M60 6 74 44l40 2-31 25 11 39-34-22-34 22 11-39L6 46l40-2Z" fill="url(#mg)" stroke="#8A6A12" stroke-width="2"/><circle cx="48" cy="55" r="6" fill="#12263C"/><circle cx="72" cy="55" r="6" fill="#12263C"/><circle cx="50" cy="53" r="2" fill="#fff"/><circle cx="74" cy="53" r="2" fill="#fff"/><path d="M48 70c4 6 20 6 24 0" fill="none" stroke="#12263C" stroke-width="4" stroke-linecap="round"/></svg>';

let profile = null;
let progress = {};

function readJson(key, fallback) {
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
}

function writeJson(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) { /* التخزين مقفول */ }
}

function loadLocal() {
    profile = readJson(PROFILE_KEY, null);
    progress = readJson(PROGRESS_KEY, {}) || {};
}

function saveProfile(data) {
    profile = data;
    writeJson(PROFILE_KEY, data);
}

function saveProgress() {
    writeJson(PROGRESS_KEY, progress);
}

function unitsFor(track) {
    return track === 'all' ? UNITS : UNITS.filter((unit) => unit.track === track);
}

function doneSteps(unitId) {
    const list = progress[unitId];
    return Array.isArray(list) ? list : [];
}

function toggleStep(unitId, index) {
    const list = new Set(doneSteps(unitId));
    if (list.has(index)) list.delete(index);
    else list.add(index);
    progress[unitId] = Array.from(list).sort((a, b) => a - b);
    saveProgress();
}

function unitComplete(unit) {
    return doneSteps(unit.id).length >= unit.steps.length;
}

function trackStats(track) {
    const units = unitsFor(track);
    const total = units.reduce((sum, unit) => sum + unit.steps.length, 0);
    const done = units.reduce((sum, unit) => sum + Math.min(doneSteps(unit.id).length, unit.steps.length), 0);
    return { done, total, units };
}

function arNum(value) {
    return String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
}

function gradeLabel(track) {
    const found = TRACKS.find((item) => item.id === track);
    return found ? found.label : '';
}

function progressBar(done, total) {
    const wrap = el('div', 'bar');
    wrap.setAttribute('role', 'progressbar');
    wrap.setAttribute('aria-valuemin', '0');
    wrap.setAttribute('aria-valuemax', String(total));
    wrap.setAttribute('aria-valuenow', String(done));
    const fill = el('span', 'bar-fill');
    fill.style.width = total ? `${Math.round((done / total) * 100)}%` : '0%';
    wrap.appendChild(fill);
    return wrap;
}

function badgeCard(unit, compact) {
    const card = el('section', compact ? 'celebrate celebrate-compact' : 'celebrate');
    const mascot = el('span', 'mascot');
    mascot.innerHTML = MASCOT;
    card.appendChild(mascot);

    const name = profile && profile.name ? profile.name : 'يا بطل';
    card.appendChild(el('p', 'celebrate-kicker', `برافو يا ${name}!`));
    card.appendChild(el('p', 'celebrate-title', `خلصت ${unit.name}`));
    card.appendChild(el('p', 'celebrate-badge', `خدت ${unit.badge}`));

    const actions = el('div', 'link-actions');
    const print = el('button', 'mini mini-open', 'اطبع الشارة');
    print.type = 'button';
    print.addEventListener('click', () => printBadge(unit));
    actions.appendChild(print);
    card.appendChild(actions);
    return card;
}

function printBadge(unit) {
    const area = document.getElementById('print-area');
    area.textContent = '';
    const sheet = el('div', 'badge-sheet');
    const mascot = el('span', 'badge-mascot');
    mascot.innerHTML = MASCOT;
    sheet.appendChild(mascot);
    sheet.appendChild(el('p', 'badge-kicker', 'شهادة إتمام'));
    sheet.appendChild(el('p', 'badge-title', unit.badge));
    sheet.appendChild(el('p', 'badge-line', `اتمنحت لـ ${profile && profile.name ? profile.name : 'الطالب'}`));
    sheet.appendChild(el('p', 'badge-line', `لإتمام ${unit.name}`));
    const today = new Date();
    const date = `${arNum(today.getDate())} ${['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][today.getMonth()]} ${arNum(today.getFullYear())}`;
    sheet.appendChild(el('p', 'badge-foot', `مستر حامد · برمجة وذكاء اصطناعي — ${date}`));
    area.appendChild(sheet);
    document.body.classList.add('printing');
    window.print();
    window.setTimeout(() => document.body.classList.remove('printing'), 800);
}

function unitCard(unit) {
    const done = Math.min(doneSteps(unit.id).length, unit.steps.length);
    const complete = unitComplete(unit);
    const card = el('article', complete ? 'card unit unit-complete' : 'card unit');

    const head = el('div', 'unit-head');
    head.appendChild(el('p', 'unit-name', unit.name));
    head.appendChild(el('span', 'unit-count', `${arNum(done)} من ${arNum(unit.steps.length)}`));
    card.appendChild(head);
    card.appendChild(progressBar(done, unit.steps.length));

    const steps = el('div', 'steps');
    unit.steps.forEach((label, index) => {
        const checked = doneSteps(unit.id).includes(index);
        const button = el('button', checked ? 'step step-on' : 'step', checked ? `✓ ${label}` : label);
        button.type = 'button';
        button.setAttribute('aria-pressed', String(checked));
        button.addEventListener('click', () => {
            toggleStep(unit.id, index);
            renderAll();
        });
        steps.appendChild(button);
    });
    card.appendChild(steps);

    const link = byId.get(unit.link);
    if (link) {
        const actions = el('div', 'link-actions');
        const open = el('a', 'mini mini-open', 'افتح الوحدة');
        open.href = link.url;
        open.target = '_blank';
        open.rel = 'noopener noreferrer';
        actions.appendChild(open);
        card.appendChild(actions);
    }

    if (complete) card.appendChild(badgeCard(unit, true));
    return card;
}

function renderProgress() {
    const host = document.getElementById('lessons-progress');
    host.textContent = '';
    if (!profile || profile.track === 'all') return;

    const stats = trackStats(profile.track);
    const section = el('section', 'progress');
    const head = el('div', 'progress-head');
    head.appendChild(el('p', 'progress-title', 'تقدمك'));
    head.appendChild(el('span', 'unit-count', `${arNum(stats.done)} من ${arNum(stats.total)}`));
    section.appendChild(head);
    section.appendChild(progressBar(stats.done, stats.total));
    section.appendChild(el('p', 'progress-hint', 'علّم على الدرس اللي خلصته، والتطبيق بيحسب معاك. مفيش حاجة بتتبعت لأي حد.'));

    stats.units.forEach((unit) => section.appendChild(unitCard(unit)));
    host.appendChild(section);
}

function renderHomeProgress() {
    const host = document.getElementById('home-progress');
    host.textContent = '';
    if (!profile || profile.track === 'all') return;

    const stats = trackStats(profile.track);
    const card = el('section', 'card progress-card');
    const head = el('div', 'progress-head');
    head.appendChild(el('p', 'progress-title', 'تقدمك في المنهج'));
    head.appendChild(el('span', 'unit-count', `${arNum(stats.done)} من ${arNum(stats.total)}`));
    card.appendChild(head);
    card.appendChild(progressBar(stats.done, stats.total));

    if (stats.total > 0 && stats.done === stats.total) {
        card.appendChild(el('p', 'progress-hint', 'خلصت كل الدروس! راجع بسرعة على اللي محتاج تثبيت، وجرب الامتحانات.'));
    } else {
        const actions = el('div', 'link-actions');
        const go = el('a', 'mini mini-open', 'كمّل من حيث ما وقفت');
        go.href = '#/lessons';
        actions.appendChild(go);
        card.appendChild(actions);
    }
    host.appendChild(card);
}

function renderProfileChip() {
    const chip = document.getElementById('profile-chip');
    const nameNode = document.getElementById('profile-name');
    const gradeNode = document.getElementById('profile-grade');
    if (!profile) {
        chip.hidden = true;
        return;
    }
    chip.hidden = false;
    nameNode.textContent = profile.name;
    gradeNode.textContent = profile.track === 'all' ? 'كل الصفوف' : gradeLabel(profile.track);
}

function trackPicker(host, current, onPick) {
    host.textContent = '';
    TRACKS.filter((track) => track.id !== 'all').forEach((track) => {
        const button = el('button', 'chip-btn', track.label);
        button.type = 'button';
        button.setAttribute('aria-pressed', String(current === track.id));
        button.addEventListener('click', () => {
            host.querySelectorAll('.chip-btn').forEach((node) => node.setAttribute('aria-pressed', 'false'));
            button.setAttribute('aria-pressed', 'true');
            onPick(track.id);
        });
        host.appendChild(button);
    });
}

function showGate() {
    const gate = document.getElementById('gate');
    gate.hidden = false;
    document.querySelector('.bottom-nav').hidden = true;
    document.querySelector('.app-footer').hidden = true;
    document.getElementById('profile-chip').hidden = true;

    let picked = null;
    trackPicker(document.getElementById('gate-tracks'), null, (value) => { picked = value; });

    const error = document.getElementById('gate-error');
    document.getElementById('gate-start').addEventListener('click', () => {
        const name = document.getElementById('gate-name').value.trim();
        if (name.length < 2) {
            error.textContent = 'اكتب اسمك الأول (حرفين على الأقل).';
            return;
        }
        if (!picked) {
            error.textContent = 'اختار صفك الأول.';
            return;
        }
        error.textContent = '';
        saveProfile({ name, track: picked, teacher: false });
        startApp();
    });

    document.getElementById('gate-teacher').addEventListener('click', () => {
        saveProfile({ name: 'مستر حامد', track: 'all', teacher: true });
        startApp();
    });
}

function openSheet() {
    if (!profile) return;
    const sheet = document.getElementById('profile-sheet');
    sheet.hidden = false;
    const nameInput = document.getElementById('sheet-name');
    nameInput.value = profile.name;
    let picked = profile.track === 'all' ? null : profile.track;
    trackPicker(document.getElementById('sheet-tracks'), picked, (value) => { picked = value; });

    document.getElementById('sheet-save').onclick = () => {
        const name = nameInput.value.trim();
        if (name.length < 2) return;
        const teacher = profile.teacher && !picked;
        saveProfile({ name, track: picked || (teacher ? 'all' : profile.track), teacher });
        sheet.hidden = true;
        state.track = profile.track;
        renderAll();
        renderProfileChip();
        showRoute(false);
    };
    document.getElementById('sheet-cancel').onclick = () => { sheet.hidden = true; };
    document.getElementById('sheet-reset').onclick = () => {
        try {
            window.localStorage.removeItem(PROFILE_KEY);
            window.localStorage.removeItem(PROGRESS_KEY);
        } catch (error) { /* ignore */ }
        window.location.reload();
    };
}

function startApp() {
    document.getElementById('gate').hidden = true;
    document.querySelector('.bottom-nav').hidden = false;
    document.querySelector('.app-footer').hidden = false;
    state.track = profile.track;
    renderProfileChip();
    renderAll();
    showRoute(false);
}

const ROUTES = ['home', 'lessons', 'exams', 'videos', 'links'];
const TITLES = {
    home: 'مستر حامد — برمجة وذكاء اصطناعي',
    lessons: 'الدروس · مستر حامد',
    exams: 'الامتحانات · مستر حامد',
    videos: 'الفيديوهات · مستر حامد',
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
    document.querySelectorAll('.bnav').forEach((tab) => {
        if (tab.dataset.tab === route) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
    });
    document.title = TITLES[route];
    if (scroll) window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderAll() {
    renderHome();
    renderLessons();
    renderProgress();
    renderExams();
    renderLinks();
}

function start() {
    loadLocal();
    renderVideos();

    document.getElementById('profile-chip').addEventListener('click', openSheet);

    window.addEventListener('hashchange', () => showRoute(true));
    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        window.__installPrompt = event;
        renderInstallHint();
    });

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        });
    }

    if (!profile) {
        showGate();
        return;
    }
    startApp();
}

start();
