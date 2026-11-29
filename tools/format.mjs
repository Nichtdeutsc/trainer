// Форматирование JS-кода проекта через clang-format (настройки в .clang-format).
// Запуск из корня репозитория: node tools/format.mjs
// Нужен clang-format: sudo apt install clang-format
//
// Обрабатывает .js/.mjs файлы и встроенные <script> в .html (вёрстку HTML не трогает).

import {execFileSync} from "node:child_process";
import {readFileSync, writeFileSync} from "node:fs";

const JS = [
    "core.js",
    "lexicon.js",
    "dict.js",
    "sw.js",
    "tests/analyze.test.js",
    "tests/dict.test.mjs",
    "tools/build-dict.mjs",
    "tools/format.mjs",
];
const HTML = ["index.html", "rules.html"];

// clang-format рвёт строки внутри шаблонов `...${x}...`, такие места склеиваем обратно.
const clang = (code, name) => execFileSync("clang-format",
    ["--style=file", `--assume-filename=${name}`],
    {input: code}).toString().replace(/\$\{\n\s*/g, "${");

for (const f of JS) {
    const src = readFileSync(f, "utf8");
    const out = clang(src, f);
    if (out !== src) {
        writeFileSync(f, out);
        console.log("отформатирован", f);
    }
}

// Встроенные скрипты: тело убираем из-под отступа, форматируем и возвращаем с отступом тега + 4.
for (const f of HTML) {
    const src = readFileSync(f, "utf8");
    const out = src.replace(/^([ \t]*)<script>\n([\s\S]*?)\n[ \t]*<\/script>/gm, (m, ind, body) => {
        const lines = body.split("\n");
        const min = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
        const code = lines.map(l => l.slice(min)).join("\n");
        const pad = ind + "    ";
        const fmt =
            clang(code, "inline.js").trimEnd().split("\n").map(l => (l ? pad + l : l)).join("\n");
        return `${ind}<script>\n${fmt}\n${ind}</script>`;
    });
    if (out !== src) {
        writeFileSync(f, out);
        console.log("отформатирован", f);
    }
}
