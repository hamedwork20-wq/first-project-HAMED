// بيانات التطبيق: نفس لينكات صفحة اللينكات بتاعة مستر حامد، زي ما هي بالظبط.
const LINKS = [
    { id: 'ar-full', group: 'ar', track: 'ar', name: 'المنهج الكامل — الوحدات الأربعة', detail: 'الصفحة الأم: من هنا تدخل على الوحدات الأربعة، بالشرح وبنك التدريبات.', url: 'https://files.instinct.com/i760zfbiug6z' },
    { id: 'ar-u1', group: 'ar', track: 'ar', name: 'الوحدة ١ — تكنولوجيا المعلومات والمجتمع', detail: '٤ دروس: شرح تفاعلي، مثال محلول قبل كل تمرين، بنك تدريبات، وامتحان الوحدة.', url: 'https://files.instinct.com/ll2inoai2wq6' },
    { id: 'ar-u2', group: 'ar', track: 'ar', name: 'الوحدة ٢ — الأمن السيبراني', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/7ce8cj6umjl1' },
    { id: 'ar-u3', group: 'ar', track: 'ar', name: 'الوحدة ٣ — تطبيقات الويب', detail: '٣ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/cji63iopve4e' },
    { id: 'ar-u4', group: 'ar', track: 'ar', name: 'الوحدة ٤ — تصميم الويب والوسائط', detail: '٤ دروس بنفس الشكل: شرح، مثال محلول، وتدريبات بعد كل جزء.', url: 'https://files.instinct.com/97crcl0hzi9o' },
    { id: 'ar-guide', group: 'ar', track: 'ar', name: 'دليل استخدام المنهج', detail: 'إزاي تستخدم الموقع صح: منين تبدأ، وإزاي تذاكر كل درس.', url: 'https://files.instinct.com/jiit9jyvy3za' },
    { id: 'ar-exam-1-1-app', group: 'ar', track: 'ar', name: 'امتحان درس ١-١ — جوه التطبيق', detail: 'أربع خطوات: تمهيدي، بكالوريا، مقالي، ونهائي بكود الصف. التصحيح وصفحات الكتاب على طول، وشغال من غير نت.', url: '#/exam/1-1', inApp: true },
    { id: 'ar-exam-1-1', group: 'ar', track: 'ar', name: 'نسخة الويب من امتحان درس ١-١', detail: 'نفس الامتحان على النت، للطالب اللي مش لاقي التطبيق أو بيفتحه من جهاز تاني.', url: 'https://files.instinct.com/layd5dmtimla' },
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

// فيديوهات يوتيوب: كل فيديو سطر واحد. عشان تضيف فيديو جديد، انسخ سطر وحط الـ id من لينك اليوتيوب،
// والعنوان الحقيقي زي ما هو مكتوب على القناة، والوحدة والدرس اللي بيخصه.
const VIDEOS = [
    {
        id: 'M3gRHef916I',
        unit: 'الوحدة الأولى',
        lesson: 'الدرس ١-١',
        title: 'الدرس ١-١: تطور تكنولوجيا المعلومات والتحول الاجتماعي | برمجة وذكاء اصطناعي تانية بكالوريا',
        length: '٥:٤٣',
        date: '٣١ ديسمبر ٢٠٢٦'
    },
    {
        id: 'QMvPcxgtMkg',
        unit: 'الوحدة الأولى',
        lesson: 'الدرس ١-١',
        title: 'حل سؤال مقالي — قانون مور | الدرس ١-١ | البرمجة والذكاء الاصطناعي — تانية ثانوي',
        length: '٥:٠٠',
        date: '١ يناير ٢٠٢٧'
    }
];

// قوائم التشغيل: بتتعرض فوق فيديوهات الوحدة عشان الطالب يشغّل الوحدة كاملة ورا بعضها.
const PLAYLISTS = [
    {
        id: 'PLdHR10jqi-Lw',
        unit: 'الوحدة الأولى',
        title: 'الوحدة الأولى: تطور تكنولوجيا المعلومات والتحول الاجتماعي',
        count: 2,
        thumb: 'M3gRHef916I'
    }
];

const CHANNEL_URL = 'https://www.youtube.com/@MrHamed_AI';

const TRACKS = [
    { id: 'all', label: 'الكل' },
    { id: 'ar', label: '٢ ثانوي · بكالوريا' },
    { id: 'langs', label: '٢ ثانوي · لغات' },
    { id: 'prep3', label: 'تالتة إعدادي' },
    { id: 'g6', label: 'سادسة ابتدائي' }
];

const LESSON_IDS = {
    all: ['ar-u1', 'ar-u2', 'ar-u3', 'ar-u4', 'ar-full', 'ar-guide', 'langs-full', 'prep3-ict', 'g6-d4', 'g6-d5', 'g6-d6'],
    ar: ['ar-u1', 'ar-u2', 'ar-u3', 'ar-u4', 'ar-full', 'ar-guide'],
    langs: ['langs-full'],
    prep3: ['prep3-ict'],
    g6: ['g6-d4', 'g6-d5', 'g6-d6']
};

const EXAM_IDS = {
    all: ['ar-exam-1-1-app', 'ar-exam-1-1', 'langs-u1', 'langs-u2', 'langs-u3', 'langs-u4', 'langs-l33'],
    ar: ['ar-exam-1-1-app', 'ar-exam-1-1'],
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

const ONLINE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.2 9.5h17.6M3.2 14.5h17.6"/><path d="M12 3c2.3 2.5 3.5 5.5 3.5 9s-1.2 6.5-3.5 9c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z"/></svg>';

const APP_URL = 'https://hamedwork20-wq.github.io/first-project-HAMED/app/';
// كود QR متولّد محليًا للينك التطبيق، مرسوم كـ SVG من غير أي طلب خارجي.
const QR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 41" shape-rendering="crispEdges"><path d="M4 4h7v1h-7zM15 4h2v1h-2zM21 4h1v1h-1zM23 4h5v1h-5zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM16 5h1v1h-1zM19 5h1v1h-1zM21 5h1v1h-1zM24 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h3v1h-3zM18 6h1v1h-1zM23 6h4v1h-4zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h5v1h-5zM19 7h1v1h-1zM21 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM15 8h6v1h-6zM22 8h2v1h-2zM25 8h3v1h-3zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h2v1h-2zM22 9h1v1h-1zM26 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h2v1h-2zM15 11h1v1h-1zM20 11h1v1h-1zM24 11h3v1h-3zM4 12h1v1h-1zM6 12h5v1h-5zM13 12h1v1h-1zM16 12h3v1h-3zM21 12h2v1h-2zM24 12h1v1h-1zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h5v1h-5zM4 13h2v1h-2zM9 13h1v1h-1zM15 13h1v1h-1zM17 13h1v1h-1zM20 13h1v1h-1zM22 13h4v1h-4zM27 13h1v1h-1zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM4 14h1v1h-1zM7 14h6v1h-6zM14 14h7v1h-7zM22 14h1v1h-1zM24 14h3v1h-3zM29 14h2v1h-2zM32 14h1v1h-1zM34 14h2v1h-2zM5 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM12 15h1v1h-1zM14 15h2v1h-2zM17 15h1v1h-1zM19 15h2v1h-2zM24 15h2v1h-2zM29 15h1v1h-1zM32 15h5v1h-5zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h5v1h-5zM15 16h1v1h-1zM18 16h4v1h-4zM23 16h1v1h-1zM28 16h2v1h-2zM31 16h3v1h-3zM35 16h2v1h-2zM4 17h3v1h-3zM12 17h1v1h-1zM14 17h4v1h-4zM19 17h1v1h-1zM21 17h1v1h-1zM24 17h1v1h-1zM27 17h1v1h-1zM29 17h3v1h-3zM33 17h4v1h-4zM4 18h1v1h-1zM9 18h2v1h-2zM14 18h1v1h-1zM17 18h5v1h-5zM24 18h1v1h-1zM26 18h1v1h-1zM28 18h4v1h-4zM35 18h1v1h-1zM4 19h1v1h-1zM9 19h1v1h-1zM12 19h3v1h-3zM16 19h1v1h-1zM18 19h2v1h-2zM22 19h1v1h-1zM24 19h7v1h-7zM33 19h2v1h-2zM4 20h1v1h-1zM6 20h2v1h-2zM9 20h6v1h-6zM19 20h3v1h-3zM26 20h4v1h-4zM31 20h2v1h-2zM36 20h1v1h-1zM5 21h1v1h-1zM9 21h1v1h-1zM13 21h1v1h-1zM15 21h2v1h-2zM20 21h1v1h-1zM22 21h2v1h-2zM26 21h2v1h-2zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM4 22h1v1h-1zM6 22h5v1h-5zM14 22h1v1h-1zM16 22h2v1h-2zM19 22h1v1h-1zM22 22h1v1h-1zM25 22h2v1h-2zM31 22h2v1h-2zM34 22h1v1h-1zM7 23h1v1h-1zM11 23h6v1h-6zM19 23h1v1h-1zM22 23h1v1h-1zM25 23h2v1h-2zM31 23h6v1h-6zM5 24h1v1h-1zM8 24h4v1h-4zM15 24h2v1h-2zM18 24h1v1h-1zM21 24h1v1h-1zM25 24h5v1h-5zM32 24h2v1h-2zM35 24h2v1h-2zM4 25h4v1h-4zM9 25h1v1h-1zM11 25h1v1h-1zM13 25h3v1h-3zM18 25h3v1h-3zM24 25h2v1h-2zM27 25h1v1h-1zM29 25h2v1h-2zM36 25h1v1h-1zM4 26h1v1h-1zM10 26h4v1h-4zM15 26h4v1h-4zM21 26h1v1h-1zM24 26h1v1h-1zM30 26h1v1h-1zM32 26h4v1h-4zM4 27h1v1h-1zM8 27h2v1h-2zM11 27h2v1h-2zM16 27h2v1h-2zM20 27h1v1h-1zM24 27h2v1h-2zM27 27h1v1h-1zM31 27h1v1h-1zM33 27h3v1h-3zM4 28h1v1h-1zM6 28h2v1h-2zM10 28h1v1h-1zM13 28h1v1h-1zM15 28h1v1h-1zM18 28h1v1h-1zM21 28h1v1h-1zM23 28h2v1h-2zM26 28h8v1h-8zM36 28h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM16 29h2v1h-2zM20 29h1v1h-1zM22 29h2v1h-2zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM36 29h1v1h-1zM4 30h7v1h-7zM14 30h4v1h-4zM19 30h1v1h-1zM22 30h1v1h-1zM25 30h1v1h-1zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM14 31h1v1h-1zM17 31h1v1h-1zM19 31h2v1h-2zM22 31h2v1h-2zM25 31h1v1h-1zM27 31h2v1h-2zM32 31h4v1h-4zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h3v1h-3zM17 32h3v1h-3zM21 32h2v1h-2zM25 32h2v1h-2zM28 32h6v1h-6zM36 32h1v1h-1zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h3v1h-3zM19 33h1v1h-1zM21 33h2v1h-2zM24 33h1v1h-1zM27 33h3v1h-3zM32 33h1v1h-1zM34 33h3v1h-3zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h1v1h-1zM14 34h2v1h-2zM17 34h4v1h-4zM22 34h1v1h-1zM24 34h1v1h-1zM28 34h1v1h-1zM30 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h2v1h-2zM17 35h1v1h-1zM20 35h1v1h-1zM25 35h2v1h-2zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h1v1h-1zM16 36h1v1h-1zM18 36h1v1h-1zM20 36h2v1h-2zM24 36h1v1h-1zM27 36h2v1h-2zM30 36h2v1h-2zM33 36h1v1h-1zM35 36h1v1h-1z" fill="currentColor"/></svg>';

function qrBox(className) {
    const box = el('div', className);
    box.innerHTML = QR_SVG;
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', 'كود QR لفتح التطبيق');
    return box;
}

function onlineMark() {
    const mark = el('span', 'online-mark');
    mark.innerHTML = ONLINE_ICON;
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', 'بيفتح على النت');
    mark.title = 'بيفتح على النت — محتاج إنترنت';
    return mark;
}

function onlineLegend(text) {
    const line = el('p', 'legend');
    line.appendChild(onlineMark());
    line.appendChild(document.createTextNode(text));
    return line;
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

// لينكات المنهج الكامل: بتتعرض كمدخل عام للوحدات، مش وحدة خامسة.
const OVERVIEW_IDS = ['ar-full'];

// في تبويب الدروس بس: صفحة المنهج الكامل رابط ثانوي تحت الوحدات، بكلام يوضّح إنها مش وحدة خامسة.
const LESSON_OVERVIEW_COPY = {
    title: 'المنهج كله في صفحة واحدة',
    detail: 'نفس الوحدات الأربعة، بس كلها في صفحة واحدة. مناسب لو بتفضل تذاكر من صفحة واحدة بدل صفحة لكل وحدة.'
};

function linkCard(link, options) {
    const copy = options || {};
    const card = el('article', OVERVIEW_IDS.includes(link.id) ? 'card link-row link-overview' : 'card link-row');
    const head = el('p', 'link-head', copy.title || link.name);
    if (OVERVIEW_IDS.includes(link.id)) head.appendChild(el('span', 'chip chip-overview', 'تصفح شامل'));
    if (link.past) head.appendChild(el('span', 'chip chip-past', 'الميعاد عدّى'));
    if (link.inApp) {
        head.appendChild(el('span', 'chip', 'جوه التطبيق'));
        const badge = window.HAMED_EXAM_11 && window.HAMED_EXAM_11.summary();
        if (badge) head.appendChild(el('span', 'chip', badge));
    }
    card.appendChild(head);
    card.appendChild(el('p', 'link-detail', copy.detail || link.detail));

    const actions = el('div', 'link-actions');
    const open = el('a', 'mini mini-open', link.inApp ? 'افتح الامتحان' : 'افتح');
    open.href = link.url;
    if (!link.inApp) {
        open.target = '_blank';
        open.rel = 'noopener noreferrer';
        open.appendChild(onlineMark());
    }
    actions.appendChild(open);

    if (profile && profile.teacher) {
        const copy = el('button', 'mini mini-copy', 'انسخ اللينك');
        copy.type = 'button';
        copy.addEventListener('click', () => copyUrl(link.url, copy));
        actions.appendChild(copy);
    }

    card.appendChild(actions);
    return card;
}

function trackChips(host) {
    host.textContent = '';
    if (!profile || !profile.teacher) return;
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
        link.appendChild(onlineMark());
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
        featured.appendChild(featureCard('امتحان درس ١-١ جوه التطبيق', 'أربع خطوات: تمهيدي، بكالوريا، مقالي، ونهائي. تصحيح فوري مع سطر الكتاب ورقم الصفحة، وشغال من غير نت.', 'ابدأ من هنا', '#/exam/1-1'));
        featured.appendChild(featureCard('امتحن نفسك في الدرس الأول', '٦٨ سؤال بنماذج الإجابة، وتحليل لمستواك بعد الامتحان.', 'ابدأ الامتحان', bank.url, { external: true }));
    }

    featured.appendChild(featureCard('فيديوهات الوحدة الأولى', `${arNum(VIDEOS.length)} فيديو على القناة لحد دلوقتي — الشرح وحل الأسئلة، وبتشتغل جوه التطبيق.`, 'شوف الفيديوهات', '#/videos'));

    const wa = el('article', 'card link-row');
    wa.appendChild(el('p', 'link-head', 'محتاج حاجة؟ كلمني على واتساب'));
    wa.appendChild(el('p', 'link-detail', 'ابعت رسالة على واتساب للاستفسار عن المواعيد والمجموعات.'));
    const waActions = el('div', 'link-actions');
    const waBtn = el('a', 'mini mini-open', 'افتح واتساب');
    waBtn.href = WHATSAPP;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.appendChild(onlineMark());
    waActions.appendChild(waBtn);
    wa.appendChild(waActions);
    featured.appendChild(wa);

    renderQrCard();
    renderInstallHint();
}

function renderQrCard() {
    const host = document.getElementById('qr-card');
    if (!host) return;
    host.textContent = '';

    const card = el('section', 'card qr-card');
    card.appendChild(qrBox('qr-box'));

    const body = el('div', 'qr-body');
    body.appendChild(el('p', 'qr-title', 'كود التطبيق للفصل'));
    body.appendChild(el('p', 'qr-text', 'امسحه بالموبايل عشان يفتح التطبيق، أو اطبع الكارت للطلبة.'));

    const actions = el('div', 'link-actions');
    const print = el('button', 'mini mini-open', 'اطبع كارت الفصل');
    print.type = 'button';
    print.addEventListener('click', printQrCard);
    actions.appendChild(print);
    body.appendChild(actions);

    card.appendChild(body);
    host.appendChild(card);
}

function printQrCard() {
    const area = document.getElementById('print-area');
    area.textContent = '';
    const sheet = el('div', 'qr-sheet');
    sheet.appendChild(el('p', 'qr-sheet-kicker', 'مستر حامد · برمجة وذكاء اصطناعي'));
    sheet.appendChild(el('p', 'qr-sheet-title', 'تطبيق مستر حامد'));
    sheet.appendChild(el('p', 'qr-sheet-sub', 'الدروس · الامتحانات · الفيديوهات · كل اللينكات في مكان واحد'));
    sheet.appendChild(qrBox('qr-sheet-code'));
    sheet.appendChild(el('p', 'qr-sheet-url', APP_URL));

    const steps = el('ol', 'qr-sheet-steps');
    steps.appendChild(el('li', '', 'أندرويد: افتح اللينك في كروم ← قائمة ⋮ ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».'));
    steps.appendChild(el('li', '', 'آيفون: افتح اللينك في سفاري ← زرار المشاركة ← «إضافة إلى الشاشة الرئيسية».'));
    sheet.appendChild(steps);
    sheet.appendChild(el('p', 'qr-sheet-foot', 'لو فتحت اللينك من واتساب أو فيسبوك، افتحه في المتصفح نفسه عشان زرار التثبيت يظهر.'));

    area.appendChild(sheet);
    document.body.classList.add('printing');
    window.print();
    window.setTimeout(() => document.body.classList.remove('printing'), 800);
}

function renderInstallHint() {
    const host = document.getElementById('install-hint');
    host.textContent = '';
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (standalone || store('install-hint.v1') === 'off') return;

    const ios = /iPad|iPhone|iPod/.test(window.navigator.userAgent);
    const banner = el('section', 'install install-banner');

    const icon = el('span', 'install-icon');
    icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v10.5"/><path d="m7.5 9.5 4.5 4.5 4.5-4.5"/><path d="M5 16.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2.5"/></svg>';
    banner.appendChild(icon);

    const body = el('div', 'install-body');
    body.appendChild(el('p', 'install-title', 'ثبّت التطبيق على موبايلك'));
    body.appendChild(el('p', 'install-text', ios
        ? 'من سفاري: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية».'
        : 'من كروم: قائمة ⋮ ← «إضافة إلى الشاشة الرئيسية».'));
    banner.appendChild(body);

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
    const later = el('button', 'install-dismiss', '✕');
    later.type = 'button';
    later.setAttribute('aria-label', 'إخفاء التنبيه');
    later.addEventListener('click', () => {
        store('install-hint.v1', 'off');
        renderInstallHint();
    });
    actions.appendChild(later);
    banner.appendChild(actions);
    host.appendChild(banner);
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
    renderLessonList(host, lessonIdsFor(state.track));
    const note = TRACK_NOTES.lessons[state.track];
    if (note) host.appendChild(el('p', 'callout', note));
    else if (!host.querySelector('.card') && !host.querySelector('.feature')) {
        host.appendChild(el('p', 'callout', 'الوحدات فوق في «تقدمك» — دوس على الوحدة تفتح صفحتها.'));
    }
    const generic = document.getElementById('lessons-callout');
    if (generic) generic.hidden = state.track === 'g6';
}

// الوحدات اللي ظاهرة فوق في «تقدمك» مش بنعرض لها كارت تاني تحت، عشان ميبقاش في تكرار.
function lessonIdsFor(track) {
    const ids = LESSON_IDS[track] || [];
    if (track === 'all') return ids;
    const shown = new Set(unitsFor(track).map((unit) => unit.link));
    return ids.filter((id) => !shown.has(id));
}

function renderLessonList(host, ids) {
    let lastTrack = null;
    ids.forEach((id) => {
        const link = byId.get(id);
        if (!link) return;
        if (state.track === 'all' && link.track !== lastTrack) {
            host.appendChild(el('p', 'group-label', groupLabel(link.track)));
            lastTrack = link.track;
        }
        host.appendChild(OVERVIEW_IDS.includes(link.id) ? linkCard(link, LESSON_OVERVIEW_COPY) : linkCard(link));
    });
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

const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.4 18 12l-9 5.6Z"/></svg>';

function playFrame(container, src, title) {
    const iframe = document.createElement('iframe');
    iframe.className = 'vid-iframe';
    iframe.src = src;
    iframe.title = title;
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    container.textContent = '';
    container.appendChild(iframe);
}

function thumbButton(videoId, title, length) {
    const button = el('button', 'vid-thumb');
    button.type = 'button';
    button.setAttribute('aria-label', `شغّل: ${title}`);
    const img = el('img', 'vid-img');
    img.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    button.appendChild(img);
    const play = el('span', 'vid-play');
    play.innerHTML = PLAY_ICON;
    button.appendChild(play);
    if (length) button.appendChild(el('span', 'vid-dur', length));
    return button;
}

function videoCard(video) {
    const card = el('article', 'card vid');
    const frame = el('div', 'vid-frame');
    const button = thumbButton(video.id, video.title, video.length);
    button.addEventListener('click', () => {
        playFrame(frame, `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`, video.title);
    });
    frame.appendChild(button);
    card.appendChild(frame);
    card.appendChild(el('p', 'vid-title', video.title));
    card.appendChild(el('p', 'vid-meta', `${video.length} · ${video.date}`));
    return card;
}

function playlistCard(playlist) {
    const card = el('article', 'card vid vid-playlist');
    const frame = el('div', 'vid-frame');
    const button = thumbButton(playlist.thumb, playlist.title, '');
    button.addEventListener('click', () => {
        playFrame(frame, `https://www.youtube-nocookie.com/embed/videoseries?list=${playlist.id}&autoplay=1&rel=0&playsinline=1`, playlist.title);
    });
    frame.appendChild(button);
    frame.appendChild(el('span', 'vid-badge', 'قائمة تشغيل'));
    card.appendChild(frame);
    card.appendChild(el('p', 'vid-title', playlist.title));
    card.appendChild(el('p', 'vid-meta', `شغّل الوحدة كاملة ورا بعضها · ${arNum(playlist.count)} فيديو`));
    return card;
}

function videoUnits() {
    const units = [];
    VIDEOS.forEach((video) => {
        let unit = units.find((item) => item.name === video.unit);
        if (!unit) {
            unit = { name: video.unit, lessons: [] };
            units.push(unit);
        }
        let lesson = unit.lessons.find((item) => item.name === video.lesson);
        if (!lesson) {
            lesson = { name: video.lesson, videos: [] };
            unit.lessons.push(lesson);
        }
        lesson.videos.push(video);
    });
    return units;
}

function renderVideos() {
    const status = document.getElementById('videos-status');
    if (status) {
        status.textContent = '';
        const card = el('section', 'card videos-status');
        const head = el('div', 'progress-head');
        head.appendChild(el('p', 'progress-title', 'على القناة'));
        head.appendChild(el('span', 'unit-count', `${arNum(VIDEOS.length)} فيديو`));
        card.appendChild(head);
        card.appendChild(el('p', 'progress-hint', 'الفيديوهات بتتفتح هنا على طول، من غير ما تسيب التطبيق. وكل حلقة جديدة بتنزل بتظهر في مكانها تحت.'));
        status.appendChild(card);
    }

    const host = document.getElementById('videos-list');
    host.textContent = '';

    videoUnits().forEach((unit) => {
        host.appendChild(el('p', 'group-title', unit.name));
        PLAYLISTS.filter((playlist) => playlist.unit === unit.name).forEach((playlist) => {
            host.appendChild(playlistCard(playlist));
        });
        unit.lessons.forEach((lesson) => {
            host.appendChild(el('p', 'group-label', lesson.name));
            lesson.videos.forEach((video) => {
                host.appendChild(videoCard(video));
            });
        });
    });

    const callout = document.getElementById('videos-callout');
    if (callout) {
        callout.textContent = '';
        callout.appendChild(document.createTextNode('لو فيديو مش راضي يشتغل جوه التطبيق، افتحه من القناة على يوتيوب: '));
        const link = el('a', 'inline-link', 'قناة مستر حامد');
        link.href = CHANNEL_URL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        callout.appendChild(link);
    }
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
    tools.appendChild(onlineLegend('الأيقونة دي معناها إن اللينك بيفتح على النت — التطبيق نفسه بيفتح من غير نت.'));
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
        open.appendChild(onlineMark());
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
        openPin(readPinRecord() ? 'enter' : 'setup');
    });
}

function openSheet() {
    if (!profile) return;
    const sheet = document.getElementById('profile-sheet');
    sheet.hidden = false;
    const pinBtn = document.getElementById('sheet-pin');
    const lockBtn = document.getElementById('sheet-lock');
    const isTeacher = Boolean(profile.teacher);
    if (pinBtn) pinBtn.hidden = !isTeacher;
    if (lockBtn) lockBtn.hidden = !isTeacher;
    setSheetNote('');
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

// ===== رمز المستر (PIN) =====
// الرمز بيتحفظ على الجهاز ده بس، مشفّر (SHA-256 + ملح عشوائي + تكرار)، ومفيش نسخة نصية منه في أي ملف.
const PIN_KEY = 'teacher-pin.v1';
const JS_ROUNDS = 4000;
const PBKDF2_ITER = 150000;
const PIN_MAX_TRIES = 5;
const PIN_LOCK_MS = 30000;

const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

function rotr(value, bits) {
    return (value >>> bits) | (value << (32 - bits));
}

function sha256(bytes) {
    const len = bytes.length;
    const total = ((len + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;
    const bitsHi = Math.floor(len / 0x20000000);
    const bitsLo = (len << 3) >>> 0;
    buf[total - 8] = (bitsHi >>> 24) & 255;
    buf[total - 7] = (bitsHi >>> 16) & 255;
    buf[total - 6] = (bitsHi >>> 8) & 255;
    buf[total - 5] = bitsHi & 255;
    buf[total - 4] = (bitsLo >>> 24) & 255;
    buf[total - 3] = (bitsLo >>> 16) & 255;
    buf[total - 2] = (bitsLo >>> 8) & 255;
    buf[total - 1] = bitsLo & 255;

    const w = new Uint32Array(64);
    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    for (let off = 0; off < total; off += 64) {
        for (let i = 0; i < 16; i += 1) {
            const j = off + (i * 4);
            w[i] = ((buf[j] << 24) | (buf[j + 1] << 16) | (buf[j + 2] << 8) | buf[j + 3]) >>> 0;
        }
        for (let i = 16; i < 64; i += 1) {
            const x = w[i - 15];
            const y = w[i - 2];
            const s0 = (rotr(x, 7) ^ rotr(x, 18) ^ (x >>> 3)) >>> 0;
            const s1 = (rotr(y, 17) ^ rotr(y, 19) ^ (y >>> 10)) >>> 0;
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let a = h0;
        let b = h1;
        let c = h2;
        let d = h3;
        let e = h4;
        let f = h5;
        let g = h6;
        let h = h7;
        for (let i = 0; i < 64; i += 1) {
            const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
            const ch = ((e & f) ^ (~e & g)) >>> 0;
            const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
            const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
            const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
            const t2 = (S0 + maj) >>> 0;
            h = g;
            g = f;
            f = e;
            e = (d + t1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (t1 + t2) >>> 0;
        }
        h0 = (h0 + a) >>> 0;
        h1 = (h1 + b) >>> 0;
        h2 = (h2 + c) >>> 0;
        h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0;
        h5 = (h5 + f) >>> 0;
        h6 = (h6 + g) >>> 0;
        h7 = (h7 + h) >>> 0;
    }

    const out = new Uint8Array(32);
    [h0, h1, h2, h3, h4, h5, h6, h7].forEach((word, index) => {
        out[index * 4] = (word >>> 24) & 255;
        out[index * 4 + 1] = (word >>> 16) & 255;
        out[index * 4 + 2] = (word >>> 8) & 255;
        out[index * 4 + 3] = word & 255;
    });
    return out;
}

function hexFromBytes(bytes) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 1) out += bytes[i].toString(16).padStart(2, '0');
    return out;
}

function bytesFromHex(value) {
    const clean = String(value || '').replace(/[^0-9a-f]/gi, '');
    const out = new Uint8Array(Math.floor(clean.length / 2));
    for (let i = 0; i < out.length; i += 1) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    return out;
}

function utf8Bytes(text) {
    if (window.TextEncoder) return new TextEncoder().encode(text);
    const out = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i += 1) out[i] = text.charCodeAt(i) & 255;
    return out;
}

function randomSalt() {
    const salt = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(salt);
    else for (let i = 0; i < salt.length; i += 1) salt[i] = Math.floor(Math.random() * 256);
    return salt;
}

function pinDigestJs(pin, salt, rounds) {
    const secret = utf8Bytes(pin);
    const seed = new Uint8Array(salt.length + secret.length);
    seed.set(salt);
    seed.set(secret, salt.length);
    let digest = sha256(seed);
    const loops = rounds || JS_ROUNDS;
    for (let round = 1; round < loops; round += 1) {
        const next = new Uint8Array(digest.length + seed.length);
        next.set(digest);
        next.set(seed, digest.length);
        digest = sha256(next);
    }
    return hexFromBytes(digest);
}

function canUseSubtle() {
    return Boolean(window.crypto && window.crypto.subtle && window.crypto.subtle.importKey && window.crypto.subtle.deriveBits);
}

// PBKDF2 من المتصفح لما يكون متاح (أسرع بكتير)، وإلا SHA-256 متكرر بالجافاسكريبت.
async function makeHash(pin, salt, alg, iter) {
    if (alg === 'pbkdf2' && canUseSubtle()) {
        try {
            const key = await window.crypto.subtle.importKey('raw', utf8Bytes(pin), 'PBKDF2', false, ['deriveBits']);
            const bits = await window.crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, key, 256);
            return { alg: 'pbkdf2', iter, hash: hexFromBytes(new Uint8Array(bits)) };
        } catch (error) { /* نكمل بالطريقة اليدوية */ }
    }
    const rounds = alg === 'js' ? iter : JS_ROUNDS;
    return { alg: 'js', iter: rounds, hash: pinDigestJs(pin, salt, rounds) };
}

function readPinRecord() {
    try {
        const raw = window.localStorage.getItem(PIN_KEY);
        if (!raw) return null;
        const record = JSON.parse(raw);
        return record && record.hash && record.salt ? record : null;
    } catch (error) {
        return null;
    }
}

async function savePinRecord(pin) {
    const salt = randomSalt();
    const useSubtle = canUseSubtle();
    const made = await makeHash(pin, salt, useSubtle ? 'pbkdf2' : 'js', useSubtle ? PBKDF2_ITER : JS_ROUNDS);
    const record = {
        v: 1,
        alg: made.alg,
        iter: made.iter,
        salt: hexFromBytes(salt),
        hash: made.hash,
        set: new Date().toISOString()
    };
    try {
        window.localStorage.setItem(PIN_KEY, JSON.stringify(record));
    } catch (error) { /* التخزين مقفول */ }
    return record;
}

async function verifyPin(pin) {
    const record = readPinRecord();
    if (!record) return false;
    const made = await makeHash(pin, bytesFromHex(record.salt), record.alg, record.iter);
    const expected = String(record.hash);
    if (made.alg !== record.alg || made.hash.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < made.hash.length; i += 1) diff |= made.hash.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
}

let pinMode = 'enter';
let pinFails = 0;
let pinLockedUntil = 0;
let pinTimer = null;
let pinAfter = null;

function pinField(id, label) {
    const wrap = el('label', 'field');
    wrap.appendChild(el('span', 'field-label', label));
    const input = el('input', 'pin-field');
    input.id = id;
    input.type = 'password';
    input.inputMode = 'numeric';
    input.autocomplete = 'off';
    input.maxLength = 4;
    input.placeholder = '••••';
    input.setAttribute('pattern', '[0-9]*');
    input.setAttribute('aria-label', label);
    input.addEventListener('input', () => {
        input.value = input.value.replace(/[^0-9]/g, '').slice(0, 4);
    });
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            submitPin();
        }
    });
    wrap.appendChild(input);
    return wrap;
}

function buildPinFields() {
    const fields = document.getElementById('pin-fields');
    fields.textContent = '';
    const title = document.getElementById('pin-title');
    const text = document.getElementById('pin-text');
    const submit = document.getElementById('pin-submit');
    const cancel = document.getElementById('pin-cancel');

    if (pinMode === 'setup') {
        title.textContent = 'رمز المستر';
        text.textContent = 'اختار رمز من ٤ أرقام يحمي وضع المستر. الرمز بيتحفظ على الجهاز ده بس.';
        fields.appendChild(pinField('pin-new', 'الرمز الجديد (٤ أرقام)'));
        fields.appendChild(pinField('pin-confirm', 'أكّد الرمز'));
        submit.textContent = 'احفظ الرمز وافتح وضع المستر';
        cancel.textContent = 'رجوع';
    } else if (pinMode === 'change') {
        title.textContent = 'تغيير رمز المستر';
        text.textContent = 'اكتب الرمز الحالي، وبعده الرمز الجديد.';
        fields.appendChild(pinField('pin-current', 'الرمز الحالي'));
        fields.appendChild(pinField('pin-new', 'الرمز الجديد (٤ أرقام)'));
        fields.appendChild(pinField('pin-confirm', 'أكّد الرمز الجديد'));
        submit.textContent = 'غيّر الرمز';
        cancel.textContent = 'إلغاء';
    } else {
        title.textContent = 'رمز المستر';
        text.textContent = 'اكتب الرمز اللي ظبطته عشان تفتح وضع المستر.';
        fields.appendChild(pinField('pin-current', 'الرمز (٤ أرقام)'));
        submit.textContent = 'افتح وضع المستر';
        cancel.textContent = 'رجوع';
    }
}

function openPin(mode, after) {
    pinMode = mode;
    pinAfter = after || null;
    pinFails = 0;
    pinLockedUntil = 0;
    document.getElementById('pin-error').textContent = '';
    document.getElementById('pin-submit').disabled = false;
    document.getElementById('pin').hidden = false;
    buildPinFields();
    const first = document.querySelector('#pin-fields .pin-field');
    if (first) window.setTimeout(() => first.focus(), 80);
}

function closePin() {
    document.getElementById('pin').hidden = true;
    document.getElementById('pin-fields').textContent = '';
    document.getElementById('pin-error').textContent = '';
    if (pinTimer) {
        window.clearInterval(pinTimer);
        pinTimer = null;
    }
}

function failPin(error) {
    pinFails += 1;
    document.querySelectorAll('#pin-fields .pin-field').forEach((input) => { input.value = ''; });
    const first = document.querySelector('#pin-fields .pin-field');
    if (first) first.focus();
    if (pinFails >= PIN_MAX_TRIES) {
        pinLockedUntil = Date.now() + PIN_LOCK_MS;
        startPinLock(error);
        return;
    }
    error.textContent = `الرمز غلط. جرّب تاني — فاضل ${arNum(PIN_MAX_TRIES - pinFails)} محاولات.`;
}

function startPinLock(error) {
    const submit = document.getElementById('pin-submit');
    submit.disabled = true;
    const tick = () => {
        const left = Math.ceil((pinLockedUntil - Date.now()) / 1000);
        if (left <= 0) {
            window.clearInterval(pinTimer);
            pinTimer = null;
            submit.disabled = false;
            pinFails = 0;
            error.textContent = 'جرّب تاني دلوقتي.';
            return;
        }
        error.textContent = `محاولات كتير. استنى ${arNum(left)} ثانية وجرّب تاني.`;
    };
    if (pinTimer) window.clearInterval(pinTimer);
    tick();
    pinTimer = window.setInterval(tick, 1000);
}

async function submitPin() {
    const error = document.getElementById('pin-error');
    const submit = document.getElementById('pin-submit');
    if (pinLockedUntil > Date.now() || submit.dataset.busy === '1') return;
    const value = (id) => {
        const node = document.getElementById(id);
        return node ? node.value.trim() : '';
    };
    const isPin = (candidate) => /^[0-9]{4}$/.test(candidate);

    submit.dataset.busy = '1';
    submit.disabled = true;
    try {
        if (pinMode === 'enter') {
            const pin = value('pin-current');
            if (!isPin(pin)) {
                error.textContent = 'الرمز ٤ أرقام.';
                return;
            }
            if (await verifyPin(pin)) {
                closePin();
                enterTeacher();
            } else {
                failPin(error);
            }
            return;
        }

        if (pinMode === 'setup') {
            const pin = value('pin-new');
            const confirm = value('pin-confirm');
            if (!isPin(pin)) {
                error.textContent = 'الرمز لازم ٤ أرقام.';
                return;
            }
            if (pin !== confirm) {
                error.textContent = 'الرقمين مش زي بعض. اكتبه تاني.';
                return;
            }
            await savePinRecord(pin);
            closePin();
            if (pinAfter) pinAfter();
            else enterTeacher();
            return;
        }

        const current = value('pin-current');
        const pin = value('pin-new');
        const confirm = value('pin-confirm');
        if (!isPin(current)) {
            error.textContent = 'اكتب الرمز الحالي (٤ أرقام).';
            return;
        }
        if (!isPin(pin)) {
            error.textContent = 'الرمز الجديد لازم ٤ أرقام.';
            return;
        }
        if (pin !== confirm) {
            error.textContent = 'الرقمين الجداد مش زي بعض.';
            return;
        }
        if (!(await verifyPin(current))) {
            failPin(error);
            return;
        }
        await savePinRecord(pin);
        closePin();
        if (pinAfter) pinAfter();
    } finally {
        submit.dataset.busy = '';
        if (pinLockedUntil <= Date.now()) submit.disabled = false;
    }
}

function enterTeacher() {
    saveProfile({ name: 'مستر حامد', track: 'all', teacher: true });
    startApp();
}

function setSheetNote(text) {
    const note = document.getElementById('sheet-note');
    if (!note) return;
    note.textContent = text;
    if (text) window.setTimeout(() => { if (note.textContent === text) note.textContent = ''; }, 5000);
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

const ROUTES = ['home', 'lessons', 'exams', 'exam', 'videos', 'links'];
const TITLES = {
    home: 'مستر حامد — برمجة وذكاء اصطناعي',
    lessons: 'الدروس · مستر حامد',
    exams: 'الامتحانات · مستر حامد',
    exam: 'امتحان الدرس ١-١ · مستر حامد',
    videos: 'الفيديوهات · مستر حامد',
    links: 'كل اللينكات · مستر حامد'
};

function currentRoute() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').trim();
    if (raw === 'exam' || raw.indexOf('exam/') === 0) return 'exam';
    return ROUTES.includes(raw) ? raw : 'home';
}

function showRoute(scroll) {
    const route = currentRoute();
    ROUTES.forEach((name) => {
        const panel = document.getElementById(`panel-${name}`);
        if (panel) panel.hidden = name !== route;
    });
    const navRoute = route === 'exam' ? 'exams' : route;
    document.querySelectorAll('.bnav').forEach((tab) => {
        if (tab.dataset.tab === navRoute) tab.setAttribute('aria-current', 'page');
        else tab.removeAttribute('aria-current');
    });
    document.title = TITLES[route];
    if (route === 'exam') {
        const body = document.getElementById('exam-body');
        if (window.HAMED_EXAM_11) {
            window.HAMED_EXAM_11.mount(body);
        } else if (body && !body.dataset.fallback) {
            body.dataset.fallback = '1';
            body.textContent = '';
            body.appendChild(el('p', 'callout', 'الامتحان مش محمّل على الجهاز ده. اتأكد إن ملف exam-1-1.js مرفوع في نفس فولدر app، أو افتح نسخة الويب من تبويب الامتحانات.'));
        }
    } else if (window.HAMED_EXAM_11) {
        window.HAMED_EXAM_11.stop();
    }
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

    document.getElementById('pin-submit').addEventListener('click', submitPin);
    document.getElementById('pin-cancel').addEventListener('click', closePin);

    document.getElementById('sheet-pin').addEventListener('click', () => {
        if (!profile || !profile.teacher) return;
        const hasPin = Boolean(readPinRecord());
        openPin(hasPin ? 'change' : 'setup', () => setSheetNote(hasPin ? 'تم تغيير رمز المستر.' : 'تم حفظ رمز المستر.'));
    });

    document.getElementById('sheet-lock').addEventListener('click', () => {
        try {
            window.localStorage.removeItem(PROFILE_KEY);
        } catch (error) { /* ignore */ }
        window.location.reload();
    });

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
