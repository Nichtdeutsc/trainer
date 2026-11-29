var CORE=(()=>{
const pick=a=>a[Math.floor(Math.random()*a.length)];
const chance=p=>Math.random()<p;
const L=s=>new Set(s.split(" "));
const R={p:"подлежащее",s:"сказуемое",o:"определение",d:"дополнение",b:"обстоятельство",n:"не член предложения"};

/* ---------- сборник ---------- */
const BANK=[
{t:"Старый дуб стоял у дороги.",g:[["p",[1],"(что?) дуб — о чём говорится в предложении"],["s",[2],"дуб (что делал?) стоял"],["o",[0],"дуб (какой?) старый"],["b",[3,4],"стоял (где?) у дороги — обстоятельство места"]]},
{t:"Мальчик читает интересную книгу.",g:[["p",[0],"(кто?) мальчик"],["s",[1],"мальчик (что делает?) читает"],["d",[3],"читает (что?) книгу — вопрос падежа, значит дополнение"],["o",[2],"книгу (какую?) интересную"]]},
{t:"Утром мы пошли в лес.",g:[["p",[1],"(кто?) мы — местоимение тоже бывает подлежащим"],["s",[2],"мы (что сделали?) пошли"],["b",[0],"пошли (когда?) утром — обстоятельство времени"],["b",[3,4],"пошли (куда?) в лес — обстоятельство места"]]},
{t:"Яркое солнце осветило зелёные холмы.",g:[["p",[1],"(что?) солнце"],["s",[2],"солнце (что сделало?) осветило"],["o",[0],"солнце (какое?) яркое"],["d",[4],"осветило (что?) холмы"],["o",[3],"холмы (какие?) зелёные"]]},
{t:"Ветер громко шумел в высоких соснах.",g:[["p",[0],"(что?) ветер"],["s",[2],"ветер (что делал?) шумел"],["b",[1],"шумел (как?) громко — обстоятельство образа действия"],["b",[3,5],"шумел (где?) в соснах — обстоятельство места"],["o",[4],"соснах (каких?) высоких"]]},
{t:"Бабушка подарила внуку тёплый шарф.",g:[["p",[0],"(кто?) бабушка"],["s",[1],"бабушка (что сделала?) подарила"],["d",[2],"подарила (кому?) внуку — дополнение в дательном падеже"],["d",[4],"подарила (что?) шарф — дополнение в винительном падеже"],["o",[3],"шарф (какой?) тёплый"]]},
{t:"Осенью птицы улетают на юг.",g:[["p",[1],"(кто?) птицы"],["s",[2],"птицы (что делают?) улетают"],["b",[0],"улетают (когда?) осенью"],["b",[3,4],"улетают (куда?) на юг"]]},
{t:"Брат начал читать новую книгу.",g:[["p",[0],"(кто?) брат"],["s",[1,2],"брат (что начал делать?) начал читать — составное глагольное сказуемое, оба слова подчёркиваются двумя чертами"],["d",[4],"читать (что?) книгу"],["o",[3],"книгу (какую?) новую"]]},
{t:"Дети весело играли во дворе.",g:[["p",[0],"(кто?) дети"],["s",[2],"дети (что делали?) играли"],["b",[1],"играли (как?) весело"],["b",[3,4],"играли (где?) во дворе"]]},
{t:"Учитель объяснил ученикам новую тему.",g:[["p",[0],"(кто?) учитель"],["s",[1],"учитель (что сделал?) объяснил"],["d",[2],"объяснил (кому?) ученикам"],["d",[4],"объяснил (что?) тему"],["o",[3],"тему (какую?) новую"]]},
{t:"Вечером на небе появились первые звёзды.",g:[["p",[5],"(что?) звёзды — подлежащее стоит после сказуемого, не попадись!"],["s",[3],"звёзды (что сделали?) появились"],["o",[4],"звёзды (какие?) первые"],["b",[0],"появились (когда?) вечером"],["b",[1,2],"появились (где?) на небе"]]},
{t:"Река была спокойной.",g:[["p",[0],"(что?) река"],["s",[1,2],"река (какой была?) была спокойной — составное именное сказуемое: связка + прилагательное"]]},
{t:"Мы долго ждали автобус на остановке.",g:[["p",[0],"(кто?) мы"],["s",[2],"мы (что делали?) ждали"],["b",[1],"ждали (сколько времени?) долго"],["d",[3],"ждали (что?) автобус"],["b",[4,5],"ждали (где?) на остановке"]]},
{t:"Мама купила яблоки и груши.",g:[["p",[0],"(кто?) мама"],["s",[1],"мама (что сделала?) купила"],["d",[2,4],"купила (что?) яблоки и груши — однородные дополнения; союз «и» не подчёркивается"]]},
{t:"Мама и папа поехали на дачу.",g:[["p",[0,2],"(кто?) мама и папа — однородные подлежащие; союз «и» не подчёркивается"],["s",[3],"мама и папа (что сделали?) поехали"],["b",[4,5],"поехали (куда?) на дачу"]]},
{t:"Кошка спит на мягком диване.",g:[["p",[0],"(кто?) кошка"],["s",[1],"кошка (что делает?) спит"],["b",[2,4],"спит (где?) на диване"],["o",[3],"диване (каком?) мягком"]]},
{t:"Тихий снег медленно падал на землю.",g:[["p",[1],"(что?) снег"],["s",[3],"снег (что делал?) падал"],["o",[0],"снег (какой?) тихий"],["b",[2],"падал (как?) медленно"],["b",[4,5],"падал (куда?) на землю"]]},
{t:"Летом дедушка часто ловит рыбу на озере.",g:[["p",[1],"(кто?) дедушка"],["s",[3],"дедушка (что делает?) ловит"],["b",[0],"ловит (когда?) летом"],["b",[2],"ловит (как часто?) часто"],["d",[4],"ловит (что?) рыбу"],["b",[5,6],"ловит (где?) на озере"]]}
];
const fromBank=s=>{const m=s.t.match(/^(.*?)([.!?…]*)$/),w=m[1].split(" "),pun=w.map(()=>"");pun[w.length-1]=m[2];return{w,pun,g:s.g}};

/* ---------- генератор ---------- */
const AE={nom:{m:"ый",f:"ая",n:"ое"},acc:{m:"ый",f:"ую",n:"ое"},gen:{m:"ого",f:"ой",n:"ого"},dat:{m:"ому",f:"ой",n:"ому"},ins:{m:"ым",f:"ой",n:"ым"},prep:{m:"ом",f:"ой",n:"ом"}};
const AQ={nom:{m:"какой",f:"какая",n:"какое"},acc:{m:"какой",f:"какую",n:"какое"},gen:{m:"какого",f:"какой",n:"какого"},ins:{m:"каким",f:"какой",n:"каким"},prep:{m:"каком",f:"какой",n:"каком"}};
const adj=(s,c,g)=>{let e=AE[c][g];if(/[гкх]$/.test(s))e=e.replace(/^ы/,"и");return s+e};
const PAST={m:"л",f:"ла",n:"ло"},GS={m:"",f:"а",n:"о"},ROD={m:"мужской",f:"женский",n:"средний"};
const SUBJ=[["мальчик","m",1],["брат","m",1],["дедушка","m",1],["учитель","m",1],["девочка","f",1],["сестра","f",1],["бабушка","f",1],["мама","f",1],["кот","m",0],["кошка","f",0]];
const INTR=[["гуля",["весело","долго","медленно"]],["игра",["весело","громко","долго"]],["отдыха",["долго","спокойно"]],["спа",["крепко","долго","спокойно"]]];
const OBJ={книгу:["f",["нов","интересн","толст"]],сказку:["f",["интересн","нов","весёл"]],письмо:["n",["длинн","нов","важн"]],картину:["f",["красив","ярк","нов"]],дом:["m",["высок","нов","красив"]],цветок:["m",["красив","ярк","бел"]],мяч:["m",["нов","красн","лёгк"]],ключ:["m",["стар","нов","маленьк"]],песню:["f",["весёл","нов","красив"]],музыку:["f",["тих","весёл","красив"]],задачу:["f",["трудн","нов","интересн"]]};
const TR=[["чита","читать",1,["книгу","сказку","письмо"],["внимательно","громко","медленно"]],["рисова","рисовать",1,["картину","дом","цветок"],["аккуратно","долго","весело"]],["иска","искать",0,["мяч","ключ","книгу"],["долго"]],["слуша","слушать",1,["песню","сказку","музыку"],["внимательно","тихо"]],["писа","писать",1,["письмо","сказку"],["аккуратно","медленно","долго"]],["реша","решать",1,["задачу"],["быстро","долго"]]];
const DITR=[["подари",["книгу","цветок","мяч","картину"]],["показа",["картину","книгу","письмо"]],["отда",["мяч","ключ","книгу","письмо"]]];
const REC=["брату","сестре","другу","маме","бабушке","соседу","учителю"];
const PLACES=[["на","поляне","f","prep",["зелён","светл","тих"]],["в","лесу","m","prep",["густ","тёмн"]],["у","дороги","f","gen",["стар","широк"]],["в","саду","m","prep",["стар","тих","зелён"]],["на","берегу","m","prep",["крут","песчан"]],["под","деревом","n","ins",["высок","стар"]],["во|в","дворе","m","prep",["широк","тих"]],["в","парке","m","prep",["зелён","стар"]],["у","окна","n","gen",["открыт","широк"]],["на","озере","n","prep",["тих","глубок"]]];
const TIME=["утром","вечером","летом","зимой","вчера","сегодня"];
const LINKS=[["река","f",["широк","горн"],["спокойн","тих","холодн"]],["озеро","n",["глубок","лесн"],["тих","тёпл","прозрачн"]],["лес","m",["стар","густ"],["тих","тёмн"]],["небо","n",[],["ясн","чист"]],["вода","f",["речн"],["холодн","прозрачн","тёпл"]],["день","m",[],["тёпл","ясн","солнечн"]]];
const toObj=a=>({a,g:OBJ[a][0],adj:OBJ[a][1]});
const REL={
 subj:h=>{const x=pick(SUBJ.filter(s=>!h||s[2]));return{n:x[0],g:x[1],hum:x[2],q:"кто?"}},
 sAdj:s=>pick(s.hum?["добр","весёл","умн","смел"]:["сер","пушист","маленьк"]),
 intr:()=>{const v=pick(INTR);return{past:g=>v[0]+PAST[g],perf:0,man:v[1]}},
 tr:s=>{const v=pick(TR.filter(t=>!t[2]||s.hum));return{past:g=>v[0]+PAST[g],perf:0,inf:v[1],obj:toObj(pick(v[3])),man:v[4]}},
 ditr:()=>{const v=pick(DITR);return{past:g=>v[0]+PAST[g],perf:1,obj:toObj(pick(v[1]))}},
 rec:s=>pick(REC.filter(r=>r.slice(0,3)!==s.n.slice(0,3))),
 place:()=>{const p=pick(PLACES);return{p:p[0],w:p[1],g:p[2],c:p[3],adj:p[4]}},
 time:()=>pick(TIME),
 link:()=>{const x=pick(LINKS);return{n:x[0],g:x[1],adj:x[2],pred:x[3],q:"что?"}}
};
/* псевдослова */
const C1=["гл","кр","шт","бр","дз","кл","тр","хр","фл","бл","зв","м","б","д","з","п"],V=["у","о","а","ы","е","и"];
const NE=["здр","мбр","ндр","рдл","ск","рп","лм","шт","бр","кр","нт","рд"];
let used=new Set();
const syl=()=>C1[Math.floor(Math.random()*C1.length)]+pick(V);
const pstem=ends=>{let s,k=0;do s=syl()+pick(ends);while(used.has(s)&&k++<50);used.add(s);return s};
const pnoun=g=>{const s=pstem(NE);return{m:{n:s,a:s,d:s+"у",prep:s+"е",gen:s+"а",ins:s+"ом"},f:{n:s+"а",a:s+"у",d:s+"е",prep:s+"е",gen:s+(/[гкх]$/.test(s)?"и":"ы"),ins:s+"ой"},n:{n:s+"о",a:s+"о",d:s+"у",prep:s+"е",gen:s+"а",ins:s+"ом"}}[g]};
const pverb=()=>{const suf=pick(["ану","а","и","е"]),s=pstem(["дл","рл","мб","нт","ст","рк"])+suf;return{past:g=>s+PAST[g],inf:s+"ть",perf:suf==="ану"}};
const padj=()=>pstem(["к","н","л","т","д","р"]);
const G3=()=>pick(["m","f","n"]);
const PSL={
 subj:()=>{const g=G3();return{n:pnoun(g).n,g,hum:1,q:"кто? что?",ps:1}},
 sAdj:()=>padj(),
 intr:()=>({...pverb(),man:[pstem(["к","т","н","мк"])+"о"]}),
 tr:()=>{const g=G3();return{...pverb(),obj:{a:pnoun(g).a,g,adj:[padj()]},man:[pstem(["к","т","н","мк"])+"о"]}},
 ditr:()=>{const g=G3();return{...pverb(),obj:{a:pnoun(g).a,g,adj:[padj()]}}},
 rec:()=>pnoun(G3()).d,
 place:()=>{const [p,c]=pick([["на","prep"],["в","prep"],["у","gen"],["под","ins"]]),g=G3();return{p,w:pnoun(g)[c],g,c,adj:[padj()]}},
 time:()=>null,
 link:()=>{const g=G3(),a=padj(),b=padj();return{n:pnoun(g).n,g,adj:[a],pred:[b],q:"кто? что?",ps:1}}
};
function gen(ps){
 used=new Set();
 const X=ps?PSL:REL,words=[],groups=[];
 const grp=(r,x)=>(groups.push([r,[],x]),groups.length-1);
 const W=(t,gi)=>t.split(" ").forEach(s=>{if(gi!=null)groups[gi][1].push(words.length);words.push(s)});
 const endOf=w=>(w.match(/[аяоеыи]$/)||[""])[0];
 const subjEx=s=>ps?`(кто? что?) ${s.n} — подлежащее: стоит без предлога, ${endOf(s.n)?"окончание -"+endOf(s.n):"нулевое окончание"} — это именительный падеж`:`(${s.q}) ${s.n} — о ${s.q==="кто?"?"ком":"чём"} говорится в предложении`;
 const predEx=(s,v,perf)=>`${s.n} (что ${perf?"с":""}делал${GS[s.g]}?) ${v}`+(ps?` — окончание -${PAST[s.g]} показывает прошедшее время и ${ROD[s.g]} род, как у подлежащего`:"");
 const T=pick(["A","B","B","C","D","E"]);
 const time=chance(.35)?X.time():null;
 const timeEx=v=>`${v} (когда?) ${time} — обстоятельство времени`;
 const sAdjPart=(s)=>{if(!chance(.4))return;const a=X.sAdj(s);if(a){const w=adj(a,"nom",s.g);W(w,grp("o",`${s.n} (${AQ.nom[s.g]}?) ${w} — определение`+(ps?`: окончание -${AE.nom[s.g]} согласуется с подлежащим`:"")))}};
 const objPart=(v,o)=>{if(chance(.5)){const w=adj(pick(o.adj),"acc",o.g);W(w,grp("o",`${o.a} (${AQ.acc[o.g]}?) ${w} — определение`))}W(o.a,grp("d",`${v} (что?) ${o.a} — дополнение`+(ps?": существительное в винительном падеже без предлога":"")))};
 const placePart=(v,pl)=>{const a=chance(.5)?adj(pick(pl.adj),pl.c,pl.g):null;const prep=pl.p.includes("|")?pl.p.split("|")[a?1:0]:pl.p;const gb=grp("b",`${v} (где?) ${prep} ${pl.w} — обстоятельство места`);W(prep,gb);if(a)W(a,grp("o",`${pl.w} (${AQ[pl.c][pl.g]}?) ${a} — определение`));W(pl.w,gb)};
 const manPart=(v,m)=>W(m,grp("b",ps?`${v} (как?) ${m} — обстоятельство: похоже на наречие на -о`:m==="долго"?`${v} (сколько времени?) долго — обстоятельство времени`:`${v} (как?) ${m} — обстоятельство образа действия`));
 if(T==="E"){
  const s=X.link(),a=s.adj.length&&chance(.5)?pick(s.adj):null,pr=adj(pick(s.pred),"ins",s.g),vb={m:"был",f:"была",n:"было"}[s.g]+" "+pr;
  if(time)W(time,grp("b",timeEx(vb)));
  if(a){const w=adj(a,"nom",s.g);W(w,grp("o",`${s.n} (${AQ.nom[s.g]}?) ${w} — определение`))}
  W(s.n,grp("p",subjEx(s)));
  W(vb,grp("s",`${s.n} (${AQ.ins[s.g]} был${GS[s.g]}?) ${vb} — составное именное сказуемое: связка «был${GS[s.g]}» + прилагательное`));
 }else if(T==="A"){
  const s=X.subj(0),v=X.intr(s),vw=v.past(s.g);
  if(time)W(time,grp("b",timeEx(vw)));
  sAdjPart(s);W(s.n,grp("p",subjEx(s)));
  if(chance(.4))manPart(vw,pick(v.man));
  W(vw,grp("s",predEx(s,vw,v.perf)));
  if(chance(.75)||!time)placePart(vw,X.place());
 }else if(T==="B"){
  const s=X.subj(0),v=X.tr(s),vw=v.past(s.g);
  if(time)W(time,grp("b",timeEx(vw)));
  sAdjPart(s);W(s.n,grp("p",subjEx(s)));
  if(chance(.35))manPart(vw,pick(v.man));
  W(vw,grp("s",predEx(s,vw,v.perf)));objPart(vw,v.obj);
  if(chance(.3))placePart(vw,X.place());
 }else if(T==="C"){
  const s=X.subj(1),v=X.ditr(),vw=v.past(s.g),rc=X.rec(s);
  if(time)W(time,grp("b",timeEx(vw)));
  sAdjPart(s);W(s.n,grp("p",subjEx(s)));
  W(vw,grp("s",predEx(s,vw,v.perf)));
  W(rc,grp("d",`${vw} (кому?) ${rc} — дополнение в дательном падеже`+(ps?" (окончание -"+rc.slice(-1)+")":"")));
  objPart(vw,v.obj);
 }else{
  const s=X.subj(1),v=X.tr(s),ph=pick(["начал","продолжал"])+GS[s.g],vb=ph+" "+v.inf;
  if(time)W(time,grp("b",timeEx(vb)));
  sAdjPart(s);W(s.n,grp("p",subjEx(s)));
  W(vb,grp("s",`${s.n} (что ${ph} делать?) ${vb} — составное глагольное сказуемое: вспомогательный глагол + инфинитив`));
  objPart(v.inf,v.obj);
 }
 words[0]=words[0][0].toUpperCase()+words[0].slice(1);
 const pun=words.map(()=>"");pun[pun.length-1]=".";
 return{w:words,pun,g:groups};
}

/* ---------- анализатор ---------- */
// Словари по приоритету: встроенный (выверенный вручную) → большой OpenCorpora (если загружен) → эвристики по окончаниям.
const DICT={get:c=>(typeof LEX!=="undefined"&&LEX.get(c))||(typeof RUDICT!=="undefined"&&RUDICT.ready&&RUDICT.get(c))||undefined};
const PREP=L("в во на у с со к ко по о об обо от ото до из изо за над надо под подо перед передо при про без безо для через около возле вокруг среди после из-за из-под между мимо вдоль против сквозь");
const PREP_D=L("о об обо про для без безо");
const CONJ=L("и а но или да либо зато однако тоже также что чтобы когда если потому хотя как будто пока ибо словно");
const PART=L("ли же ж б бы ведь даже только лишь вот вон разве неужели ни нет уж");
const PRON={я:"s1",ты:"s2",он:"m",она:"f",оно:"n",мы:"pl",вы:"pl",они:"pl",кто:"m",все:"pl",всё:"n"};
const POBL=L("меня мне мной мною тебя тебе тобой тобою ему им нем него нему ним ей ней нее ею нею нас нам нами вас вам вами ими них ними себя себе собой собою кого кому кем ком чего чему чем");
const POSS=L("его ее их");
const DET=/^(мо|тво|сво)(й|я|е|и|его|ему|ей|ю|им|ими|их|ем)$|^(наш|ваш)(|а|е|и|его|ему|ей|у|им|ими|их|ем)$|^(эт)(от|а|и|ого|ому|ой|у|им|ими|их|ом)$|^(тот|того|тому|тех|теми)$|^(вся|всего|всему|всей|всю|всеми|всех)$|^кажд|^(как|чь|чей|никак|нека|люб)(ой|ая|ое|ие|ого|ому|ую|ым|ом|ых|ими|я|е|и|его|ему|ей|ю|им)?$/;
const NUM=L("один одна одно одни два две три четыре пять шесть семь восемь девять десять двадцать сто тысяча много мало несколько сколько");
const MEASURE=L("очень немного совсем слишком чуть почти едва весьма довольно крайне совершенно чересчур несколько");
const STATE=L("больно холодно жарко тепло светло темно грустно весело скучно страшно стыдно жаль нужно надо можно нельзя легко трудно тяжело тихо интересно пора приятно обидно душно ясно понятно хорошо плохо видно слышно некогда незачем пасмурно ветрено морозно сыро лень жалко поздно рано смешно странно спокойно радостно уютно");
const SHORT=/^(рад|рада|рады|готов|готова|готовы|должен|должна|должно|должны|болен|больна|больны|занят|занята|заняты|прав|права|правы|похож|похожа|похожи|виноват|виновата|согласен|согласна|согласны|нужен|нужна|нужны|уверен|уверена|счастлив|счастлива|красив|красива|умен|умна|голоден|голодна|жив|жива)$/;
const ADV=L("утром днем вечером ночью летом зимой весной осенью сегодня вчера завтра всегда часто редко иногда никогда долго давно недавно скоро сейчас теперь потом тогда снова опять вдруг уже еще быстро медленно громко весело грустно здесь там тут туда сюда оттуда отсюда домой далеко близко везде всюду нигде наверху внизу впереди сзади вверх вниз вместе очень совсем почти слишком немного чуть ярко внимательно осторожно аккуратно смело честно правильно точно сразу вперед назад справа слева рядом наконец крепко высоко низко глубоко дружно хорошо плохо тихо легко трудно громко весело быстро зачем почему где куда откуда когда как штеко дома поэтому оттого затем даром недаром");
const LINK=L("был была было были буду будешь будет будем будете будут стал стала стало стали станет станут сделался сделалась сделалось сделались становился становилась становилось становились становится становятся являлся являлась является являются казался казалась казалось казались кажется оказался оказалась");
// Глаголы движения: инфинитив после них — обстоятельство цели («поехали (зачем?) чинить»), а не часть сказуемого.
const MOTION=/^(по|при|у|вы|за|с|пере|про|до|от|в|об|на)?(шел|шла|шло|шли|ид|ед|ех|езж|бег|беж|ход|хож|лет|леч|плыв|плыл|полз|нес|вез|отправ)/;
// «Который» — союзное слово: присоединяет придаточную часть и само является членом предложения.
const RELF={который:"nom.m.sg acc.m.sg",которая:"nom.f.sg",которое:"nom.n.sg acc.n.sg",которые:"nom..pl acc..pl",которого:"gen.m.sg acc.m.sg",которой:"gen.f.sg dat.f.sg ins.f.sg prep.f.sg",которую:"acc.f.sg",которому:"dat.m.sg",которым:"ins.m.sg dat..pl",котором:"prep.m.sg",которых:"gen..pl prep..pl",которыми:"ins..pl"};
const relLx=c=>RELF[c]?RELF[c].split(" ").map(x=>{const [cc,g,n]=x.split(".");return{p:"N",c:cc,g,n,an:false}}):null;
const PHASE=/^(нач|ста|хоч|хот|мог|мож|любл|люб|уме|продолж|конч|законч|переста|собира|реш|пыта|стара|уч|долж|нуж|над|нельз|пор|буд)/;
const NOTV=L("свет совет ответ предмет обед билет портрет поэт привет секрет пакет букет балет бюджет сюжет самолет вертолет пистолет полет кабинет интернет планшет омлет туалет жилет брат солдат результат автомат халат салат аромат котят ребят цыплят утят кит аппетит бандит магнит гранит визит институт маршрут салют парашют уют зал вокзал канал сигнал материал финал пенал бал вал генерал журнал подвал сериал крокодил орел козел котел дятел пепел осел сила пила скала пчела стрела дела тела села мыло крыло село число стекло весло масло тепло зло мать дочь ночь речь печь вещь мышь рожь ложь путь сеть тетрадь площадь лошадь кровать гладь даль");
const vagr=c=>{c=c.replace(/(ся|сь)$/,"");if(c==="буду")return"s1";if(/(ешь|ишь)$/.test(c))return"s2";if(/(ут|ют|ат|ят|ете|ите|ем|им|ли)$/.test(c))return"pl";if(/ла$/.test(c))return"f";if(/ло$/.test(c))return"n";if(/(л|шел|ес|ос|ог|ег|ез)$/.test(c))return"m";return"s3"};
const sagr=c=>/[ая]$/.test(c)?"f":/[ыи]$/.test(c)?"pl":/о$/.test(c)?"n":"m";
function guess(c){
 if(NOTV.has(c)||/ость$|олет$/.test(c))return{t:"noun"};
 if(c.length>3&&/(ть|чь|сти|зти|йти|дти)(ся|сь)?$/.test(c))return{t:"inf"};
 if(c.length>2&&(/[аеиуыя]л(а|о|и)?(ся|сь)?$/.test(c)||/(шел|шла|шло|шли|нес|несла|несли|рос|росла|росли|мог|могла|могли|лег|легла|легли)(ся|сь)?$/.test(c)))return{t:"verb",tense:"past",agr:vagr(c)};
 if(c.length>3&&/(ет|ит|ут|ют|ат|ят|ешь|ишь|ете|ите)(ся|сь)?$/.test(c))return{t:"verb",tense:"pres",agr:vagr(c)};
 if(/(ние|тие|вие|сие|рие|дие|лие|ье|ья|ьи|ью)$/.test(c))return{t:"noun"};
 // действительные причастия: суффиксы -ущ-, -ющ-, -ащ-, -ящ-, -вш-
 if(c.length>5&&/(ущ|ющ|ащ|ящ|вш)(ий|ая|ее|ие|его|ему|им|ем|ую|их|ими|ей)(ся|ся)?$/.test(c))return{t:"adj",prt:1};
 if(c.length>3&&/(ый|ая|яя|ое|ые|ого|ому|ую|юю|ых|ыми|ым|его|ему|ими)$/.test(c))return{t:"adj"};
 if(c.length>3&&/(ий|ие|ее|их|ой|ей|им|ом|ем)$/.test(c))return{t:"adj?"};
 return{t:"noun"};
}
function cls(c){
 if(/^[ivxlcdm]+$/.test(c)&&c.length>1||/^\d+$/.test(c))return{t:"num",roman:1};
 {const m=/^(.+)-(ка|то|либо|нибудь|таки)$/.exec(c);if(m){const r=cls(m[1]);
   if(r.t==="conj")return ADV.has(m[1])?{t:"adv"}:{t:"pron",agr:m[1]==="кто"?"m":"n"};
   return Object.assign({},r,{hyph:1})}}
 if(c==="не")return{t:"neg"};
 if(PREP.has(c))return{t:"prep"};
 if(CONJ.has(c))return{t:"conj"};
 if(PART.has(c))return{t:"part"};
 if(c in PRON)return{t:"pron",agr:PRON[c]};
 if(POSS.has(c))return{t:"poss"};
 if(POBL.has(c))return{t:"pobl"};
 if(NUM.has(c))return{t:"num"};
 {const rl=relLx(c);if(rl)return{t:"noun",lx:rl,rel:1};}
 if(DET.test(c))return{t:"adj",det:1};
 if(LINK.has(c))return{t:"verb",link:1,agr:vagr(c)};
 if(SHORT.test(c))return{t:"short",agr:sagr(c)};
 if(STATE.has(c))return{t:"adv",state:1};
 if(ADV.has(c))return{t:"adv"};
 const lx=DICT.get(c);
 if(lx){
  const has=p=>lx.some(a=>a.p===p),only=ps=>lx.every(a=>ps.includes(a.p));
  if(only("P"))return{t:"prep"};if(only("CQI"))return{t:has("C")?"conj":"part"};
  const n=lx.filter(a=>a.p==="N"),fin=lx.find(a=>a.p==="V"&&a.t!=="inf"&&a.t!=="imp"),imp=lx.find(a=>a.p==="V"&&a.t==="imp"),inf=lx.find(a=>a.p==="V"&&a.t==="inf"),ad=lx.find(a=>a.p==="A");
  if(fin)return{t:"verb",tense:fin.t,agr:fin.agr,lex:1,altN:n.length?n:null,altD:has("D")};
  if(inf)return{t:"inf",lex:1,altN:n.length?n:null};
  if(n.length&&ad)return{t:"adj?",lx:n,prt:ad.prt};
  if(n.length)return{t:"noun",lx:n};
  if(ad)return{t:"adj",lex:1,prt:ad.prt};
  if(has("S")&&!has("D"))return{t:"short",agr:sagr(c)};
  if(has("R"))return{t:"adv",state:1};
  if(has("D"))return{t:"adv"};
  if(has("G"))return{t:"grnd"};
  if(has("M"))return{t:"num"};
  const o=lx.find(a=>a.p==="O");if(o)return o.c==="nom"?{t:"pron",agr:o.n==="pl"?"pl":"s3"}:{t:"pobl"};
  if(imp)return{t:"verb",tense:"imp",agr:null,lex:1,imp:1};
 }
 return guess(c);
}
const OBL=/(ом|ем|ой|ей|ою|ею|ам|ям|ами|ями|ах|ях|ов|ев|у|ю)$/;
const isNom=t=>t.lx?t.lx.some(a=>a.c==="nom"):!OBL.test(t.c);
const hasCase=(t,c)=>t.lx?t.lx.some(a=>a.c===c):null;
function agrScore(t,va){
 if(t.t==="pron"){const a=t.agr;if(!va)return 4;if(a===va)return 4;if((a==="s1"||a==="s2")&&(va==="m"||va==="f"))return 4;if(["m","f","n"].includes(a)&&va==="s3")return 4;return -2}
 if(t.afterNum)return 3;
 if(t.lx){const noms=t.lx.filter(a=>a.c==="nom");if(!noms.length)return -8;if(!va)return 3;
  if(noms.some(a=>a.n==="sg"&&(a.g===va||a.g==="c"&&(va==="m"||va==="f")||va==="s3")||a.n==="pl"&&va==="pl"))return 4;return -1}
 const c=t.c;let A;
 if(/[ую]$/.test(c))return -8;
 if(OBL.test(c))A={m:1,s3:1};else if(/ья$/.test(c))A={pl:3,f:3,s3:3};else if(/[ая]$/.test(c))A={f:3,m:1,s3:3,pl:1};else if(/[ое]$/.test(c))A={n:3,s3:3};else if(/[ыи]$/.test(c))A={pl:3};else if(/ь$/.test(c))A={m:3,f:3,s3:3};else A={m:3,s3:3};
 if(!va)return OBL.test(c)?0:2;
 return A[va]!=null?A[va]:-2;
}
// Вводные слова и сочетания: распознаются, только если выделены запятыми (или стоят в начале/конце с запятой).
const INTRO=["конечно","наверное","наверно","кажется","видимо","вероятно","возможно","очевидно","безусловно","разумеется","естественно","пожалуй","похоже","короче","например","кстати","впрочем","итак","значит","следовательно","словом","во-первых","во-вторых","в-третьих","в-четвертых","наконец","по-моему","по-твоему","по-нашему","по-вашему","по-видимому","к счастью","к сожалению","к несчастью","к удивлению","к примеру","может быть","может","в общем","в целом","вообще","между прочим","таким образом","одним словом","на самом деле","во всяком случае","честно говоря","кстати говоря","собственно говоря","мягко говоря","правда","знаешь","знаете","понимаешь","понимаете","видишь","слушай","послушай","представляешь","главное","как известно","как говорится","скорее всего","без сомнения","само собой","слава богу","бесспорно","несомненно","действительно","кроме того","стало быть","во-вторых"].map(x=>x.split(" "));
const SEPR=/[,;:!?…]/;
function tokenize(text){
 const re=/[А-Яа-яЁёA-Za-z0-9]+(?:-[А-Яа-яЁёA-Za-z]+)*/g;const T=[];let m,last=0;
 while((m=re.exec(text))){const between=text.slice(last,m.index).replace(/\s+/g,"");if(T.length)T[T.length-1].p+=between;T.push({w:m[0],c:m[0].toLowerCase().replace(/ё/g,"е"),p:""});last=m.index+m[0].length}
 if(!T.length)return null;
 T[T.length-1].p+=text.slice(last).replace(/\s+/g,"");
 return T;
}
// Разбор простого предложения или одной части сложного (part=true).
function analyzeT(T,part){
 T.forEach(t=>Object.assign(t,cls(t.c)));
 // отрезки между запятыми: вводные слова и обращения всегда выделяются знаками препинания
 const segs=[];{let cur=[];T.forEach((t,i)=>{cur.push(i);if(SEPR.test(t.p)||i===T.length-1){segs.push(cur);cur=[]}})}
 const introSegs=[],vocSegs=[];
 if(segs.length>1)segs.forEach(sg=>{const ws=sg.map(i=>T[i].c);if(INTRO.some(ph=>ph.length===ws.length&&ph.every((w,k)=>w===ws[k]))){introSegs.push(sg);sg.forEach(i=>{T[i].t="intro"})}});
 const nx=i=>T[i+1]&&!T[i].p?T[i+1]:null;
 const isN=t=>t&&(t.t==="noun"||t.t==="adj"||t.t==="adj?");
 // уточнение по соседям
 const hasMy=T.some(t=>t.c==="мы");
 T.forEach((t,i)=>{const n=nx(i);
  if(t.t==="adj?"){if(n&&(n.t==="noun"||n.t==="adj"||n.t==="adj?"))t.t="adj";else if(hasMy&&/(ем|им)$/.test(t.c)&&!T.some(x=>x.t==="verb")){t.t="verb";t.tense="pres";t.agr="pl"}else t.t="noun"}
  if(t.t==="poss")t.t=n&&(n.t==="noun"||n.t==="adj")?"adj":"pobl";
  if(t.t==="num"){if(n&&(n.t==="noun"||n.t==="adj")){let k=i+1;while(T[k]&&T[k].t==="adj")k++;if(T[k]&&T[k].t==="noun"){t.head=k;T[k].afterNum=1}else t.t=ADV.has(t.c)?"adv":"noun"}else t.t=ADV.has(t.c)?"adv":"noun"}
 });
 T.forEach((t,i)=>{const n=nx(i),pv=T[i-1];if(t.t==="adj"&&t.det&&!(n&&(n.t==="noun"||n.t==="adj"))){const back=/^(мо|тво|сво|наш|ваш)/.test(t.c)?[1,2,3].map(d=>i-d).find(k=>k>=0&&T[k].t==="noun"&&!T.slice(k,i).some(x=>/[,;:.!?]/.test(x.p))):undefined;if(back!=null){t.head=back}else t.t="noun"}});
 T.forEach((t,i)=>{const n=nx(i),pv=T[i-1];if(t.t!=="adj"||t.det||t.lex)return;const headNext=n&&(n.t==="noun"||n.t==="adj");
  if(!headNext&&pv&&!pv.p&&(pv.t==="adj"||pv.t==="prep"||pv.t==="verb"&&!pv.link))t.t="noun";
  else if(!T.slice(i+1).some(x=>x.t==="noun"||x.t==="pron")&&!(pv&&pv.t==="verb"&&pv.link)&&!T.slice(0,i).some(x=>x.t==="noun"))t.t="noun"});
 {const adjGN=c=>/(ое|ее)$/.test(c)?{g:"n",n:"sg",c:["nom","acc"]}:/(ая|яя)$/.test(c)?{g:"f",n:"sg",c:["nom"]}:/(ую|юю)$/.test(c)?{g:"f",n:"sg",c:["acc"]}:/(ые|ие)$/.test(c)?{n:"pl",c:["nom","acc"]}:/(ый|ий)$/.test(c)?{g:"m",n:"sg",c:["nom","acc"]}:null;
  T.forEach((t,i)=>{if(t.t!=="adj"||t.det||t.prt||t.p)return;let k=i+1;while(T[k]&&T[k].t==="adj"&&!T[k-1].p)k++;const nn=T[k];
   if(!nn||nn.t!=="noun"||!nn.lx||T[k-1].p)return;const a=adjGN(t.c);if(!a)return;
   const pv=T[i-1],agr=x=>a.c.includes(x.c)&&x.n===a.n&&(!a.g||x.g===a.g||x.g==="c");
   if(pv&&!pv.p&&pv.t==="noun"&&pv.lx&&pv.lx.some(agr)&&!nn.lx.some(agr)){t.head=i-1;return}
   if(!nn.lx.some(agr)){const lx=DICT.get(t.c)||[];const n=lx.filter(x=>x.p==="N");
    t.t="noun";t.subst=1;t.lx=n.length?n:a.c.map(cc=>({p:"N",c:cc,g:a.g||"",n:a.n,an:false}))}});}
 // омонимы «существительное / глагол»: печь, пила, стекло
 const fins=()=>T.filter(t=>t.t==="verb"&&!t.link);
 if(fins().length>1)T.forEach((t,i)=>{if(t.t==="verb"&&t.altD&&fins().length>1){t.t="adv"}else if(t.t==="verb"&&t.altN&&fins().length>1){t.t="noun";t.lx=t.altN}});
 // «стар и млад»: слово с кратким разбором рядом с кратким прилагательным через союз — тоже краткое прилагательное
 T.forEach((t,i)=>{if(t.t==="noun"&&(DICT.get(t.c)||[]).some(a=>a.p==="S")&&(T[i-2]&&T[i-2].t==="short"&&T[i-1].t==="conj"||T[i+2]&&T[i+2].t==="short"&&T[i+1].t==="conj")){t.t="short";delete t.lx}});
 T.forEach((t,i)=>{if(t.t==="inf"&&t.altN){const pv=T[i-1];if(!(pv&&!pv.p&&(pv.t==="verb"||pv.t==="adv"&&pv.state||pv.t==="short")&&PHASE.test(pv.c))){t.t="noun";t.lx=t.altN}}});
 // глагол 1-го/2-го лица после местоимения
 if(!T.some(t=>t.t==="verb"))T.forEach((t,i)=>{const pv=T[i-1];if(T.some(x=>x.t==="verb")||!pv||pv.t!=="pron"||t.t==="prep")return;
  const a=pv.agr,c=t.c.replace(/(ся|сь)$/,"");if(a==="s1"&&/[ую]$/.test(c)||a==="pl"&&/(ем|им)$/.test(c)||a==="s2"&&/(ешь|ишь)$/.test(c)){t.t="verb";t.tense="pres";t.agr=a;delete t.lx}});
 // обращение: отдельный отрезок из существительного (и, может быть, определений к нему) без глагола и предлога
 const truncVoc=c=>{const a=DICT.get(c+"а")||DICT.get(c.replace(/ь$/,"")+"я");return !!(a&&a.some(x=>x.p==="N"&&x.c==="nom"&&x.n==="sg"))};
 if(segs.length>1)segs.forEach(sg=>{if(sg.length>9||introSegs.includes(sg))return;const last=T[sg[sg.length-1]];
  const prev=T[sg[0]-1];if(prev&&prev.t==="conj")return;
  if(last.t==="noun"&&sg.slice(0,-1).every(i=>T[i].t==="adj")&&(isNom(last)||truncVoc(last.c)||T[sg[0]].w[0]!==T[sg[0]].w[0].toLowerCase()&&!last.lx)){vocSegs.push(sg);sg.forEach(i=>{T[i].vocCand=1});return}
  // распространённое обращение: [определения] существительное в им. п. + зависимые слова в род. п. («весь мир голодных и рабов»);
  // засчитывается, только если сказуемое в повелительном наклонении или 2-м лице
  const hi=sg.findIndex(i=>T[i].t==="noun");
  if(hi<0||!sg.slice(0,hi).every(i=>T[i].t==="adj")||!isNom(T[sg[hi]])||!sg.slice(hi+1).every(i=>["noun","adj","adj?","conj"].includes(T[i].t)&&(T[i].t!=="noun"||hasCase(T[i],"gen")!==false)))return;
  sg.ext=1;vocSegs.push(sg);sg.forEach(i=>{T[i].vocCand=1});});
 const role=T.map(()=>null),groups=[],warn=[],notes=[];
 const G=(r,ix,x,alt)=>{ix.forEach(i=>role[i]=r);groups.push(alt?[r,ix,x,alt]:[r,ix,x])};
 const Wd=ix=>T.slice(Math.min(...ix),Math.max(...ix)+1).map(t=>t.w).join(" ");
 // сказуемое
 const verbs=T.map((t,i)=>t.t==="verb"?i:-1).filter(i=>i>=0);
 const finNL=verbs.filter(v=>!T[v].link);
 const predOf={};let impersonal=false,va=null,mainV=null;
 const shortI=T.findIndex(t=>t.t==="short");
 const stI=T.findIndex((t,i)=>t.state&&!(T[i-1]&&T[i-1].t==="prep"));
 if(!finNL.length&&(shortI>=0||stI>=0)){
  const h=shortI>=0?shortI:stI,ix=[];
  verbs.forEach(v=>{if(T[v-1]&&T[v-1].t==="neg")ix.push(v-1);ix.push(v)});
  if(T[h-1]&&T[h-1].t==="neg"&&!ix.includes(h-1))ix.push(h-1);ix.push(h);
  if(shortI<0)T.forEach((t,i)=>{if(i!==h&&t.state&&!(T[i-1]&&T[i-1].t==="prep")&&(T[i-1]&&(T[i-1].t==="conj"||T[i-1].p===",")))ix.push(i)});
  let k=h+1;while(T[k]&&!T[k-1].p&&(T[k].t==="inf"||T[k].t==="neg")){ix.push(k);k++}
  ix.sort((a,b)=>a-b);ix.forEach(i=>role[i]="s");
  const links=verbs.length?` со связкой «${verbs.map(v=>T[v].w).join(" ")}»`:"";
  predOf[h]={ix,desc:shortI>=0?`составное именное сказуемое: краткое прилагательное${links}`:`сказуемое выражено словом категории состояния${links}${ix.some(i=>T[i].t==="inf")?" и инфинитивом":""}`};
  if(shortI>=0){mainV=h;va=verbs.length?T[verbs[0]].agr:T[h].agr}else impersonal=true;
 }else verbs.forEach(v=>{if(role[v])return;const ix=[];if(T[v-1]&&T[v-1].t==="neg")ix.push(v-1);ix.push(v);let k=v+1,kind=T[v].link?"link":"simple";
  while(T[k]&&!T[k-1].p&&(T[k].t==="neg"||T[k].t==="inf"&&!MOTION.test(T[v].c))){if(T[k].t==="inf")kind="comp";ix.push(k);k++}
  if(T[v].link&&kind==="link"){
   // именная часть может стоять дальше: пропускаем предложные сочетания, местоимения, наречия и частицы
   let q=k;const found=[];
   for(;q<T.length&&q<k+14;q++){const x=T[q];
    if(x.t==="verb"||x.t==="inf")break;
    const adjLike=(x.t==="adj"||x.t==="short"||x.t==="adj?"||x.t==="noun"&&!x.lx&&/(ою|ею)$/.test(x.c))&&!x.det&&!(T[q+1]&&T[q+1].t==="noun"&&!x.p);
    const prepBefore=T[q-1]&&T[q-1].t==="prep";
    const subjBefore=T.slice(0,v).some(y=>y.t==="pron"&&y.agr||y.t==="noun"&&isNom(y));
    if(!found.length&&x.t==="noun"&&isNom(x)&&!prepBefore&&subjBefore&&!x.vocCand){found.push(q);break}
    if(adjLike&&!prepBefore&&q>k){found.push(q);continue}
    if(found.length&&!(x.t==="conj"||x.t==="part"||x.t==="neg"||x.t==="adv"))break}
   if(found.length&&!(T[k]&&!T[k-1].p&&(T[k].t==="adj"||T[k].t==="short"))){found.forEach(f=>ix.push(f));kind="name"}
  }
  if(T[v].link&&kind==="link"&&T[k]&&!T[k-1].p){
   const ins=t=>hasCase(t,"ins")!=null?hasCase(t,"ins"):/(ом|ем|ой|ей|ою|ею|ами|ями|ью)$/.test(t.c);
   if((T[k].t==="adj"||T[k].t==="short")&&!(T[k+1]&&T[k+1].t==="noun"&&!T[k].p)){ix.push(k);kind="name"}
   else if(T[k].t==="adj"&&T[k+1]&&T[k+1].t==="noun"&&ins(T[k+1])){ix.push(k+1);kind="name"}
   else if(T[k].t==="noun"&&ins(T[k])){ix.push(k);kind="name"}
  }
  const tv=T[v],desc=kind==="comp"&&/^буд(у|ешь|ет|ем|ете|ут)$/.test(tv.c)?"простое глагольное сказуемое: сложная форма будущего времени (быть + инфинитив), а не составное":kind==="comp"?"составное глагольное сказуемое: глагол + инфинитив":kind==="name"?"составное именное сказуемое: связка + именная часть":tv.tense==="past"?`глагол прошедшего времени (окончание -${(tv.c.replace(/(ся|сь)$/,"").match(/(ла|ло|ли|л)$/)||["л"])[0]})`:tv.link?"глагол-связка":tv.imp?"глагол в повелительном наклонении (предложение односоставное, подлежащего нет)":"глагол в настоящем или будущем времени";
  for(let q=v-3;q<=v+1;q++)if(q!==v&&T[q]&&/^(бы|б)$/.test(T[q].c)&&!ix.includes(q)&&!T.slice(Math.min(q,v),Math.max(q,v)).some(x=>/[,;:]/.test(x.p)))ix.push(q);
  ix.sort((a,b)=>a-b);
  predOf[v]={ix,desc};ix.forEach(i=>role[i]="s");if(mainV==null){mainV=v;va=tv.agr}
 });
 // инфинитив, оторванный от сказуемого («рад тебя видеть», «хочу тебе помочь»)
 T.forEach((t,i)=>{if(t.t!=="inf"||role[i])return;let h=-1;for(const k in predOf){const ks=+k;if(ks<i&&(h<0||ks>h))h=ks}
  if(h<0)return;const ht=T[h];if(ht.t==="short"||ht.state||PHASE.test(ht.c)){predOf[h].ix.push(i);predOf[h].ix.sort((a,b)=>a-b);role[i]="s";if(!/инфинитив/.test(predOf[h].desc))predOf[h].desc=/^глагол/.test(predOf[h].desc)?"составное глагольное сказуемое: глагол + инфинитив":predOf[h].desc.replace(/^составное именное сказуемое/,"составное сказуемое")+" + инфинитив"}});
 if(!Object.keys(predOf).length&&T.some(t=>t.t==="inf"))T.forEach((t,i)=>{if(t.t==="inf"&&!role[i]&&!Object.keys(predOf).length){role[i]="s";predOf[i]={ix:[i],desc:"инфинитив в роли сказуемого"};impersonal=true}});
 if(!Object.keys(predOf).length&&!impersonal){
  const ai=[...T.keys()].reverse().find(i=>T[i].t==="adj"&&!T[i].det&&!T[i].prt&&!(T[i+1]&&T[i+1].t==="noun"&&!T[i].p)&&T.slice(0,i).some(x=>x.t==="noun"&&isNom(x)));
  const subjI=T.findIndex(x=>x.t==="noun"&&isNom(x)&&!x.vocCand);
  const oi=subjI>=0?T.findIndex((x,i)=>i>subjI&&/^(один|одна|одно|одни)$/.test(x.c)&&T[i+1]&&T[i+1].c==="из"):-1;
  if(oi>=0){const ix=[oi,oi+1];let q=oi+2;while(T[q]&&T[q].t==="adj")ix.push(q++);if(T[q]&&T[q].t==="noun"){ix.push(q);T[q].inPrep=1}
   ix.forEach(i=>role[i]="s");predOf[oi]={ix,desc:"составное именное сказуемое с нулевой связкой: «один из …» — неделимое сочетание"};mainV=oi;va=null}
  else if(ai!=null){role[ai]="s";predOf[ai]={ix:[ai],desc:"составное именное сказуемое с нулевой связкой (глагола «быть» в настоящем времени нет): прилагательное в именительном падеже"};mainV=ai;const c=T[ai].c;va=/(ая|яя)$/.test(c)?"f":/(ое|ее)$/.test(c)?"n":/(ые|ие)$/.test(c)?"pl":"m"}
 }
 // предложные группы
 const PREP_CASES={в:"acc prep",во:"acc prep",на:"acc prep",по:"dat prep acc",у:"gen",из:"gen",изо:"gen",от:"gen",ото:"gen",до:"gen",без:"gen",безо:"gen",для:"gen",около:"gen",возле:"gen",после:"gen","из-за":"gen","из-под":"gen",среди:"gen",вокруг:"gen",мимо:"gen",вдоль:"gen",против:"gen",к:"dat",ко:"dat",с:"gen ins acc",со:"gen ins acc",о:"prep acc",об:"prep acc",обо:"prep acc",при:"prep",за:"ins acc",под:"ins acc",подо:"ins acc",над:"ins",надо:"ins",перед:"ins",передо:"ins",между:"ins",через:"acc",сквозь:"acc",про:"acc"};
 T.forEach((t,i)=>{if(t.t!=="prep"||role[i])return;let j=i+1;const inner=[];
  while(T[j]&&(T[j].t==="adj"||T[j].t==="neg"||T[j].t==="num")&&!T[j-1].p){
   // предлог не управляет именительным падежом: прилагательное на -ые/-ая/-ый после косвенных форм начинает новую группу
   if(inner.length&&/(ый|ий|ая|яя|ое|ее|ые|ие)$/.test(T[j].c)&&!/(ый|ий|ая|яя|ое|ее|ые|ие|ую|юю)$/.test(T[inner[inner.length-1]].c))break;
   inner.push(j);j++}
  let forced=false;if(inner.length&&T[j]&&T[j].t==="adj"&&!T[j-1].p){j=inner.pop();forced=true}
  if(!forced&&(!T[j]||T[j-1].p&&j>i+1||!(["noun","pron","pobl","adj?"].includes(T[j].t)||T[j].t==="adv"))){if(inner.length){j=inner.pop()}else return}
  {const ok=PREP_CASES[t.c],h=T[j],h2=T[j+1];
   if(ok&&h&&h.t==="noun"&&h.lx&&!h.lx.some(a=>ok.split(" ").includes(a.c))&&h2&&!h.p&&h2.t==="noun"&&h2.lx&&h2.lx.some(a=>ok.split(" ").includes(a.c))){h.depOf=j+1;h.inPrep=1;j=j+1}}
  const c=T[j].c,soc=(t.c==="с"||t.c==="со")&&(hasCase(T[j],"ins")!=null?hasCase(T[j],"ins"):/(ом|ем|ой|ей|ою|ею|ами|ями|ью|ним|ней|мной|тобой|нами|вами|ними)$/.test(c));
  const spatial=T[j].t==="pobl"&&/^(к|ко|от|ото|у|до|около|возле|мимо)$/.test(t.c);
  const isD=(PREP_D.has(t.c)||soc||T[j].t==="pobl")&&!spatial;
  // предложная группа сразу после существительного из другой предложной группы зависит от него: «в бою (каком?) за столицу»
  const pv=T[i-1];
  if(pv&&!pv.p&&pv.t==="noun"&&pv.inPrep&&!isD&&/^(за|у|из|от|с|со|без|для|против)$/.test(t.c)&&!TIME_N.test(T[j].c)){G("o",[i,j],`«${t.w} ${T[j].w}» зависит от существительного «${pv.w}»: ${pv.w} (какой?) ${t.w} ${T[j].w} → несогласованное определение. Если вопрос задаётся от глагола, это обстоятельство или дополнение — такой ответ тоже засчитывается.`,["b","d"]);inner.forEach(k=>{T[k].head=j});T[j].inPrep=1;return}
  if(spatial){G("b",[i,j],`«${t.w} ${T[j].w}» — куда? где? откуда? → обстоятельство места. Если задать вопрос косвенного падежа (к кому? от кого?), это дополнение — такой ответ тоже засчитывается.`,["d"]);T[j].inPrep=1;return}
  G(isD?"d":"b",[i,j],isD?`«${t.w} ${T[j].w}» — предлог + существительное, отвечает на вопрос косвенного падежа (о ком? о чём? с кем? для чего?) → дополнение`:`«${t.w} ${T[j].w}» — предлог + существительное, отвечает на вопрос где? куда? когда? откуда? → обстоятельство. Бывает и дополнением («лаять на кого?», «думать о чём?»), проверь вопросом`);
  inner.forEach(k=>{T[k].head=j});T[j].inPrep=1;
 });
 // подлежащее
 const pickSubj=skipVoc=>{let best=-1,bs=-99;
 T.forEach((t,i)=>{if(role[i]||t.inPrep||!(t.t==="noun"||t.t==="pron")||skipVoc&&t.vocCand)return;
  if(impersonal&&t.t==="noun"&&(!t.lx||t.lx.some(a=>a.c==="acc")))return;
  let s=agrScore(t,va);
  const isAnd=k=>T[k]&&T[k].t==="conj"&&["и","да","или"].includes(T[k].c);
  if(s>=-1&&s<3&&isNom(t)&&(isAnd(i+1)&&T[i+2]&&isNom(T[i+2])||isAnd(i-1)&&T[i-2]&&isNom(T[i-2])))s=3;
  // Падеж важнее порядка слов: форма, которая может быть только именительным падежом
  // («сын», «мама»; в винительном было бы «сына», «маму»), сильнее формы, совпадающей с винительным («ноутбук»).
  if(t.lx&&t.lx.some(a=>a.c==="nom")&&!t.lx.some(a=>a.c==="acc"))s+=2;
  if(t.rel&&t.lx.some(a=>a.c==="acc"))s-=3;
  if(t.t==="pron")s+=3;if(mainV!=null&&i<mainV)s+=1;if(ADV.has(t.c))s-=5;if(T[i-1]&&T[i-1].t==="noun"&&!T[i-1].p&&!(t.lx&&!t.lx.some(a=>a.c==="gen")))s-=2;
  if(s>bs){bs=s;best=i}});return [best,bs]};
 const need=impersonal?3:mainV!=null&&T[mainV].imp?6:(mainV==null?-99:1);
 let [best,bs]=pickSubj(true);
 if(vocSegs.length){
  // Слово в запятых — подлежащее, а не обращение, если оно согласуется со сказуемым лучше всех остальных
  // («Сын, конечно, сломал ноутбук»). При равенстве («Папа, сын сломал ноутбук») это обращение.
  const [b1,s1]=pickSubj(false),secondPerson=mainV!=null&&(T[mainV].imp||va==="s2");
  if(b1>=0&&T[b1].vocCand&&s1>bs&&s1>=need&&!secondPerson){const sg=vocSegs.find(g=>g.includes(b1));vocSegs.splice(vocSegs.indexOf(sg),1);sg.forEach(i=>{T[i].vocCand=0});[best,bs]=[b1,s1]}
 }
 if(vocSegs.length){
  const asVoc=best>=0&&bs>=need||mainV!=null&&(T[mainV].imp||va==="s2"||va==="pl")||impersonal;
  if(asVoc){vocSegs.filter(sg=>(sg.ext||sg.every(i=>!(T[i].lx&&T[i].lx.some(a=>a.an))&&T[i].t==="noun"?true:T[i].t!=="noun")&&!sg.some(i=>T[i].t==="noun"&&(!T[i].lx||T[i].lx.some(a=>a.an))))&&!(mainV!=null&&(T[mainV].imp||va==="s2"))).forEach(sg=>{vocSegs.splice(vocSegs.indexOf(sg),1);sg.forEach(i=>{T[i].vocCand=0})});
   vocSegs.forEach(sg=>{
    // «Мама, папа и сын пришли»: перечисление перед подлежащим — это однородные подлежащие, а не обращение
    const nx=sg[sg.length-1]+1;
    if(best===nx&&T[best].t==="noun"&&va==="pl"){sg.forEach(i=>{T[i].vocCand=0;T[i].homCand=1});return}
    // причастный оборот рядом с обращением — часть обращения («Вставай, проклятьем заклеймённый, весь мир…»)
    const si=segs.indexOf(sg);[segs[si-1],segs[si+1]].forEach(o=>{if(o&&!vocSegs.includes(o)&&!introSegs.includes(o)&&o.some(i=>T[i].t==="adj"&&T[i].prt)&&o.every(i=>!role[i]&&T[i].t!=="verb"))sg=sg.concat(o).sort((a,b)=>a-b)});
    const w=sg.map(i=>T[i].w).join(" ");
    G("n",sg,`«${w}» — обращение: называет того, к кому обращаются, и выделяется запятыми. Обращение не член предложения, его не подчёркивают (иногда над ним пишут «обр.»).`)});
   if(vocSegs.some(sg=>!role[sg[0]]))[best,bs]=pickSubj(true);}
  else [best,bs]=pickSubj(false);
 }
 if(best>=0&&bs>=need){
  const ix=[best];let k=best;
  for(let j=best-1;j>=0&&T[j].homCand&&T[j].t==="noun"&&/,/.test(T[j].p)&&!role[j];j--)ix.unshift(j);
  for(;;){let x=k,sep=false;
   for(let st=0;st<5&&x<T.length-1;st++){
    if(/,/.test(T[x].p)){sep=true;x++;break}
    const y=T[x+1];if(y.t==="conj"&&["и","или","да"].includes(y.c)){sep=true;x+=2;break}
    if(!(y.t==="adj"||y.t==="num"||y.t==="noun"&&hasCase(y,"gen")===true&&!isNom(y)))break;x++}
   if(!sep)break;
   while(T[x]&&T[x].t==="adj"&&!T[x].p)x++;
   const tn=T[x];
   if(tn&&(tn.t==="noun"||tn.t==="pron")&&!role[x]&&!tn.inPrep&&isNom(tn)&&(va==="pl"||mainV==null||mainV<best)){ix.push(x);k=x}else break}
  const num=T.findIndex(t=>t.t==="num"&&ix.includes(t.head));if(num>=0)ix.unshift(num);
  const ag=mainV!=null&&bs>=4?` и согласуется со сказуемым «${T[mainV].w}»`:"";
  const before=ix.length>1&&mainV!=null&&mainV<best&&va!=="pl"?" Сказуемое стоит перед однородными подлежащими, поэтому может быть в единственном числе.":"";
  impersonal=false;
  const tb=T[best],onlyNom=tb.lx&&!tb.lx.some(a=>a.c==="acc");
  const rival=onlyNom&&T.findIndex((t,k)=>k!==best&&t.t==="noun"&&!t.inPrep&&t.lx&&t.lx.some(a=>a.c==="nom")&&t.lx.some(a=>a.c==="acc"));
  const why=rival>=0&&rival!==false?` Форма «${tb.w}» может быть только именительным падежом${tb.lx.some(a=>a.an)?" (это одушевлённое существительное, в винительном падеже было бы иначе)":""}, а у слова «${T[rival].w}» именительный и винительный падежи совпадают. Порядок слов в русском свободный, поэтому решает падеж, а не место в предложении.`:"";
  const subjQ=tb.t==="pron"?"кто? что?":tb.lx?(tb.lx.some(a=>a.an)?"кто?":"что?"):"кто? что?";
  G("p",ix,`«${Wd(ix)}» — ${ix.length>1?(num>=0?"числительное с существительным, ":"однородные подлежащие, "):""}${tb.t==="pron"?"местоимение":"существительное"} в именительном падеже${ag}. Вопрос: ${subjQ}${before}${why}`);
 }else if(impersonal){notes.push(`Это безличное (односоставное) предложение: подлежащего в нём нет и быть не может. Главный член — сказуемое «${Wd(Object.values(predOf)[0].ix)}».`)}
 else if(mainV!=null&&T[mainV].imp)notes.push(`Это односоставное предложение: сказуемое «${T[mainV].w}» стоит в повелительном наклонении, подлежащего нет.`);
 else if(mainV!=null&&T[mainV].t==="verb"&&(/(ет|ит)ся$/.test(T[mainV].c)||T[mainV].agr==="n"))
  notes.push(`Похоже на безличное предложение: подлежащего нет, главный член — сказуемое «${T[mainV].w}». Если подлежащее всё же есть, программа его не узнала.`);
 else if(false&&!T.some(t=>t.t==="noun"&&!t.inPrep&&isNom(t)))notes.push(`Похоже на безличное предложение: подлежащего нет, главный член — сказуемое «${T[mainV].w}». Если подлежащее всё же есть, программа его не узнала.`);
 else if(mainV!=null)warn.push("Не нашёл подлежащее. Возможно, это односоставное предложение (например, «Темнеет.» или «Читаю книгу.») — проверь сам.");
 // «Москва — столица»
 if(!Object.keys(predOf).length){const pi=role.indexOf("p");if(pi>=0&&/[—–-]/.test(T[pi].p)){const n=T.findIndex((t,i)=>i>pi&&t.t==="noun"&&!role[i]);if(n>=0){role[n]="s";predOf[n]={ix:[n],desc:"именное сказуемое после тире"}}}
  const pureNP=T.every(x=>["adj","noun","num","part"].includes(x.t)||x.t==="conj");
  if(!Object.keys(predOf).length&&pureNP&&role.includes("p"))notes.push(`Это назывное (односоставное) предложение: главный член — подлежащее «${T[role.indexOf("p")].w}», оно называет предмет или явление.`);
  else if(!Object.keys(predOf).length)warn.push("Не нашёл сказуемое. Если в предложении есть глагол, программа его не узнала — проверь сам.")}
 Object.values(predOf).forEach(({ix,desc})=>groups.push(["s",ix,`«${Wd(ix)}» — ${desc}. Отвечает на вопрос что делает? что сделал? каков? каково?`]));
 // остальные члены
 T.forEach((t,i)=>{if(role[i])return;
  if(t.t==="num"){return;const h=t.head;if(h!=null&&role[h]){const g=groups.find(g=>g[1].includes(h));if(g){g[1].unshift(i);g[1].sort((a,b)=>a-b);role[i]=g[0]}}return}
  if(t.t==="adj"){let h=t.head!=null?t.head:-1;if(h<0){for(let k=i+1;k<T.length;k++){if(T[k].t==="noun"||T[k].t==="pron"){h=k;break}if(T[k].t!=="adj")break}}if(h<0)for(let k=i-1;k>=0;k--)if(T[k].t==="noun"){h=k;break}
   G("o",[i],`«${t.w}» — ${t.det?"местоимение":t.prt?"причастие":"прилагательное"}, отвечает на вопрос какой? ${t.det?"чей? ":""}${h>=0?`и относится к слову «${T[h].w}»`:""} → определение`);return}
  if(t.t==="grnd"){G("b",[i],`«${t.w}» — деепричастие, отвечает на вопрос что делая? что сделав? → обстоятельство. Если при нём есть зависимые слова, это деепричастный оборот (такие обороты программа пока не выделяет)`);return}
  if(t.t==="short"&&verbs.some(v=>!T[v].link)){G("o",[i],`«${t.w}» — обособленный уточняющий член: поясняет подлежащее (кто именно?), выделяется запятой. В школе такие слова подчёркивают как приложение (волнистой); как подлежащее — тоже засчитывается.`,["p"]);return}
  if(t.t==="adv"||t.t==="short"){G("b",[i],MEASURE.has(t.c)?`«${t.w}» — наречие меры и степени (насколько? в какой степени?) → обстоятельство`:`«${t.w}» — наречие, отвечает на вопрос как? когда? где? → обстоятельство`);return}
  if(t.t==="noun"&&!t.lx&&/о$/.test(t.c)&&verbs.some(v=>Math.abs(v-i)===1)&&!(T[i+1]&&T[i+1].t==="noun")){G("b",[i],`«${t.w}» — похоже на наречие на -о рядом с глаголом → обстоятельство (если это существительное, будет дополнением)`);return}
  if(t.t==="inf"){const mv=verbs.filter(v=>v<i&&MOTION.test(T[v].c)).pop();if(mv!=null){G("b",[i],`${T[mv].w} (зачем?) ${t.w} — инфинитив цели после глагола движения → обстоятельство цели. Составного сказуемого здесь нет: глагол «${T[mv].w}» имеет полный смысл и без инфинитива. В некоторых пособиях такой инфинитив включают в сказуемое — этот ответ тоже засчитывается.`,["s"]);return}}
  // существительное в родительном падеже сразу после другого существительного — несогласованное определение («птицы (каких?) событий»)
  if(t.depOf!=null){G("o",[i],`${T[t.depOf].w} (чего? какой?) ${t.w} — несогласованное определение; порядок слов обратный, как в стихах: «${T[t.depOf].w} ${t.w}». Дополнение тоже засчитывается.`,["d"]);return}
  {let k=i-1;const mids=[];while(k>=0&&!T[k].p&&(T[k].t==="adj"||T[k].t==="num")){mids.push(T[k]);k--}
   const genAdj=mids.length&&mids.every(m=>m.t==="num"||/(ого|его|ой|ей|ых|их)$/.test(m.c));
   if(mids.length&&k>=0&&T[k].t==="noun"&&!T[k].p&&hasCase(t,"gen")&&(genAdj||!hasCase(t,"acc"))){G("o",[i],`${T[k].w} (чего? какой?) ${t.w} — существительное в родительном падеже при другом существительном → несогласованное определение. Если вопрос задаётся от глагола (кого? чего?), это дополнение — такой ответ тоже засчитывается.`,["d"]);return}}
  if(t.t==="noun"&&T[i-1]&&T[i-1].t==="noun"&&!T[i-1].p&&hasCase(t,"gen")&&!(hasCase(t,"acc")&&T[i-2]&&T[i-2].t==="verb")){G("o",[i],`${T[i-1].w} (чей? какой?) ${t.w} — существительное в родительном падеже при другом существительном → несогласованное определение. Если вопрос задаётся от глагола (кого? чего?), это дополнение — такой ответ тоже засчитывается.`,["d"]);return}
  if(t.t==="noun"||t.t==="pobl"||t.t==="pron"||t.t==="inf"){
   const after=T[i-1]&&T[i-1].t==="noun"&&!T[i-1].p&&t.t==="noun";
   const QS={acc:a=>a.an?"кого?":"что?",gen:a=>a.an?"кого?":"чего?",dat:a=>a.an?"кому?":"чему?",ins:a=>a.an?"кем?":"чем?",prep:a=>a.an?"о ком?":"о чём?"};
   const CN={acc:"винительном",gen:"родительном",dat:"дательном",ins:"творительном",prep:"предложном"};
   const an=t.lx?t.lx.filter(a=>QS[a.c]):[];
   const qs=[...new Set(an.map(a=>QS[a.c](a)))],cn=[...new Set(an.map(a=>CN[a.c]))];
   const vw=mainV!=null&&T[mainV]?T[mainV].w+" ":"";
   const inanAcc=t.lx&&t.lx.some(a=>a.c==="acc"&&!a.an)&&t.lx.some(a=>a.c==="nom")?" У неодушевлённых существительных винительный падеж совпадает с именительным, поэтому подлежащим это слово быть не может, если подлежащее уже есть.":"";
   const caseTxt=cn.length?`в ${cn.join(" или ")} падеже`:"в косвенном падеже";
   G("d",[i],(qs.length?`${vw}(${qs.join(" / ")}) ${t.w} — `:`«${t.w}» — `)+`${t.t==="inf"?"инфинитив":t.t==="noun"?"существительное":"местоимение"} ${caseTxt} → дополнение.${inanAcc}`+(after?`. Стоит после слова «${T[i-1].w}» — если подходит вопрос какой? чей?, это несогласованное определение`:""));return}
 });
 // причастный / деепричастный оборот в запятых — один член предложения, подчёркивается целиком
 if(segs.length>1)segs.forEach(sg=>{
  const hd=sg.find(i=>T[i].t==="grnd"||T[i].t==="adj"&&T[i].prt);
  if(hd==null||sg.length<2||sg.some(i=>role[i]==="s"||role[i]==="p"||role[i]==="n"))return;
  const isG=T[hd].t==="grnd",ix=sg.filter(i=>T[i].t!=="conj");
  for(let k=groups.length-1;k>=0;k--){groups[k][1]=groups[k][1].filter(i=>!ix.includes(i));if(!groups[k][1].length)groups.splice(k,1)}
  let h=-1;if(!isG){for(let k=sg[0]-1;k>=0;k--)if(T[k].t==="noun"||T[k].t==="pron"){h=k;break}}
  const w=ix.map(i=>T[i].w).join(" ");
  G(isG?"b":"o",ix,isG?`«${w}» — деепричастный оборот: деепричастие с зависимыми словами. Весь оборот — один член предложения, обстоятельство (что делая? что сделав?), и подчёркивается целиком.`:`«${w}» — причастный оборот: причастие с зависимыми словами. Весь оборот — один член предложения, определение${h>=0?` к слову «${T[h].w}»`:""} (какой?), и подчёркивается целиком.`);
  T[hd].oborot=1;
 });
 T.forEach((t,i)=>{if(t.t!=="num"||role[i])return;const h=t.head!=null?t.head:(T[i+1]&&!t.p&&T[i+1].t==="noun"?i+1:null);if(h==null||!role[h])return;
  const g=groups.find(g=>g[1].includes(h));if(g){g[1].push(i);g[1].sort((a,b)=>a-b);role[i]=g[0]}});
 introSegs.forEach(sg=>G("n",sg,`«${sg.map(i=>T[i].w).join(" ")}» — вводное слово: выражает отношение говорящего (уверенность, порядок мыслей, источник) и выделяется запятыми. Вводные слова не члены предложения, их не подчёркивают.`));
 const sideSeg=new Set([...introSegs,...vocSegs.filter(sg=>role[sg[0]]==="n")].flatMap(sg=>[sg[sg.length-1],sg[0]-1]));
 // запятые между однородными членами тоже не делают предложение сложным
 groups.forEach(([,ix])=>{for(let k=Math.min(...ix);k<Math.max(...ix);k++)sideSeg.add(k)});
 if(!part&&T.length>12||!part&&T.some((t,i)=>i<T.length-1&&/[,;:]/.test(t.p)&&!sideSeg.has(i))||verbs.length>1&&T.some(t=>t.t==="conj"&&t.c!=="и"))warn.push("Похоже на сложное или осложнённое предложение: программа рассчитана на простые предложения, проверь результат особенно внимательно.");
 const w=T.map(t=>t.w),pun=T.map(t=>t.p.replace(/[—–]/g," —"));
 const types=T.map(t=>({t:t.t,c:t.c,prt:t.prt,det:t.det,state:t.state,rel:t.rel,lx:t.lx}));
 return{w,pun,g:groups,warn,notes,types};
}

/* ---------- сложное предложение ---------- */
const COORD=L("и а но или да однако зато либо");
const CONNADV=L("поэтому оттого потом затем тогда также тоже");
const SUBORD=L("что чтобы потому так если когда хотя пока где куда откуда почему зачем чей кто как ибо будто словно");
const isIntroWords=ws=>INTRO.some(ph=>ph.length===ws.length&&ph.every((w,k)=>w===ws[k]));
// Делит предложение на части: у каждой своя грамматическая основа.
// Отрезки без сказуемого (обращения, вводные слова, однородные члены, обороты) присоединяются к соседней части.
function splitClauses(T){
 const C=T.map(t=>Object.assign({c:t.c,w:t.w,p:t.p},cls(t.c)));
 const segs=[];let cur=[];
 C.forEach((t,i)=>{cur.push(i);if(i<C.length-1&&/[,;:—–]/.test(t.p)){segs.push(cur);cur=[]}});
 if(cur.length)segs.push(cur);
 const all=[{ix:C.map((_,i)=>i)}];
 if(segs.length<2)return all;
 // «тускло звёзды мерцают»: при втором глаголе в отрезке слово-омоним наречия и глагола — наречие
 segs.forEach(sg=>{const vs=sg.filter(i=>C[i].t==="verb"&&!C[i].link);if(vs.length>1)vs.forEach(i=>{if(C[i].altD&&sg.filter(j=>C[j].t==="verb").length>1)C[i].t="adv"})});
 const isPred=t=>t.t==="verb"||t.t==="short"||t.state;
 const fvAgr=ix=>{const v=ix.map(i=>C[i]).find(t=>t.t==="verb"&&t.agr);return v?v.agr:null};
 const info=segs.map(sg=>{
  const ts=sg.map(i=>C[i]),f=ts[0],s2=ts[1];
  const intro=isIntroWords(ts.map(t=>t.c));
  const startsSub=SUBORD.has(f.c)&&f.c!=="так"||f.c==="так"&&s2&&s2.c==="как"||!!f.rel||f.t==="prep"&&s2&&!!s2.rel||ts.some(t=>t.c==="ли");
  const vi=ts.findIndex(t=>t.t!=="neg");
  const verbInitial=vi>=0&&ts[vi].t==="verb"&&!ts[vi].link;
  // «…, но забыл меня»: после сочинительного союза сразу глагол — возможно, однородное сказуемое
  const vc=ts.findIndex((t,k)=>k>0&&t.t!=="neg");
  const coordVerb=COORD.has(f.c)&&vc>0&&ts[vc].t==="verb"&&!ts[vc].link;
  const va=fvAgr(sg);
  const strongNom=ts.some(t=>t.t==="pron"&&t.c!=="кто"&&agrScore(t,va)>=3||t.t==="noun"&&t.lx&&t.lx.some(a=>a.c==="nom")&&!t.lx.some(a=>a.c==="acc")&&agrScore(t,va)>=3);
  const weakNom=ts.some(t=>t.t==="noun"&&agrScore(t,va)>=3);
  const shortOnly=ts.every(t=>t.t==="short"||t.t==="conj"||t.t==="noun"&&(DICT.get(t.c)||[]).some(a=>a.p==="S"));
  const adjPred=ts.every(t=>["adj","adj?","neg","adv"].includes(t.t))&&ts.some(t=>(t.t==="adj"||t.t==="adj?")&&!t.det);
  const nomNoun=ts.some(t=>t.t==="noun"&&(t.lx?t.lx.some(a=>a.c==="nom"):!OBL.test(t.c)));
  const pureNP=ts.every(t=>["adj","adj?","noun"].includes(t.t));
  const inan=!ts.some(t=>t.t==="noun"&&t.lx&&t.lx.some(a=>a.an));
  return{sg,adjPred,coordVerb,nomNoun,pureNP,inan,intro,hasPred:!intro&&ts.some(isPred)&&!(shortOnly&&sg[0]>0),startsSub,startsCoord:COORD.has(f.c),verbInitial,va,strongNom,weakNom};
 });
 {let carry=false;segs.forEach((sg,k)=>{info[k].semiAfter=carry;if(!info[k].intro)carry=false;if(/;/.test(C[sg[sg.length-1]].p))carry=true})}
 const anyImp=C.some(t=>t.t==="verb"&&t.tense==="imp");
 const cl=[];let pending=[];
 info.forEach(s=>{
  const last=cl[cl.length-1];
  // после «;» начинается новая часть, даже без глагола: «…; это произведение — одно из лучших»
  if(!s.hasPred&&s.semiAfter&&s.nomNoun&&last&&last.pred){const mv=pending.filter(p=>p.semiAfter).flatMap(p=>p.sg);last.ix=last.ix.filter(i=>!mv.includes(i));cl.push({ix:[...mv,...s.sg],pred:true,sub:false,coord:false});pending=[];return}
  // назывная часть в начале: «Тёмная ночь, только пули свистят по степи…»
  const nxt=info[info.indexOf(s)+1];
  if(!last&&!s.hasPred&&!s.intro&&s.pureNP&&s.nomNoun&&s.inan&&!anyImp&&nxt&&nxt.hasPred&&!nxt.startsSub&&(nxt.strongNom||nxt.weakNom)){cl.push({ix:[...s.sg],pred:true,sub:false,coord:false});return}
  if(!s.hasPred&&last&&last.pred)pending.push(s);
  if(!s.hasPred&&s.adjPred&&last&&last.sub){const w0=[...cl].reverse().find(c=>!c.pred&&!c.sub);if(w0){w0.ix.push(...s.sg);w0.pred=true;return}}
  if(!s.hasPred){if(last)last.ix.push(...s.sg);else cl.push({ix:[...s.sg],pred:false,sub:false,coord:false});return}
  if(s.startsSub){cl.push({ix:[...s.sg],pred:true,sub:true,coord:false});pending=[];return}
  if(last&&!last.pred&&!last.sub){last.ix.push(...s.sg);last.pred=true;return}
  // главная часть, разорванная придаточным: «Дом, который построил Джек, стоит на холме»
  const waiting=[...cl].reverse().find(c=>!c.pred&&!c.sub);
  if(waiting&&s.verbInitial&&!s.startsCoord){waiting.ix.push(...s.sg);waiting.pred=true;return}
  // однородные сказуемые: «Он пришёл, увидел, победил», «ждёт фонарь красотку, но забыл меня»
  if(last&&s.coordVerb&&!last.sub&&!s.strongNom&&!s.weakNom){last.ix.push(...s.sg);return}
  if(last&&s.verbInitial&&!s.startsCoord){const pa=fvAgr(last.ix);if(!(s.strongNom||s.weakNom&&s.va!==pa)){last.ix.push(...s.sg);return}}
  // у новой части нет своего подлежащего, а оно стоит в отрезках перед ней: переносим их в новую часть
  // (обращение сразу после повелительного глагола остаётся в первой части)
  let moved=[];
  if(last&&last.pred&&!s.strongNom&&!s.weakNom&&!s.startsCoord){
   const lastImp=last.ix.some(i=>C[i].t==="verb"&&C[i].tense==="imp");
   const from=pending.findIndex(p=>p.nomNoun&&!(p.pureNP&&lastImp));
   if(from>=0){moved=pending.slice(from).flatMap(p=>p.sg);last.ix=last.ix.filter(i=>!moved.includes(i))}
  }
  cl.push({ix:[...moved,...s.sg],pred:true,sub:false,coord:s.startsCoord});pending=[];
 });
 // часть без сказуемого присоединяем к соседней
 for(let k=cl.length-1;k>=0;k--)if(!cl[k].pred&&cl.length>1){const to=cl[k-1]||cl[k+1];to.ix.push(...cl[k].ix);cl.splice(k,1)}
 cl.forEach(c=>c.ix.sort((a,b)=>a-b));
 return cl.length>1?cl:all;
}
function analyze(text){
 const T=tokenize(text);if(!T)return null;
 const parts=splitClauses(T);
 if(parts.length<2){
  const r=analyzeT(T,false),k=r.warn.findIndex(x=>/^Похоже на сложное/.test(x));
  if(k>=0){const has=t=>T.some(t);
   const what=[...new Set(r.g.filter(g=>/оборот:/.test(g[2])).map(g=>(/(причастный|деепричастный) оборот/.exec(g[2])||[""])[0]).filter(Boolean))].map(x=>x+" (выделен целиком)");
   if(r.g.filter(g=>g[0]==="s").length>1)what.push("однородные сказуемые");
   if(r.g.some(g=>g[0]==="p"&&g[1].length>1&&/однородные/.test(g[2])))what.push("однородные подлежащие");
   if(r.g.some(g=>g[0]==="n"&&/обращение/.test(g[2])))what.push("обращение");
   if(r.g.some(g=>g[0]==="n"&&/вводное/.test(g[2])))what.push("вводное слово");
   r.warn.splice(k,1);
   r.notes.push(`Предложение простое (одна грамматическая основа), но осложнённое${what.length?": "+what.join(", "):" однородными или обособленными членами"}.`)}
  return r}
 const w=T.map(t=>t.w),pun=T.map(t=>t.p.replace(/[—–]/g," —")),g=[],warn=[],notes=[],types=[];
 parts.forEach((cl,k)=>{
  const r=analyzeT(cl.ix.map(i=>({w:T[i].w,c:T[i].c,p:T[i].p})),true);
  r.g.forEach(([role,ix,ex,alt])=>g.push(alt?[role,ix.map(j=>cl.ix[j]),ex,alt]:[role,ix.map(j=>cl.ix[j]),ex]));
  r.types.forEach((ty,j)=>{types[cl.ix[j]]=ty});
  r.notes.forEach(n=>notes.push(`Часть ${k+1}: ${n}`));r.warn.forEach(x=>warn.push(`Часть ${k+1}: ${x}`));
 });
 // союзы на границах частей — не члены предложения
 const setN=(ix,x)=>{g.forEach(gr=>{gr[1]=gr[1].filter(i=>!ix.includes(i))});for(let k=g.length-1;k>=0;k--)if(!g[k][1].length)g.splice(k,1);g.push(["n",ix,x])};
 const conn=[];
 parts.forEach((cl,k)=>{
  const i=cl.ix[0],t=T[i],t2=T[cl.ix[1]],c=t.c;
  if(k>0&&COORD.has(c)&&!cl.sub){setN([i],`«${t.w}» — сочинительный союз: соединяет равноправные части сложного предложения. Союз не член предложения, его не подчёркивают.`);conn.push(["coord",t.w])}
  else if(cl.sub&&(c==="потому"&&t2&&t2.c==="что"||c==="так"&&t2&&t2.c==="как")){setN([i,cl.ix[1]],`«${t.w} ${t2.w}» — составной подчинительный союз: присоединяет придаточную часть. Не член предложения.`);conn.push(["sub",t.w+" "+t2.w])}
  else if(cl.sub&&!CONJ.has(c)&&cl.ix.some(j=>T[j].c==="ли")){const li=cl.ix.find(j=>T[j].c==="ли");setN([li],"«ли» — частица в роли союза: присоединяет придаточную часть («не знаю, придёт ли он»). Не член предложения.");conn.push(["sub","ли"])}
  else if(k>0&&!cl.sub&&CONNADV.has(c)){g.forEach(gr=>{if(gr[1].includes(i))gr[2]=gr[2].replace(/\.?$/,".")+` Здесь «${t.w}» ещё и связывает части сложного предложения, но, в отличие от союза, остаётся членом предложения.`});conn.push(["adv",t.w])}
  else if(cl.sub&&CONJ.has(c)){setN([i],`«${t.w}» — подчинительный союз: присоединяет придаточную часть к главной. Союз не член предложения, его не подчёркивают.`);conn.push(["sub",t.w])}
  else if(cl.sub){const ri=cl.ix.find(j=>T[j].c===c||T[j].rel);const rw=T[ri]?T[ri].w:t.w;g.forEach(gr=>{if(gr[1].includes(ri))gr[2]=gr[2].replace(/\.?$/,".")+` «${rw}» здесь — союзное слово: оно присоединяет придаточную часть и при этом само является членом предложения.`});conn.push(["sub",rw])}
  else if(k>0){conn.push([parts[k-1].sub&&parts[k-1].ix[0]<cl.ix[0]?"after":"bsp",""])}
 });
 // схема: главные части в [ ], придаточные в ( )
 const span=parts.map(c=>[c.ix[0],c.ix[c.ix.length-1]]);
 let sch="";
 T.forEach((t,i)=>{
  parts.map((c,k)=>k).filter(k=>span[k][0]===i).sort((a,b)=>(span[b][1]-span[b][0])-(span[a][1]-span[a][0])).forEach(k=>{
   const c=parts[k];
   if(c.sub&&!CONJ.has(T[c.ix[0]].c)&&!T[c.ix[0]].rel&&c.ix.some(j=>T[j].c==="ли"))sch+=" (… ли …";
   else if(c.sub)sch+=` (${T[c.ix[0]].w.toLowerCase()}${T[c.ix[0]].c==="потому"||T[c.ix[0]].c==="так"||T[c.ix[0]].t==="prep"?" "+T[c.ix[1]].w:""} …`;
   else if(k>0&&COORD.has(T[c.ix[0]].c))sch+=` ${T[c.ix[0]].w.toLowerCase()} [ …`;
   else if(k>0&&CONNADV.has(T[c.ix[0]].c))sch+=` [${T[c.ix[0]].w.toLowerCase()} …`;
   else sch+=" [ …";
  });
  parts.map((c,k)=>k).filter(k=>span[k][1]===i).sort((a,b)=>(span[a][1]-span[a][0])-(span[b][1]-span[b][0])).forEach(k=>{sch+=parts[k].sub?" )":" ]"});
  const pm=(t.p.match(/[,;:—–!?.…]+/)||[""])[0];if(pm)sch+=pm.replace(/[—–]/," —");
 });
 sch=sch.replace(/… \]/g,"…]").replace(/… \)/g,"…)").replace(/\[ … \]/g,"[ ]").replace(/\( ?([^()…]*?) … \)/g,"($1 …)").replace(/\s+([,;:.!?])/g,"$1").replace(/(,\s*)+(?=[\]\)])/g,"").replace(/,(\s*,)+/g,",").trim();
 const kinds=new Set(conn.map(x=>x[0]).filter(x=>x!=="after"));
 const hasSub=kinds.has("sub"),hasCo=kinds.has("coord"),hasB=kinds.has("bsp"),advW=conn.filter(x=>x[0]==="adv").map(x=>x[1]);
 const type=hasSub&&(hasCo||hasB)||hasCo&&hasB?"сложное предложение с разными видами связи":hasSub?"сложноподчинённое предложение":hasCo?"сложносочинённое предложение":advW.length?`сложное предложение, части которого связаны наречием «${advW[0].toLowerCase()}» (вид связи в таких предложениях учебники определяют по-разному — сверься со своим)`:"бессоюзное сложное предложение";
 const lines=parts.map((c,k)=>`${k+1}) ${c.sub?"придаточная":"главная/независимая"}: «${c.ix.map(i=>T[i].w).join(" ")}»`);
 notes.unshift(`Это ${type}: ${parts.length} ${parts.length<5?"части":"частей"}, у каждой своя грамматическая основа. Схема: ${sch}`,...lines);
 const ctype=hasSub&&(hasCo||hasB)||hasCo&&hasB?["raz"]:hasSub?["spp"]:hasCo?["ssp"]:advW.length?["ssp","bsp"]:["bsp"];
 return{w,pun,g,warn,notes,types,meta:{complex:true,ctype}};
}

/* ---------- подробный разбор: виды членов предложения и характеристика ---------- */
// Каждый вид — список допустимых ответов (первый — основной). null — программа не уверена и примет любой ответ.
const KIND_NAMES={pgs:"ПГС",sgs:"СГС",sis:"СИС",mesta:"места",vremeni:"времени",obraza:"образа действия",mery:"меры и степени",prichiny:"причины",celi:"цели",usloviya:"условия",ustupki:"уступки",sogl:"согласованное",nesogl:"несогласованное",pril:"приложение",kach:"качественное",otn:"относительное",prit:"притяжательное",pryam:"прямое",kosv:"косвенное",soyuz:"союз",predlog:"предлог",chastica:"частица",obr:"обращение",vvodn:"вводное слово",mezhd:"междометие",povest:"повествовательное",vopros:"вопросительное",pobud:"побудительное",voskl:"восклицательное",nevoskl:"невосклицательное",prost:"простое",slozh:"сложное",dvu:"двусоставное",odno:"односоставное",rasp:"распространённое",nerasp:"нераспространённое",osl:"осложнённое",neosl:"неосложнённое",ssp:"сложносочинённое",spp:"сложноподчинённое",bsp:"бессоюзное",raz:"с разными видами связи"};
Object.assign(KIND_NAMES,{sushch:"существительное",prilag:"прилагательное",chisl:"числительное",mest:"местоимение",glag:"глагол",prich:"причастие",deepr:"деепричастие",narech:"наречие",sost:"слово категории состояния"});
const KINDS_OF={pos:["sushch","prilag","chisl","mest","glag","prich","deepr","narech","sost","predlog","soyuz","chastica","mezhd"],s:["pgs","sgs","sis"],b:["mesta","vremeni","obraza","mery","prichiny","celi","usloviya","ustupki"],o:["sogl","nesogl","pril"],d:["pryam","kosv"],n:["soyuz","predlog","chastica","obr","vvodn","mezhd"],adj:["kach","otn","prit"]};
const KIND_WHY={pgs:"простое глагольное: один глагол в любой форме (в том числе «будет читать»)",sgs:"составное глагольное: вспомогательный глагол или слово «рад, должен, нужно» + инфинитив",sis:"составное именное: связка (быть, стать, являться — может быть пропущена) + именная часть",
 mesta:"отвечает на вопрос где? куда? откуда?",vremeni:"отвечает на вопрос когда? как долго? как часто?",obraza:"отвечает на вопрос как? каким образом?",mery:"отвечает на вопрос насколько? в какой степени?",prichiny:"отвечает на вопрос почему? отчего?",celi:"отвечает на вопрос зачем? с какой целью?",usloviya:"отвечает на вопрос при каком условии?",ustupki:"отвечает на вопрос несмотря на что?",
 sogl:"согласуется с определяемым словом в роде, числе и падеже",nesogl:"не согласуется: существительное в косвенном падеже или сочетание с предлогом",pril:"определение-существительное, даёт предмету другое название",
 kach:"признак может проявляться в большей или меньшей степени: можно сказать «очень …» или «… -ее»",otn:"признак через отношение к предмету, материалу, месту, времени: деревянный — из дерева, летний — летом",prit:"принадлежность лицу или животному, отвечает на вопрос чей?: мамин, лисий",
 pryam:"винительный падеж без предлога (или родительный при отрицании): действие прямо переходит на предмет",kosv:"любой другой падеж или сочетание с предлогом",
 soyuz:"служебное слово, соединяет однородные члены или части сложного предложения",predlog:"служебное слово, подчёркивается вместе со своим словом",chastica:"служебное слово, придаёт оттенок значения",obr:"называет того, к кому обращаются, выделяется запятыми",vvodn:"выражает отношение говорящего, выделяется запятыми, его можно убрать",mezhd:"выражает чувство или побуждение: ах, ой, эй"};
const TIME_N=/^(утр|дн|ден|вечер|ноч|недел|месяц|год|час|минут|секунд|понедельник|вторник|сред[уые]|четверг|пятниц|суббот|воскресень|зим|лет[оау]|весн|осен|перемен|урок|каникул|праздник|рассвет|закат|полд|полноч|сутк|врем)/;
const ADV_T=L("утром днем вечером ночью летом зимой весной осенью сегодня вчера завтра всегда часто редко иногда никогда долго давно недавно скоро рано поздно сейчас теперь потом тогда снова опять уже еще сначала затем вскоре ежедневно наконец сразу когда");
const ADV_P=L("здесь там тут туда сюда оттуда отсюда домой дома далеко близко везде всюду нигде наверху внизу впереди сзади вверх вниз справа слева рядом вокруг кругом вперед назад где куда откуда");
const ADV_M=L("очень немного совсем слишком чуть почти едва весьма довольно крайне совершенно чересчур дважды трижды много мало вдвое втрое");
const ADV_C=L("поэтому оттого потому сгоряча спросонья почему");
const ADV_G=L("нарочно специально назло зачем");
const PREP_B={в:"mesta",во:"mesta",на:"mesta",у:"mesta",около:"mesta",возле:"mesta",под:"mesta",подо:"mesta",над:"mesta",за:"mesta",перед:"mesta",между:"mesta",среди:"mesta",вдоль:"mesta",по:"mesta",к:"mesta",ко:"mesta",из:"mesta",от:"mesta",с:"mesta",со:"mesta",мимо:"mesta",вокруг:"mesta",сквозь:"mesta",через:"mesta",до:"mesta",после:"vremeni","из-за":"prichiny","из-под":"mesta",благодаря:"prichiny",для:"celi",без:"obraza",при:"usloviya",против:"mesta"};
const POBL_ACC=L("меня тебя его ее нас вас их себя него нее них кого");
const qKind=ex=>{
 const m=/\((где|куда|откуда|когда|сколько времени|как часто|как долго|как|насколько|почему|отчего|зачем)\?\)/.exec(ex);
 if(m)return {где:"mesta",куда:"mesta",откуда:"mesta",когда:"vremeni","сколько времени":"vremeni","как часто":"vremeni","как долго":"vremeni",как:"obraza",насколько:"mery",почему:"prichiny",отчего:"prichiny",зачем:"celi"}[m[1]];
 const w=/обстоятельств\S* (места|времени|образа действия|меры|причины|цели|условия|уступки)/.exec(ex);
 return w?{места:"mesta",времени:"vremeni","образа действия":"obraza",меры:"mery",причины:"prichiny",цели:"celi",условия:"usloviya",уступки:"ustupki"}[w[1]]:null;
};
const ORD=/^(перв|втор|трет|четверт|пят|шест|седьм|восьм|девят|десят)(ый|ой|ий|ая|ое|ые|ого|ому|ым|ом|ую|ых|ыми|ья|ье|ьи|ьего|ьему|ьим|ьем|ьей|ью|ьих|ьими)$/;
// Часть речи слова (список допустимых ответов) по его типу после разбора.
function posOf(t){
 const c=t.c,lx=DICT.get(c)||[];
 switch(t.t){
  case "prep":return["predlog"];
  case "conj":return c==="что"?["soyuz","mest"]:c==="как"||c==="когда"?["soyuz","narech"]:["soyuz"];
  case "part":return c==="нет"?["chastica","sost"]:["chastica"];
  case "neg":return["chastica"];
  case "pron":case "pobl":case "poss":return["mest"];
  case "num":return["chisl"];
  case "verb":case "inf":return["glag"];
  case "grnd":return["deepr"];
  case "short":return/^(рад|рада|рады|должен|должна|должно|должны)$/.test(c)?["prilag"]:["prilag","prich"];
  case "intro":return null; // у вводных слов часть речи в школьном разборе обычно не подписывают
  case "adj":case "adj?":
   if(t.det||t.rel)return["mest"];if(t.prt)return["prich"];if(ORD.test(c))return["chisl","prilag"];
   return t.t==="adj?"?["prilag","sushch"]:["prilag"];
  case "adv":return t.state?["sost","narech"]:["narech"];
  case "noun":
   if(t.det||t.rel)return["mest"];
   if(lx.some(a=>a.p==="I")&&!lx.some(a=>a.p==="N"))return["mezhd"];
   return["sushch"];
 }
 return null;
}
function detail(item){
 const T=item.w.map(w=>{const c=w.toLowerCase().replace(/ё/g,"е");return Object.assign({w,c},cls(c))});
 const neg=T.some(t=>t.t==="neg");
 const groups=item.g.map(([role,ix,ex])=>{
  const ts=ix.map(i=>T[i]);let kind=null,adj=null;
  if(role==="s"){
   kind=/кратк\S* прилагательн[^.]*инфинитив|категории состояния[^.]*инфинитив/.test(ex)?["sgs"]:/простое глагольное/.test(ex)?["pgs"]:/составное глагольное/.test(ex)?["sgs"]:/составное именное|нулевой связкой|категории состояния|краткое прилагательное|именное сказуемое/.test(ex)?["sis"]:ts.some(t=>t.t==="inf")&&ts.length>1&&!ts.some(t=>/^буд/.test(t.c))?["sgs"]:ts.length>1&&ts.some(t=>t.link)?["sis"]:["pgs"];
  }else if(role==="b"){
   const q=qKind(ex);
   if(q)kind=[q];
   else if(/деепричастн/.test(ex)||ts.some(t=>t.t==="grnd"))kind=["obraza","vremeni","prichiny","usloviya","ustupki"];
   else if(/инфинитив цели/.test(ex)||ts.length===1&&ts[0].t==="inf")kind=["celi"];
   else if(ts.length===1){const c=ts[0].c;kind=ADV_T.has(c)||TIME_N.test(c)&&ts[0].t==="noun"?["vremeni"]:ADV_P.has(c)?["mesta"]:ADV_M.has(c)?["mery"]:ADV_C.has(c)?["prichiny"]:ADV_G.has(c)?["celi"]:ts[0].t==="adv"?["obraza"]:null}
   else{const pr=ts.find(t=>t.t==="prep"),n=ts.filter(t=>t.t!=="prep"&&t.t!=="adj").pop();
    kind=n&&TIME_N.test(n.c)?["vremeni"]:pr&&PREP_B[pr.c]?[PREP_B[pr.c]]:null}
  }else if(role==="o"){
   if(/приложени/.test(ex))kind=["pril"];
   else if(ts.some(t=>t.t==="prep")||ts.length===1&&ts[0].t==="noun"&&!isNom(ts[0])||/несогласованн/.test(ex)&&!/если подходит/.test(ex))kind=["nesogl"];
   else if(ts.length===1&&ts[0].t==="noun"&&isNom(ts[0]))kind=["pril","sogl"];
   else kind=["sogl"];
   if(ts.length===1&&(ts[0].t==="adj"||ts[0].t==="adj?")&&!ts[0].det&&!ts[0].prt){
    const lx=DICT.get(ts[0].c),a=lx&&lx.find(x=>x.p==="A"&&x.kind);
    // словарь отмечает качественными и прилагательные с переносным значением («кирпичный цвет»), а в прямом («кирпичный дом») они относительные
    const relSuf=/(ичн|янн|ян|енн|чат)(ый|ий|ая|яя|ое|ее|ые|ие|ого|его|ому|ему|ым|им|ом|ем|ую|юю|ых|их|ыми|ими|ой|ей)$/.test(ts[0].c);
    adj=a&&a.kind==="kach"&&relSuf?["otn","kach"]:a?[a.kind]:!lx&&relSuf?["otn","kach"]:/^[а-я]+(ин|ов|ев)(а|о|ы|у|ой|ым|ом|ых|ыми)?$/.test(ts[0].c)&&!/(нн|инн)/.test(ts[0].c)?["prit"]:null;
    if(!a&&!adj)adj=null;
   }
  }else if(role==="d"){
   if(ts.some(t=>t.t==="prep"))kind=["kosv"];
   else if(ts[0].t==="inf")kind=["kosv","pryam"];
   else if(ts[0].t==="pobl"||ts[0].t==="poss")kind=POBL_ACC.has(ts[0].c)?["pryam"]:["kosv"];
   else if(ts[0].lx){const cs=ts[0].lx.map(a=>a.c);kind=cs.includes("acc")?["pryam"]:cs.includes("gen")&&neg?["pryam","kosv"]:["kosv"]}
   else kind=/[ую]$/.test(ts[0].c)?["pryam","kosv"]:null;
  }else if(role==="n"){
   kind=/обращени/.test(ex)?["obr"]:/вводн/.test(ex)?["vvodn"]:/частица в роли союза/.test(ex)?["chastica","soyuz"]:/союз/.test(ex)?["soyuz"]:null;
  }
  return{role,ix,kind,adj};
 });
 // неподчёркнутые слова вне групп
 const inG=new Set(item.g.flatMap(g=>g[1]));
 const ntype=T.map((t,i)=>{if(inG.has(i))return null;
  if(t.t==="conj")return{kind:["soyuz"],need:true};
  if(t.t==="prep")return{kind:["predlog"],need:false};
  if(t.t==="part"||t.t==="neg")return{kind:["chastica"],need:false};
  const lx=DICT.get(t.c);if(lx&&lx.some(a=>a.p==="I"))return{kind:["mezhd"],need:true};
  return null});
 // характеристика
 const end=(item.pun[item.pun.length-1]||"");
 const imp=T.some(t=>t.t==="verb"&&t.tense==="imp")||/^(давай|давайте|пусть)$/.test(T[0].c);
 const ch={cel:[/\?/.test(end)?"vopros":imp?"pobud":"povest"],inton:[/!/.test(end)?"voskl":"nevoskl"]};
 const meta=item.meta||{};
 if(meta.complex){ch.osnovy=["slozh"];ch.ctype=meta.ctype}
 else{
  ch.osnovy=["prost"];
  const hasP=item.g.some(g=>g[0]==="p"),hasS=item.g.some(g=>g[0]==="s");
  ch.sostav=[hasP&&hasS?"dvu":"odno"];
  ch.rasp=[item.g.some(g=>"odb".includes(g[0]))?"rasp":"nerasp"];
  const role=T.map(()=>null);item.g.forEach(g=>g[1].forEach(i=>role[i]=g[0]));
  let osl=item.g.some(g=>g[0]==="n"&&/обращени|вводн/.test(g[2])||/оборот:/.test(g[2]))||item.g.filter(g=>g[0]==="s").length>1;
  item.g.forEach(g=>{const ix=[...g[1]].sort((a,b)=>a-b);for(let k=1;k<ix.length;k++)if(ix[k]-ix[k-1]>1&&T.slice(ix[k-1]+1,ix[k]).every(t=>t.t==="conj"))osl=true});
  for(let i=0;i+2<T.length;i++)if(role[i]&&role[i]!=="n"&&role[i]===role[i+2]&&T[i+1].t==="conj"&&["и","или","а","но","да"].includes(T[i+1].c))osl=true;
  for(let i=0;i+1<T.length;i++)if(role[i]&&role[i]!=="n"&&role[i]===role[i+1]&&/,/.test(item.pun[i]||"")&&!item.g.some(g=>g[1].includes(i)&&g[1].includes(i+1)&&/оборот/.test(g[2])))osl=true;
  ch.oslozh=[osl?"osl":"neosl"];
 }
 const pos=(item.types||T).map((t,i)=>posOf(t&&t.t?t:T[i]));
 return{groups,ntype,ch,pos};
}

const isPrep=w=>PREP.has(String(w).toLowerCase().replace(/ё/g,"е"));
return{R,BANK,fromBank,gen,analyze,isPrep,detail,KIND_NAMES,KINDS_OF,KIND_WHY};
})();
