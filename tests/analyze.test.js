// Запуск: node tests/analyze.test.js
const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
const src=["lexicon.js","core.js"].map(f=>fs.readFileSync(path.join(root,"syntax",f),"utf8")).join("\n");
const CORE=new Function(src+";return CORE")();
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
 ["Мальчики и девочки пошли к дому.","p-psbb"],
];
let ok=0;
for(const b of CORE.BANK){const e=CORE.fromBank(b),it=CORE.analyze(b.t);if(roles(e)===roles(it))ok++;else console.log("СБОРНИК ✗",b.t,"\n   ждём",roles(e),"\n   вышло",roles(it))}
for(const [s,exp] of CASES){const it=CORE.analyze(s),r=roles(it);if(r===exp)ok++;else console.log("✗",s,"\n   ждём",exp,"\n   вышло",r,it.notes,it.warn)}
const total=CORE.BANK.length+CASES.length;
let bad=0;for(let i=0;i<2000;i++)for(const ps of [false,true]){const it=CORE.gen(ps);const seen=new Set();it.g.forEach(g=>g[1].forEach(x=>{if(seen.has(x))bad++;seen.add(x)}));if(seen.size!==it.w.length)bad++}
console.log(`Анализатор: ${ok}/${total}. Генератор: ${bad?bad+" ошибок":"без ошибок"}.`);
process.exit(ok===total&&!bad?0:1);
