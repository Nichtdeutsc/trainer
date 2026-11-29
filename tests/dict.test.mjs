// Проверка конвейера словаря на образце в формате OpenCorpora.
// Запуск: node tests/dict.test.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, mkdtempSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(mkdtempSync(join(tmpdir(), "dict-")), "ru.txt");
execFileSync("node", [
    join(root, "tools/build-dict.mjs"),
    join(root, "tests/sample.opcorpora.txt"),
    out,
]);
const RUDICT = new Function(readFileSync(join(root, "dict.js"), "utf8") + ";return RUDICT")();
RUDICT.parse(readFileSync(out, "utf8"));
const p = w =>
    (RUDICT.get(w) || [])
        .map(a => [a.p, a.t, a.c, a.n, a.g].filter(Boolean).join("."))
        .sort()
        .join(" ");
const CASES = [
    ["еж", "N.nom.sg.m"],
    ["ежа", "N.acc.sg.m N.gen.sg.m"],
    ["читает", "V.pres"],
    ["читай", "V.imp"],
    ["мой", "V.imp"],
    ["столовую", "N.acc.sg.f"],
    ["читающая", "A"],
    ["читая", "G"],
    ["больно", "R"],
    ["сирота", "N.nom.sg.c"],
    ["дожжливый", ""],
    ["заполярья", "N.gen.sg.n"],
];
let bad = 0;
for (const [w, exp] of CASES) {
    const r = p(w);
    if (r !== exp) {
        bad++;
        console.log("✗", w, "ждём", exp, "вышло", r);
    }
}
console.log(`Словарь: ${CASES.length - bad}/${CASES.length}.`);
process.exit(bad ? 1 : 0);
