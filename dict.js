/* Большой словарь (OpenCorpora), подгружается из dict/ru.txt.
   Хранится в сжатом виде: основа + номер парадигмы (список «окончание:тег»).
   Пока словарь не загружен или недоступен, анализатор работает на встроенном мини-словаре и правилах. */
var RUDICT = (() => {
    const D = {ready: false, lemmas: 0, forms: 0, error: null};
    let stems = null, pars = null, tagObj = null, maxSuf = 0;

    function tagToObj(t) {
        const [p, a, b, c, d] = t.split("|");
        switch (p) {
            case "N":
                return {p: "N", g: a, c: b, n: c, an: d === "a"};
            case "V":
                return {p: "V", t: a, agr: b || null};
            // разряд прилагательного: q — качественное, r — относительное, s — притяжательное; m, n — местоименное и порядковое (разряда нет)
            case "A":
                return {p: "A", prt: a === "p", kind: {q: "kach", r: "otn", s: "prit"}[a] || null};
            case "O":
                return {p: "O", c: a, n: b};
            default:
                return {p};
        }
    }

    D.parse = text => {
        const lines = text.split("\n");
        if (!/^#ruDict v1/.test(lines[0])) throw new Error("неверный формат словаря");
        let i = 1, mode = "";
        const tags = [];
        pars = [];
        stems = new Map();
        maxSuf = 0;
        for (; i < lines.length; i++) {
            const l = lines[i];
            if (!l) continue;
            if (l === "#T" || l === "#P" || l === "#L") {
                mode = l;
                continue;
            }
            if (mode === "#T")
                tags.push(l);
            else if (mode === "#P") {
                const m = new Map();
                for (const it of l.split(",")) {
                    const k = it.lastIndexOf(":"), suf = it.slice(0, k), id = +it.slice(k + 1);
                    if (!m.has(suf)) m.set(suf, []);
                    m.get(suf).push(id);
                    if (suf.length > maxSuf) maxSuf = suf.length;
                }
                pars.push(m);
            }
            else if (mode === "#L") {
                const k = l.indexOf("\t"), st = l.slice(0, k), pid = +l.slice(k + 1);
                const arr = stems.get(st);
                if (arr)
                    arr.push(pid);
                else
                    stems.set(st, [pid]);
            }
        }
        tagObj = tags.map(tagToObj);
        const head = lines[0].split(" ");
        D.lemmas = +head[2] || stems.size;
        D.forms = +head[3] || 0;
        D.ready = true;
        return D;
    };

    // Все разборы слова: массив объектов того же вида, что и во встроенном словаре.
    D.get = word => {
        if (!D.ready) return undefined;
        const out = [], seen = new Set();
        for (let i = Math.max(0, word.length - maxSuf); i <= word.length; i++) {
            const ids = stems.get(word.slice(0, i));
            if (!ids) continue;
            const suf = word.slice(i);
            for (const pid of ids) {
                const tl = pars[pid].get(suf);
                if (tl)
                    for (const t of tl)
                        if (!seen.has(t)) {
                            seen.add(t);
                            out.push(tagObj[t]);
                        }
            }
        }
        if (!out.length) return undefined;
        // повелительное наклонение оставляем, только если других разборов нет («мой», «три»)
        let main = out.filter(a => !(a.p === "V" && a.t === "imp"));
        if (!main.length) main = out;
        // Переносные значения: «шляпа», «тряпка», «голова» о человеке размечены в словаре как одушевлённые.
        // Если у существительного есть и неодушевлённый разбор, одушевлённые отбрасываем, иначе вопрос был бы «кто?».
        // Слова, которые бывают только одушевлёнными («сирота», «коллега»), не трогаем.
        if (main.some(a => a.p === "N" && !a.an)) main = main.filter(a => !(a.p === "N" && a.an));
        return main;
    };

    D.load = (url = "dict/ru.txt") => {
        if (typeof fetch !== "function") return Promise.resolve(D);
        return fetch(url)
            .then(r => {
                if (!r.ok) throw new Error("словарь не найден (" + r.status + ")");
                return r.text();
            })
            .then(D.parse)
            .catch(e => {
                D.error = e.message;
                return D;
            });
    };

    return D;
})();
