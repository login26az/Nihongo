'use strict';
/* Nihongo Notebook, part 2: N5 vocabulary, grammar sentence cards, JLPT-style mock exam, shadowing,
   kanji tracing, can-do goals + culture notes, study-time tracking. Loaded after app.js. */
S.cando=S.cando||{};S.mock=S.mock||{};

/* ================= N5 vocabulary ================= */
const N5=[];
{const have=new Set([...VOCAB,...KW].map(v=>v.k));
 N5_TOPICS.forEach(([tk,tname,ws])=>ws.forEach(([k,kj,en])=>{if(have.has(k))return;let id='n:'+k;if(CARDS[id])id+='|'+(kj||en);const it={id,t:'word',k,kj,r:toRomaji(k),en,src:'N5 · '+tname,topic:tk};N5.push(it);CARDS[id]=it}))}
const n5Topic=tk=>N5.filter(v=>v.topic===tk);
function n5Order(){const first=S.n5first;return first?[...n5Topic(first),...N5.filter(v=>v.topic!==first)]:N5}
let VOPEN=null;
function vVocab(){const total=new Set([...VOCAB,...KW,...N5].map(v=>v.k)).size,started=[...VOCAB,...KW,...N5].filter(v=>S.srs[v.id]).length;
 return `<div class="narrow">${back('learn','Learn')}<h1>N5 vocabulary</h1><p class="mut">The JLPT N5 expects about 800 words. Your lessons teach around 200; these topic sets add ${N5.length} more of the core N5 words, for ${total} in all. You’ve started ${started}.</p>
 <div class="chips"><button class="chip" data-act="deck" data-k="n" aria-pressed="${!!S.set.n}">${S.set.n?'N5 words are in your reviews':'Add N5 words to my reviews'}</button></div>
 <p class="small mut">New N5 words arrive a few a day, one topic at a time. Tap “Start here” to choose which topic comes first.</p>
 ${N5_TOPICS.map(([tk,name])=>{const ws=n5Topic(tk),s=ws.filter(v=>S.srs[v.id]).length,l=ws.filter(v=>learned(v.id)).length,open=VOPEN===tk;
  return `<div style="border-bottom:1px solid var(--line)"><button class="mi" data-act="vopen" data-k="${tk}" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:none;border:0;padding:12px 2px;min-height:56px"><span style="flex:1"><b>${esc(name)}</b><br><span class="mut small">${ws.length} words · ${s} started · ${l} learned${S.n5first===tk?' · <b style="color:var(--red)">first up</b>':''}</span></span><span class="mut">${open?'▲':'▼'}</span></button>
  ${open?`<div style="padding:0 0 12px"><button class="btn sm" data-act="vfirst" data-k="${tk}">Start here</button><div class="list" style="margin-top:6px">${ws.map(v=>`<div class="li"><span class="dot ${cardStat(v.id)}"></span>${sayBtn(v.k)}<div><span class="j jp">${esc(v.k)}</span>${v.kj?` <span class="mut small jp">${esc(v.kj)}</span>`:''}<div class="r">${esc(v.r)}</div></div><span class="e" style="margin-left:auto;text-align:right">${esc(v.en)}</span></div>`).join('')}</div></div>`:''}</div>`}).join('')}</div>`}
ACT.vopen=b=>{VOPEN=VOPEN===b.dataset.k?null:b.dataset.k;render()};
ACT.vfirst=b=>{S.n5first=b.dataset.k;S.set.n=true;save();toast('This topic comes first in your new cards');render()};

/* ================= grammar sentence cards ================= */
const GRAM=[];
LESSONS.forEach(L=>{let i=0;L.pts.forEach(p=>p.ex.forEach(e=>{if(/[〜＿]/.test(e[0])||e[0].includes('→'))return;const it={id:`g:${L.n}:${i++}`,t:'gram',jp:e[0],ro:e[1],en:e[2],pat:p.p,n:L.n,src:'Lesson '+L.n};GRAM.push(it);CARDS[it.id]=it}))});

/* ================= kanji tracing ================= */
function setupKanjiPad(){const cv=$('#kcv');if(!cv)return;const cx=cv.getContext('2d');let drawing=false;
 const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cx.setTransform(d,0,0,d,0,0);cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=Math.max(6,r.width/26)};
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{drawing=true;cv.setPointerCapture(e.pointerId);S.course.traced[CARDS[kjSel].ch]=1;cx.strokeStyle=getComputedStyle(document.body).color;const [x,y]=pos(e);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+.1,y+.1);cx.stroke()};
 cv.onpointermove=e=>{if(!drawing)return;const [x,y]=pos(e);cx.lineTo(x,y);cx.stroke()};
 cv.onpointerup=cv.onpointercancel=()=>{if(drawing)save();drawing=false};
 size();new ResizeObserver(size).observe(cv)}
ACT.kjclear=()=>{const cv=$('#kcv');if(cv)cv.getContext('2d').clearRect(0,0,cv.width,cv.height)};

/* ================= lesson can-do goals + culture ================= */
function lessonTop(n){const L=LESSONS.find(l=>l.n===n),miss=unknownKana(JSON.stringify(L.vocab)+JSON.stringify(L.pts.map(p=>p.ex.map(e=>e[0])))),hm=miss.filter(c=>/[ぁ-ゖ]/.test(c)),km=miss.filter(c=>!/[ぁ-ゖ]/.test(c));
 const warn=miss.length?`<div class="tip" style="margin:4px 0 14px;border-left:4px solid var(--red)"><b>Kana you haven’t learned yet</b><p class="jp" style="font-size:20px;margin:6px 0">${esc(miss.join(' '))}</p><p class="small" style="margin:0">${hm.length?'This lesson uses hiragana you haven’t started, so learn those first (Kana chart, or keep doing your Review cards). ':''}${km.length?`It also uses a few katakana words${hm.length?'':''}; those come later in the course, so just read them with the romaji for now.`:''} Words with kana you haven’t learned stay out of your reviews until you have.</p><a class="btn sm" href="#kana" style="margin-top:8px">Kana chart</a></div>`:'';
 return warn+lessonTop2(n)}
function lessonTop2(n){const X=LESSON_EXTRA[n];if(!X)return '';const c=S.cando[n]||{};
 return `<div class="tip" style="margin:4px 0 18px"><b>By the end of this lesson you can…</b><div style="margin-top:6px">${X.cando.map((t,i)=>`<div class="row" style="justify-content:space-between;flex-wrap:nowrap;padding:4px 0"><span>${esc(t)}</span><span style="white-space:nowrap">${[1,2,3].map(s=>`<button data-act="cando" data-n="${n}" data-i="${i}" data-s="${s}" aria-label="${s} of 3" style="background:none;border:0;font-size:20px;padding:2px;color:${(c[i]||0)>=s?'var(--red)':'var(--line)'}">★</button>`).join('')}</span></div>`).join('')}</div><div class="small mut">Rate yourself after the lesson: ★ with help, ★★ on my own, ★★★ easily.</div></div>`}
function lessonBottom(n){const X=LESSON_EXTRA[n];return X?`<div style="border-top:1px solid var(--line);padding:20px 0 8px"><h2 style="font-size:22px">Culture note</h2><p>${esc(X.culture)}</p></div>`:''}
ACT.cando=b=>{const n=b.dataset.n,i=b.dataset.i,s=+b.dataset.s;S.cando[n]=Object.assign({},S.cando[n]||{},{[i]:s});save();render()};

/* ================= shadowing ================= */
const REC_API=window.SpeechRecognition||window.webkitSpeechRecognition;
let SH=null;
function shPool(){const out=[];LESSONS.forEach(L=>{if(L.n===1||S.done[L.n]||S.done[L.n-1])L.pts.forEach(p=>p.ex.forEach(e=>{if(!/[〜＿→]/.test(e[0])&&/[。？]$/.test(e[0]))out.push({jp:e[0],ro:e[1],en:e[2],src:'Lesson '+L.n})}))});PHRASES.forEach(p=>{if(!p[1].includes('〜'))out.push({jp:p[1],ro:p[2],en:p[3],src:'Phrasebook'})});return out}
function shNew(){const p=shPool();return {s:pick(p),heard:'',rec:false,slow:SH?SH.slow:false,done:0}}
function vShadow(){if(!SH)SH=shNew();const s=SH.s;
 return `<div class="narrow">${back('practice','Practice')}<h1>Shadowing</h1><p class="mut">Listen, then say it out loud straight after, copying the rhythm and melody. Language schools use this to build listening and speaking together. Do it 5–10 minutes a day.</p>
 <div class="card"><div class="jp" style="font-size:24px;line-height:1.5">${esc(s.jp)}</div>${S.set.romaji?`<div style="color:var(--ind)">${esc(s.ro)}</div>`:''}<div class="mut">${esc(s.en)} · ${esc(s.src)}</div>
 <div class="row center" style="margin-top:14px"><button class="btn pri" data-act="shplay">${SPK} Listen</button><button class="chip" data-act="shslow" aria-pressed="${SH.slow}">Slow</button></div>
 <p style="margin:14px 0 6px"><b>1.</b> Listen once. <b>2.</b> Say it with the audio. <b>3.</b> Say it on your own.</p>
 ${REC_API?`<button class="btn" data-act="shrec">${SH.rec?'Listening… tap to stop':'🎙 Check my pronunciation'}</button>${SH.heard?`<p class="small" style="margin-top:8px">Your phone heard: <span class="jp" style="font-size:18px">${esc(SH.heard)}</span></p><p class="small mut">If it wrote the same words (kanji is fine), you were clear.</p>`:''}`:'<p class="small mut">Tip: record yourself with your phone’s voice memo app and compare.</p>'}
 <div class="grades" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button class="btn" data-act="shrate" data-g="0">Try again</button><button class="btn" data-act="shrate" data-g="1">Close</button><button class="btn pri" data-act="shrate" data-g="2">Nailed it</button></div></div>
 <p class="small mut" style="margin-top:12px">${R(curWeek()).c_shadow||0} sentences shadowed this week.</p></div>`}
ACT.shplay=()=>{const t=SH.s.jp;try{const ss=window.speechSynthesis;ss.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';const v=ss.getVoices().find(v=>/^ja/i.test(v.lang));if(v)u.voice=v;u.rate=SH.slow?.6:(S.set.rate||.85);ss.speak(u)}catch(e){}};
ACT.shslow=()=>{SH.slow=!SH.slow;render()};
let recObj=null;
ACT.shrec=()=>{if(SH.rec&&recObj){try{recObj.stop()}catch(e){}return}try{recObj=new REC_API();recObj.lang='ja-JP';recObj.interimResults=false;recObj.maxAlternatives=1;
 recObj.onresult=e=>{SH.heard=e.results[0][0].transcript;render()};recObj.onend=()=>{SH.rec=false;render()};recObj.onerror=()=>{SH.rec=false;toast('Couldn’t use the microphone here');render()};SH.rec=true;recObj.start();render()}catch(e){SH.rec=false;toast('Pronunciation check isn’t available on this device')}};
ACT.shrate=b=>{const g=+b.dataset.g;if(g>0){rec('c_shadow',1,'add');practiced()}if(g===0){ACT.shplay();return}const sl=SH.slow;SH=shNew();SH.slow=sl;render()};

/* ================= JLPT-style mock exam ================= */
const MOCK_SECTIONS=[{name:'Vocabulary',jp:'もじ・ごい',min:20},{name:'Grammar and reading',jp:'ぶんぽう・どっかい',min:40},{name:'Listening',jp:'ちょうかい',min:30}];
let MX=null;
const ul=s=>esc(s).replace(/【([^】]+)】/g,'<u style="text-underline-offset:4px;text-decoration-thickness:2px">$1</u>');
function mcFrom(a,type,label){return {type,prompt:a[0],ans:a[1],opts:shuffle(a.slice(1,5)),label}}
function mockBuild(){
 const s1=[...shuffle(MOCK.kanjiRead).slice(0,6).map(a=>mcFrom(a,'kread','How is the underlined word read?')),...shuffle(MOCK.ortho).slice(0,4).map(a=>mcFrom(a,'ortho','How is the underlined word written?')),...shuffle(MOCK.context).slice(0,6).map(a=>mcFrom(a,'ctx','Which word fits in the gap?')),...shuffle(MOCK.paraphrase).slice(0,3).map(a=>mcFrom(a,'para','Which sentence means about the same?'))];
 const s2=[...shuffle(MOCK.form).slice(0,9).map(a=>mcFrom(a,'form','Which fits in the gap?')),...shuffle(MOCK.star).slice(0,4).map(a=>({type:'star',before:a[0],pieces:a[1],star:a[2],after:a[3],ans:a[1][a[2]],opts:shuffle(a[1].slice()),label:'Put the pieces in order. Which one goes in ★?'}))];
 shuffle(MOCK.reading).slice(0,2).forEach(([txt,qs])=>qs.forEach(q=>s2.push({type:'read',passage:txt,prompt:q[0],ans:q[1],opts:shuffle(q.slice(1,5)),label:'Read, then answer.'})));
 const s3=[...shuffle(MOCK.listen).slice(0,6).map(a=>({type:'listen',q:a[0],lines:a[1],ans:a[2],opts:shuffle(a.slice(2,6)),label:'Listen to the conversation, then answer.'})),...shuffle(MOCK.quick).slice(0,6).map(a=>({type:'quick',line:a[0],ans:a[1],opts:shuffle(a.slice(1,4)),label:'Listen, then choose the best reply.'}))];
 return [s1,s2,s3]}
function mockAudio(q){return q.type==='listen'?q.q+'。'+q.lines.join('。 ')+'。'+q.q:q.line}
function mockStart(){MX={qs:mockBuild(),sec:0,i:0,ans:[[],[],[]],end:Date.now()+MOCK_SECTIONS[0].min*60000,done:false}}
function mockNextSection(){MX.sec++;MX.i=0;if(MX.sec>=3){mockFinish();return}MX.end=Date.now()+MOCK_SECTIONS[MX.sec].min*60000}
function mockFinish(){const ok=s=>MX.qs[s].filter((q,i)=>MX.ans[s][i]===q.ans).length;const c=[ok(0),ok(1),ok(2)],n=MX.qs.map(x=>x.length);
 const A=Math.round((c[0]+c[1])/(n[0]+n[1])*120),L=Math.round(c[2]/n[2]*60),T=A+L,pass=T>=80&&A>=38&&L>=19;
 MX.done=true;MX.res={c,n,A,L,T,pass};const m=S.mock;m.best=Math.max(m.best||0,T);m.passed=m.passed||pass;m.last={A,L,T,at:today()};
 rec('mock',T);if(pass)rec('mockpass',1,'set');rec('mockany',1,'set');const d=dayRec();d.p=(d.p||0)+n[0]+n[1]+n[2];S.stats.total+=n[0]+n[1]+n[2];bump();save()}
function vMock(){
 const head=`<div class="narrow">${back('practice','Practice')}`;
 if(!MX)return head+`<h1>JLPT N5 mock exam</h1><p>Built like the real N5: three timed sections with the same question types. Graded like the real test, too: you need 80 of 180 points, plus at least 38 of 120 on vocabulary, grammar and reading together, and 19 of 60 on listening.</p>
  <div class="list">${MOCK_SECTIONS.map((s,i)=>`<div class="li"><div><b>${i+1}. ${s.name}</b> <span class="mut jp small">${s.jp}</span><div class="mut small">${['Kanji reading, spelling in kanji, words in context, same meaning','Particles and forms, ★ sentence building, short reading passages','Short conversations, quick replies'][i]}</div></div><b style="margin-left:auto">${s.min} min</b></div>`).join('')}</div>
  <div class="tip" style="margin-top:14px">Like the real test: no going back to an earlier section, and when time runs out the next section starts. Turn your sound on for listening. The real N5 is about twice as long; scores here are scaled to the real 180-point system as an estimate.</div>
  ${S.mock.best?`<p><b>Best: ${S.mock.best} / 180</b>${S.mock.passed?' · passed':''}</p>`:''}<button class="btn pri" data-act="mkstart">Start the mock exam</button></div>`;
 if(MX.done){const r=MX.res,row=(lab,v,max,need)=>`<div class="li"><span>${lab}</span><b style="margin-left:auto" class="${v>=need?'ok':'no'}">${v} / ${max}</b><span class="mut small" style="width:90px;text-align:right">need ${need}</span></div>`;
  return head+`<div class="card"><div class="seal brush" style="width:72px;height:72px;font-size:40px;margin:0 auto 12px;border-radius:14px;background:${r.pass?'var(--red)':'var(--mut)'}">${r.pass?'合':'再'}</div><h1>${r.T} / 180</h1><p class="${r.pass?'ok':'no'}" style="font-size:18px">${r.pass?'Pass (estimated)':'Not a pass yet'}</p></div>
  <h2 style="margin-top:20px">Scoring sections</h2><div class="list">${row('Vocabulary, grammar and reading',r.A,120,38)}${row('Listening',r.L,60,19)}${row('Total',r.T,180,80)}</div>
  <h2 style="margin-top:20px">By part</h2><div class="list">${MOCK_SECTIONS.map((s,i)=>`<div class="li"><span>${s.name}</span><b style="margin-left:auto">${r.c[i]} / ${r.n[i]}</b></div>`).join('')}</div>
  <h2 style="margin-top:20px">Your mistakes</h2><div class="list">${MX.qs.map((sq,s)=>sq.map((q,i)=>MX.ans[s][i]===q.ans?'':`<div class="li" style="display:block"><div class="jp"><b>${q.type==='listen'?esc(q.q):q.type==='quick'?'(audio) '+esc(q.line):q.type==='star'?esc(q.before+' '+q.pieces.join(' ')+' '+q.after):ul(q.prompt)}</b></div><div class="small no">You: ${esc(MX.ans[s][i]||'(no answer)')}</div><div class="small ok">Answer: ${esc(q.ans)}</div></div>`).join('')).join('')||'<p class="mut">None. Perfect!</p>'}</div>
  <div class="row" style="margin-top:18px"><button class="btn pri" data-act="mkstart">Take another mock</button><a class="btn" href="#course">Course</a></div></div>`}
 const sec=MOCK_SECTIONS[MX.sec],qs=MX.qs[MX.sec],q=qs[MX.i];
 TIMERS.push(setInterval(()=>{const left=MX.end-Date.now(),e=$('#mkt');if(left<=0){clearTimers();toast('Time’s up for this section');mockNextSection();render();return}if(e)e.textContent=`${Math.floor(left/60000)}:${String(Math.floor(left%60000/1000)).padStart(2,'0')}`},500));
 let h=head+`<div class="row" style="justify-content:space-between"><b>${MX.sec+1}. ${sec.name}</b><span class="mut">⏱ <b id="mkt">${(()=>{const l=Math.max(0,MX.end-Date.now());return Math.floor(l/60000)+":"+String(Math.floor(l%60000/1000)).padStart(2,"0")})()}</b></span></div><div class="bar"><i style="width:${(MX.i/qs.length*100).toFixed(1)}%"></i></div><p class="mut small">Question ${MX.i+1} of ${qs.length}</p><div class="card" style="text-align:left">`;
 if(q.type==='listen'||q.type==='quick')h+=`<div class="center" style="text-align:center"><button class="btn pri" data-act="mkplay" style="min-width:200px">${SPK} ${q.type==='listen'?'Play conversation':'Play'}</button></div>${q.type==='listen'?`<p class="jp" style="font-size:19px;font-weight:600;margin-top:14px">${esc(q.q)}</p>`:''}`;
 else if(q.type==='star')h+=`<p class="jp" style="font-size:21px;line-height:2">${esc(q.before)} ${[0,1,2,3].map(k=>k===q.star?'<b style="color:var(--red)">＿★＿</b>':'＿＿').join(' ')} ${esc(q.after)}</p>`;
 else if(q.type==='read')h+=`<div class="tip jp" style="white-space:pre-line;font-size:18px;line-height:1.8">${esc(q.passage)}</div><p class="jp" style="font-size:19px;font-weight:600">${esc(q.prompt)}</p>`;
 else h+=`<p class="jp" style="font-size:22px;line-height:1.9">${ul(q.prompt)}</p>`;
 h+=`<p class="mut small">${esc(q.label)}</p><div class="opts">${q.opts.map((o,i)=>`<button class="opt jp" data-act="mkans" data-i="${i}" style="font-size:18px">${i+1}. ${esc(o)}</button>`).join('')}</div></div>
 <div class="row" style="margin-top:12px;justify-content:space-between"><button class="btn sm" data-act="mkskip">Skip</button><button class="btn sm" data-act="mkend">End section</button></div></div>`;
 return h}
ACT.mkstart=()=>{mockStart();render();scrollTo(0,0)};
ACT.mkplay=()=>{const q=MX.qs[MX.sec][MX.i];say(mockAudio(q))};
function mkAdvance(){MX.i++;if(MX.i>=MX.qs[MX.sec].length)mockNextSection();render();scrollTo(0,0);if(!MX.done&&MX.sec===2){const q=MX.qs[2][MX.i];if(q)setTimeout(()=>say(mockAudio(q)),300)}}
ACT.mkans=b=>{const q=MX.qs[MX.sec][MX.i];MX.ans[MX.sec][MX.i]=q.opts[+b.dataset.i];mkAdvance()};
ACT.mkskip=()=>mkAdvance();
ACT.mkend=()=>{mockNextSection();render();scrollTo(0,0)};

/* ================= study time ================= */
let lastAct=Date.now(),tick=0;
['click','keydown','touchstart','pointerdown'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},{passive:true}));
setInterval(()=>{if(document.visibilityState!=='visible'||Date.now()-lastAct>90000)return;const d=dayRec();d.sec=(d.sec||0)+15;if(++tick%4===0){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}},15000);
const totalSec=()=>Object.values(S.daily).reduce((a,d)=>a+(d.sec||0),0);
const fmtH=s=>s<3600?Math.round(s/60)+' min':(s/3600).toFixed(1)+' h';
function timeBlock(){const t=totalSec(),td=(S.daily[today()]||{}).sec||0,wk=Object.entries(S.daily).filter(([k])=>k>=dstr(new Date(Date.now()-6*DAY))).reduce((a,[,d])=>a+(d.sec||0),0),goal=250*3600;
 return `<h2 style="margin-top:28px">Study time</h2><div class="list"><div class="li"><span>Today</span><b style="margin-left:auto">${fmtH(td)}</b></div><div class="li"><span>Last 7 days</span><b style="margin-left:auto">${fmtH(wk)}</b></div><div class="li"><span>Total</span><b style="margin-left:auto">${fmtH(t)}</b></div></div>
 <div class="bar" style="margin-top:12px"><i style="width:${Math.min(100,t/goal*100).toFixed(1)}%"></i></div><p class="small mut">Estimates for reaching JLPT N5 from zero range from about 150 to 400 hours, and are higher for learners with no kanji background. This bar tracks you toward 250 hours. Time counts while you’re active in the app.</p>`}

/* ================= wire into the app ================= */
N5.forEach(v=>{DICT.push({jp:v.k,kj:v.kj,r:v.r,en:v.en,tag:v.src});const k=hira(v.k);if(/^[\u3041-\u309f]+$/.test(k)&&!DKANA[k])DKANA[k]=DICT[DICT.length-1]});
Object.assign(VIEWS,{vocab:vVocab,mock:vMock,shadow:vShadow});Object.assign(GROUP,{vocab:'learn',mock:'practice',shadow:'practice'});
function infoX(p,k,r,w){
 switch(k){
 case 'n5':{const ws=n5Topic(p[1]),n=ws.filter(v=>S.srs[v.id]).length;return {done:n>=ws.length,prog:`${n} of ${ws.length} started`}}
 case 'tracekj':{const n=KJ.filter(x=>S.course.traced[x.ch]).length;return {done:n>=+p[1],prog:`${Math.min(n,+p[1])} of ${p[1]} traced`}}
 case 'mock':{const b=r.mock;return {done:(b||0)>=+p[1],prog:b!=null?`best ${b} / 180 this week`:'Timed, 3 sections'}}
 case 'mockpass':return {done:!!r.mockpass,prog:r.mockpass?'Passed':(r.mock!=null?`best ${r.mock} / 180 this week`:'Timed, 3 sections')};
 case 'mockany':return {done:!!r.mockany,prog:r.mockany?'Done':''}}
 return null}
function launchX(p,k){const go=h=>{if(location.hash===h)render();else location.hash=h};
 switch(k){case 'n5':S.n5first=p[1];S.set.n=true;save();return go('#review');case 'tracekj':return go('#kanji');case 'mock':case 'mockpass':case 'mockany':MX=null;return go('#mock')}}
/* extra course tasks: N5 vocabulary topics, shadowing, kanji writing, grammar sentences, JLPT-style mocks */
{const add=(w,t)=>COURSE[w-1].tasks.push(t);
 add(4,['Switch on Grammar sentences in Review','deck:g']);
 [2,4,6,8,10,12,14,16].forEach(w=>add(w,['Shadow 10 sentences out loud','count:shadow:10']));
 add(4,['Switch on N5 words in Review','deck:n']);
 N5_TOPICS.forEach(([tk,name],i)=>add(5+Math.floor(i*12/N5_TOPICS.length),[`Start the N5 words: ${name}`,'n5:'+tk]));
 [[7,5],[8,10],[9,15],[10,25],[11,35],[13,45],[14,55],[15,65]].forEach(([w,n])=>add(w,[`Trace ${n} kanji on the Kanji page`,'tracekj:'+n]))}

addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
