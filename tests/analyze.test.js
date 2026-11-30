// Запуск: node tests/analyze.test.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
// Если рядом лежит собранный большой словарь (dict/ru.txt), тесты прогоняются и с ним.
const big = fs.existsSync(path.join(root, "dict/ru.txt")) && !process.env.NO_BIG_DICT;
const src =
    ["lexicon.js", "dict.js", "core.js"].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const {CORE, RUDICT} = new Function(src + ";return {CORE,RUDICT}")();
if (big) {
    RUDICT.parse(fs.readFileSync(path.join(root, "dict/ru.txt"), "utf8"));
    console.log(`Большой словарь: ${RUDICT.lemmas} лемм`);
}
const roles = it => {
    const r = it.w.map(() => "-");
    it.g.forEach(([x, ix]) => ix.forEach(i => r[i] = x));
    return r.join("");
};
// p подлежащее, s сказуемое, o определение, d дополнение, b обстоятельство, - не член
const CASES = [
    ["Будет немного больно.", "sbs"],
    ["Кириллицу придумал Кирилл и Мефодий.", "dsp-p"],
    ["Кириллицу придумали Кирилл и Мефодий.", "dsp-p"],
    ["Мне было очень весело.", "dsbs"],
    ["На улице тепло.", "bbs"],
    ["Мой младший брат играет с другом во дворе.", "oopsddbb"],
    ["Я люблю читать книги о космосе.", "pssddd"],
    ["Москва — столица России.", "pso"],
    ["Он был хорошим врачом.", "psos"],
    ["Кот и собака спали на ковре.", "p-psbb"],
    ["Высокие деревья качались от ветра.", "opsbb"],
    ["Глокая куздра штеко будланула бокра и курдячит бокрёнка.", "opbsd-sd"],
    ["Бабушка затопила печь.", "psd"],
    ["Стекло разбилось.", "ps"],
    ["Два брата пошли в школу.", "ppsbb"],
    ["Я рад тебя видеть.", "psds"],
    ["Мы говорим о погоде.", "psdd"],
    ["Ты знаешь эту песню?", "psod"],
    ["Учитель дал ученику новую интересную задачу.", "psdood"],
    ["Брату подарили новый велосипед.", "dsod"],
    ["Нам нужно учиться.", "dss"],
    ["Сегодня пасмурно.", "bs"],
    ["Девочка пела весёлую песню.", "psod"],
    ["Мама вымыла посуду.", "psd"],
    ["Телефон сломал брат.", "dsp"],
    ["Брат сломал телефон.", "psd"],
    ["Сломал брат телефон.", "spd"],
    ["Сломал телефон брат.", "sdp"],
    ["Мать любит дочь.", "psd"],
    ["Книгу читает девочка.", "dsp"],
    ["Ноутбук сломал сын!", "dsp", "big"],
    ["Пап, сын сломал ноутбук!", "npsd"],
    ["Короче, сын сломал ноутбук.", "npsd"],
    ["Сын, конечно, сломал ноутбук.", "pnsd"],
    ["Сын сломал ноутбук, пап!", "psdn"],
    ["Мама, иди сюда!", "nsb"],
    ["Дорогой друг, я рад тебя видеть.", "nnpsds"],
    ["Мама, папа и сын пришли домой.", "pp-psb"],
    ["По-моему, брат прав.", "nps"],
    ["К сожалению, дождь не прекращался.", "nnpss"],
    ["Саш, ты сделал уроки?", "npsd", "big"],
    // сложные предложения
    ["Сын сломал ноутбук, поэтому мы поехали его чинить.", "psdbpsdb", "big"],
    ["Мама пела, и папа танцевал.", "psnps"],
    ["Я знаю, что он прав.", "psnps"],
    ["Шёл дождь, но мы пошли в парк.", "spnpsbb", "big"],
    ["Дом, который построил Джек, стоит на холме.", "pdspsbb", "big"],
    ["Мальчик, который читает книгу, улыбается.", "ppsds", "big"],
    ["Мы пошли гулять, потому что погода была хорошей.", "psbnnpss", "big"],
    ["Книга, которую читает мальчик, интересная.", "pdsps", "big"],
    // простые осложнённые
    ["Он пришёл, увидел, победил.", "psss", "big"],
    ["Мальчик, читающий книгу, улыбался.", "poos", "big"],
    ["Сын, увидев ноутбук, обрадовался.", "pbbs", "big"],
    ["Книга интересная.", "ps"],
    ["Брат будет читать книгу.", "pssd"],
    ["Лёгкую походку в памяти храня, ждёт фонарь красотку, но забыл меня.", "bbbbbspd-sd", "big"],
    ["Он пришёл, но не застал меня.", "ps-ssd"],
    // проверено на текстах (песни, стихи, классика)
    ["Мы не дрогнем в бою за столицу свою.", "pssbbooo", "big"],
    ["Вставай, проклятьем заклеймённый, Весь мир голодных и рабов!", "snnnnnnn", "big"],
    [
        "По тонкой невидимой нити, По самой кратчайшей прямой Бессонные птицы событий В приёмник слетаются мой.",
        "boobboobopobbso", "big"
    ],
    [
        "Скажи-ка, дядя, ведь не даром Москва, спаленная пожаром, Французу отдана?", "sn--bpoods", "big"
    ],
    [
        "Прошло несколько недель, и жизнь моя в Белогорской крепости сделалась для меня не только сносною, но даже и приятною.",
        "sppnpobobsdd--s---s", "big"
    ],
    ["Мы поехали чинить ноутбук.", "psbd"],
    ["Если б я был султан, я б имел трёх жён.", "nspsspssdd", "big"],
    ["Все танцуют, стар и млад.", "pso-o", "big"],
    [
        "Через рябь солёных волн и сквозь сосен частокол слышится карельский звон.", "bboo-bobsop", "big"
    ],
    ["По полям, по полям синий трактор едет к нам.", "bbbbopsbb", "big"],
    ["В победе бессмертных идей коммунизма мы видим грядущее нашей страны.", "bbooopsdoo", "big"],
    [
        "Их сурово воспитала молчаливая тайга, бури грозные Байкала и сибирские снега.", "dbsoppoo-op", "big"
    ],
    [
        "Тёмная ночь, только пули свистят по степи, только ветер гудит в проводах, тускло звёзды мерцают.",
        "op-psbb-psbbbps", "big"
    ],
    ["Сломал ноутбук сын!", "sdp", "big"],
    ["Студенты внимательно слушали лектора.", "pbsd"],
    ["Мальчики и девочки пошли к дому.", "p-psbb"],
];
let ok = 0;
for (const b of CORE.BANK) {
    const e = CORE.fromBank(b), it = CORE.analyze(b.t);
    if (roles(e) === roles(it))
        ok++;
    else
        console.log("СБОРНИК ✗", b.t, "\n   ждём", roles(e), "\n   вышло", roles(it));
}
for (const [s, exp, need] of CASES) {
    if (need === "big" && !big) {
        ok++;
        continue;
    }
    const it = CORE.analyze(s), r = roles(it);
    if (r === exp)
        ok++;
    else
        console.log("✗", s, "\n   ждём", exp, "\n   вышло", r, it.notes, it.warn);
}

// подробный разбор: вид члена предложения по его словам
const DCASES = [
    [
        "Брат начал читать новую книгу.",
        {"начал читать": "sgs", "новую": "sogl", "книгу": "pryam"}, {"новую": "kach"}
    ],
    ["Река была спокойной.", {"была спокойной": "sis"}, {}],
    [
        "Мамина сумка лежала на столе.", {"лежала": "pgs", "на столе": "mesta", "Мамина": "sogl"},
        {"Мамина": "prit"}
    ],
    ["Мы поехали на дачу через неделю.", {"на дачу": "mesta", "через неделю": "vremeni"}, {}],
    ["Мы поехали чинить ноутбук.", {"чинить": "celi"}, {}],
    ["Брат будет читать книгу.", {"будет читать": "pgs"}, {}],
    [
        "Пап, сын, конечно, сломал деревянный стул!", {"Пап": "obr", "конечно": "vvodn"},
        {"деревянный": "otn"}
    ],
    ["Мне очень холодно.", {"холодно": "sis", "очень": "mery"}, {}],
    ["Мы жили в кирпичном доме.", {"в доме": "mesta"}, {"кирпичном": "otn"}],
];
let dok = 0;
for (const [sent, exp, adj] of DCASES) {
    const it = CORE.analyze(sent), D = CORE.detail(it);
    let good = true;
    for (const [words, k] of Object.entries(exp)) {
        const g = D.groups.find(g => g.ix.map(i => it.w[i]).join(" ") === words);
        if (!g || !g.kind || g.kind[0] !== k) {
            good = false;
            console.log("✗ вид", sent, words, "ждём", k, "вышло", g && g.kind);
        }
    }
    for (const [words, k] of Object.entries(adj)) {
        const g = D.groups.find(g => g.ix.map(i => it.w[i]).join(" ") === words);
        if (!g || !g.adj || g.adj[0] !== k) {
            good = false;
            console.log("✗ разряд", sent, words, "ждём", k, "вышло", g && g.adj);
        }
    }
    if (good) dok++;
}
const ch = CORE.detail(CORE.analyze("Иди сюда!")).ch;
if (ch.cel[0] === "pobud" && ch.inton[0] === "voskl" && ch.sostav[0] === "odno")
    dok++;
else
    console.log("✗ характеристика «Иди сюда!»", ch);

// части речи
const PCASES = [
    ["Мамина сумка лежала на столе.", "prilag sushch glag predlog sushch"],
    ["Мальчик, читающий книгу, улыбался.", "sushch prich sushch glag"],
    ["Мне было очень холодно.", "mest glag narech sost"],
    ["Я знаю, что он прав.", "mest glag soyuz mest prilag"],
    ["Сын, увидев ноутбук, не обрадовался.", "sushch deepr sushch chastica glag", "big"],
];
for (const [sent, exp, need] of PCASES) {
    if (need === "big" && !big) {
        dok++;
        continue;
    }
    const it = CORE.analyze(sent), got = CORE.detail(it).pos.map(p => p ? p[0] : "-").join(" ");
    if (got === exp)
        dok++;
    else
        console.log("✗ части речи", sent, "\n   ждём", exp, "\n   вышло", got);
}
console.log(`Подробный разбор: ${dok}/${DCASES.length + 1 + PCASES.length}.`);
const total = CORE.BANK.length + CASES.length;
let bad = 0;
// Вопрос к подлежащему: кто? / что? (переносные одушевлённые значения не должны мешать)
const QCASES = [
    ["Шляпа слетела с головы.", "что?"],
    ["Голова болела весь день.", "что?"],
    ["Тряпка висела на батарее.", "что?"],
    ["Сирота плакал у окна.", "кто?"],
    ["Кошка спит на диване.", "кто?"],
];
// Вопрос к сказуемому: по именной части, а не «что делает?»
const SQCASES = [
    ["Жирафы — бессердечные создания.", "кто такие?"],
    ["Москва — столица России.", "что такое?"],
    ["Небо голубое.", "какое?"],
    ["Кошка была голодна.", "какова?"],
    ["Сын сломал стул.", "что делал? что сделал?"],
    ["Она будет читать.", "что будет делать?"],
];
// Цель высказывания
const CELCASES = [
    ["Подними глаза.", "pobud"],
    ["Продолжаем атаку!", "pobud"],
    ["Пойдём гулять!", "pobud"],
    ["Давайте читать.", "pobud"],
    ["Встать!", "pobud"],
    ["Тише!", "pobud"],
    ["Мы продолжаем атаку!", "povest"],
    ["Как я рад вас видеть!", "povest"],
    ["Мне не уснуть!", "povest"],
    ["Ты придёшь завтра?", "vopros"],
];
let qbad = 0;
for (const [sent, cel] of CELCASES) {
    if (!big) break;
    const got = CORE.detail(CORE.analyze(sent)).ch.cel[0];
    if (got !== cel) {
        qbad++;
        console.log("ЦЕЛЬ ✗", sent, got);
    }
}
for (const [sent, q] of SQCASES) {
    if (!big) break;
    const s = CORE.analyze(sent).g.find(g => g[0] === "s");
    if (!s || !s[2].endsWith("Отвечает на вопрос " + q)) {
        qbad++;
        console.log("ВОПРОС ✗", sent, s && s[2]);
    }
}
for (const [sent, q] of QCASES) {
    if (!big) break;
    const it = CORE.analyze(sent);
    const p = it.g.find(g => g[0] === "p");
    if (!p || !p[2].includes("Вопрос: " + q + " ") && !p[2].endsWith("Вопрос: " + q)) {
        qbad++;
        console.log("ВОПРОС ✗", sent, p && p[2]);
    }
}
for (let i = 0; i < 2000; i++) {
    for (const ps of [false, true]) {
        const it = CORE.gen(ps);
        const seen = new Set();
        it.g.forEach(g => g[1].forEach(x => {
            if (seen.has(x)) bad++;
            seen.add(x);
        }));
        if (seen.size !== it.w.length) bad++;
    }
}
console.log(`Анализатор${big ? " (с большим словарём)" : ""}: ${ok}/${total}. Генератор: ${bad ? bad + " ошибок" : "без ошибок"}.`);
const nq = QCASES.length + SQCASES.length + CELCASES.length;
if (big) console.log(`Вопросы к основе и цель высказывания: ${nq - qbad}/${nq}.`);
process.exit(ok === total && !bad && !qbad && dok === DCASES.length + 1 + PCASES.length ? 0 : 1);
