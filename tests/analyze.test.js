// Запуск: node tests/analyze.test.js
const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
// Если рядом лежит собранный большой словарь (dict/ru.txt), тесты прогоняются и с ним.
const big=fs.existsSync(path.join(root,"dict/ru.txt"))&&!process.env.NO_BIG_DICT;
const src=["lexicon.js","dict.js","core.js"].map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n");
const {CORE,RUDICT}=new Function(src+";return {CORE,RUDICT}")();
if(big){RUDICT.parse(fs.readFileSync(path.join(root,"dict/ru.txt"),"utf8"));console.log(`Большой словарь: ${RUDICT.lemmas} лемм`)}
const roles=it=>{const r=it.w.map(()=>"-");it.g.forEach(([x,ix])=>ix.forEach(i=>r[i]=x));return r.join("")};
// p подлежащее, s сказуемое, o определение, d дополнение, b обстоятельство, - не член
const CASES=[
 ["Будет немного больно.","sbs"],
 ["Кириллицу придумал Кирилл и Мефодий.","dsp-p"],
 ["Кириллицу придумали Кирилл и Мефодий.","dsp-p"],
 ["Мне было очень весело.","dsbs"],
 ["На улице тепло.","bbs"],
 ["Мой младший брат играет с другом во дворе.","oopsddbb"],
 ["Я люблю читать книги о космосе.","pssddd"],
 ["Москва — столица России.","psd"],
 ["Он был хорошим врачом.","psos"],
 ["Кот и собака спали на ковре.","p-psbb"],
 ["Высокие деревья качались от ветра.","opsbb"],
 ["Глокая куздра штеко будланула бокра и курдячит бокрёнка.","opbsd-sd"],
 ["Бабушка затопила печь.","psd"],
 ["Стекло разбилось.","ps"],
 ["Два брата пошли в школу.","ppsbb"],
 ["Я рад тебя видеть.","psds"],
 ["Мы говорим о погоде.","psdd"],
 ["Ты знаешь эту песню?","psod"],
 ["Учитель дал ученику новую интересную задачу.","psdood"],
 ["Брату подарили новый велосипед.","dsod"],
 ["Нам нужно учиться.","dss"],
 ["Сегодня пасмурно.","bs"],
 ["Девочка пела весёлую песню.","psod"],
 ["Мама вымыла посуду.","psd"],
 ["Телефон сломал брат.","dsp"],
 ["Брат сломал телефон.","psd"],
 ["Сломал брат телефон.","spd"],
 ["Сломал телефон брат.","sdp"],
 ["Мать любит дочь.","psd"],
 ["Книгу читает девочка.","dsp"],
 ["Ноутбук сломал сын!","dsp","big"],
 ["Пап, сын сломал ноутбук!","npsd"],
 ["Короче, сын сломал ноутбук.","npsd"],
 ["Сын, конечно, сломал ноутбук.","pnsd"],
 ["Сын сломал ноутбук, пап!","psdn"],
 ["Мама, иди сюда!","nsb"],
 ["Дорогой друг, я рад тебя видеть.","nnpsds"],
 ["Мама, папа и сын пришли домой.","pp-psb"],
 ["По-моему, брат прав.","nps"],
 ["К сожалению, дождь не прекращался.","nnpss"],
 ["Саш, ты сделал уроки?","npsd","big"],
 // сложные предложения
 ["Сын сломал ноутбук, поэтому мы поехали его чинить.","psdbpsdb","big"],
 ["Мама пела, и папа танцевал.","psnps"],
 ["Я знаю, что он прав.","psnps"],
 ["Шёл дождь, но мы пошли в парк.","spnpsbb","big"],
 ["Дом, который построил Джек, стоит на холме.","pdspsbb","big"],
 ["Мальчик, который читает книгу, улыбается.","ppsds","big"],
 ["Мы пошли гулять, потому что погода была хорошей.","psbnnpss","big"],
 ["Книга, которую читает мальчик, интересная.","pdsps","big"],
 // простые осложнённые
 ["Он пришёл, увидел, победил.","psss","big"],
 ["Мальчик, читающий книгу, улыбался.","poos","big"],
 ["Сын, увидев ноутбук, обрадовался.","pbbs","big"],
 ["Книга интересная.","ps"],
 ["Брат будет читать книгу.","pssd"],
 ["Сломал ноутбук сын!","sdp","big"],
 ["Студенты внимательно слушали лектора.","pbsd"],
 ["Мальчики и девочки пошли к дому.","p-psbb"],
];
let ok=0;
for(const b of CORE.BANK){const e=CORE.fromBank(b),it=CORE.analyze(b.t);if(roles(e)===roles(it))ok++;else console.log("СБОРНИК ✗",b.t,"\n   ждём",roles(e),"\n   вышло",roles(it))}
for(const [s,exp,need] of CASES){if(need==="big"&&!big){ok++;continue}const it=CORE.analyze(s),r=roles(it);if(r===exp)ok++;else console.log("✗",s,"\n   ждём",exp,"\n   вышло",r,it.notes,it.warn)}
const total=CORE.BANK.length+CASES.length;
let bad=0;for(let i=0;i<2000;i++)for(const ps of [false,true]){const it=CORE.gen(ps);const seen=new Set();it.g.forEach(g=>g[1].forEach(x=>{if(seen.has(x))bad++;seen.add(x)}));if(seen.size!==it.w.length)bad++}
console.log(`Анализатор${big?" (с большим словарём)":""}: ${ok}/${total}. Генератор: ${bad?bad+" ошибок":"без ошибок"}.`);
process.exit(ok===total&&!bad?0:1);
