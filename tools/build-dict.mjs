// Сборка сжатого словаря из морфологического словаря OpenCorpora (формат dict.opcorpora.txt).
// Запуск: node tools/build-dict.mjs dict.opcorpora.txt dict/ru.txt
//
// Формат входа (блоки, разделённые пустой строкой):
//   1
//   ЁЖ<TAB>NOUN,anim,masc sing,nomn
//   ЁЖА<TAB>NOUN,anim,masc sing,gent
//
// Формат выхода (текст, строки):
//   #ruDict v1 <число лемм> <число форм>
//   #T                — далее таблица тегов, по одному в строке (номер = индекс)
//   #P                — далее парадигмы: «окончание:тег,окончание:тег,…» (номер = индекс)
//   #L                — далее леммы: «основа<TAB>номер_парадигмы»
//
// Слово = основа + окончание, поэтому 5 млн форм хранятся как ~400 тыс. основ и несколько тысяч парадигм.

import { createReadStream, writeFileSync, mkdirSync } from "node:fs";
import { createInterface } from "node:readline";
import { dirname } from "node:path";

const [inPath, outPath = "dict/ru.txt"] = process.argv.slice(2);
if (!inPath) {
    console.error("Использование: node tools/build-dict.mjs dict.opcorpora.txt [dict/ru.txt]");
    process.exit(1);
}

// Пропускаем формы, которые только мешают разбору: опечатки, устаревшие, аббревиатуры, инициалы.
// Варианты на -ою/-ею («сносною», «рукою») оставляем: они встречаются в классике.
const SKIP = new Set(["Erro", "Dist", "Arch", "Abbr", "Init", "Infr", "Slng"]);
const CASE = {
    nomn: "nom",
    gent: "gen",
    gen1: "gen",
    gen2: "gen",
    datv: "dat",
    accs: "acc",
    acc1: "acc",
    acc2: "acc",
    ablt: "ins",
    loct: "prep",
    loc1: "prep",
    loc2: "prep",
    voct: "voc",
};
const GEN = { masc: "m", femn: "f", neut: "n", "ms-f": "c" };

// Переводит теги OpenCorpora в короткий внутренний тег. null — форму пропускаем.
export function convert(gr) {
    for (const g of gr) if (SKIP.has(g)) return null;
    const has = g => gr.includes(g);
    const pos = gr[0];
    const c = gr.map(g => CASE[g]).find(Boolean) || "";
    const g = gr.map(x => GEN[x]).find(Boolean) || "";
    const n = has("plur") ? "pl" : has("sing") ? "sg" : "";
    switch (pos) {
        case "NOUN":
            return ["N", g, c, n, has("anim") ? "a" : ""].join("|");
        case "ADJF":
            return has("Apro")
                ? "A|m"
                : has("Anum")
                  ? "A|n"
                  : has("Poss")
                    ? "A|s"
                    : has("Qual")
                      ? "A|q"
                      : "A|r";
        case "PRTF":
            return "A|p";
        case "ADJS":
        case "PRTS":
            return "S";
        case "COMP":
        case "ADVB":
            return "D";
        case "PRED":
            return "R";
        case "GRND":
            return "G";
        case "INFN":
            return "V|inf";
        case "VERB": {
            if (has("impr")) return "V|imp";
            if (has("past")) return "V|past|" + (n === "pl" ? "pl" : g || "m");
            const p = has("1per") ? "1" : has("2per") ? "2" : "3";
            return "V|pres|" + (n === "pl" ? "pl" : "s" + p);
        }
        case "NUMR":
            return "M";
        case "NPRO":
            return ["O", c, n].join("|");
        case "PREP":
            return "P";
        case "CONJ":
            return "C";
        case "PRCL":
            return "Q";
        case "INTJ":
            return "I";
        default:
            return null;
    }
}

const norm = s => s.toLowerCase().replace(/ё/g, "е");
const tagIds = new Map(),
    tags = [];
const parIds = new Map(),
    pars = [];
const lemmas = [];
let forms = [],
    formCount = 0;

function tagId(t) {
    if (!tagIds.has(t)) {
        tagIds.set(t, tags.length);
        tags.push(t);
    }
    return tagIds.get(t);
}

function flush() {
    if (!forms.length) return;
    // общая основа всех форм
    let stem = forms[0][0];
    for (const [f] of forms) {
        let k = 0;
        while (k < stem.length && k < f.length && stem[k] === f[k]) k++;
        stem = stem.slice(0, k);
    }
    const items = [...new Set(forms.map(([f, t]) => f.slice(stem.length) + ":" + tagId(t)))].sort();
    const key = items.join(",");
    if (!parIds.has(key)) {
        parIds.set(key, pars.length);
        pars.push(key);
    }
    lemmas.push(stem + "\t" + parIds.get(key));
    formCount += forms.length;
    forms = [];
}

const rl = createInterface({ input: createReadStream(inPath, "utf8"), crlfDelay: Infinity });
for await (const raw of rl) {
    const line = raw.trim();
    if (!line) {
        flush();
        continue;
    }
    const tab = line.indexOf("\t");
    if (tab < 0) {
        flush();
        continue;
    } // номер леммы
    const word = norm(line.slice(0, tab));
    const gr = line
        .slice(tab + 1)
        .split(/[\s,]+/)
        .filter(Boolean);
    const t = convert(gr);
    if (t && !/[\s.]/.test(word)) forms.push([word, t]);
}
flush();

// одинаковые строки лемм (омонимы с одной основой и парадигмой) не нужны
const uniq = [...new Set(lemmas)];
const out =
    [`#ruDict v1 ${uniq.length} ${formCount}`, "#T", ...tags, "#P", ...pars, "#L", ...uniq].join(
        "\n"
    ) + "\n";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, out);
console.log(
    `Готово: ${uniq.length} лемм, ${formCount} форм, ${pars.length} парадигм, ${tags.length} тегов, ${(out.length / 1048576).toFixed(1)} МБ → ${outPath}`
);
