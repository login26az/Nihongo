'use strict';
/* ================= utilities ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const MIN=6e4,DAY=864e5;
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const dayNum=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/DAY)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sayBtn=(t,label)=>`<button class="say" data-say="${esc(t)}" aria-label="${esc(label||'Hear it')}">${SPK}</button>`;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;

/* ================= kana ================= */
const parseK=rows=>rows.map(r=>r.split(' ').map(t=>{if(t==='-')return null;const m=t.match(/^([^a-z]+)([a-z]+)$/);return {h:m[1],r:m[2]}}));
const BASIC=parseK(["あa いi うu えe おo","かka きki くku けke こko","さsa しshi すsu せse そso","たta ちchi つtsu てte とto","なna にni ぬnu ねne のno","はha ひhi ふfu へhe ほho","まma みmi むmu めme もmo","やya - ゆyu - よyo","らra りri るru れre ろro","わwa - - - をwo","んn - - - -"]);
const DAKU=parseK(["がga ぎgi ぐgu げge ごgo","ざza じji ずzu ぜze ぞzo","だda ぢji づzu でde どdo","ばba びbi ぶbu べbe ぼbo","ぱpa ぴpi ぷpu ぺpe ぽpo"]);
const YOON=parseK(["きゃkya きゅkyu きょkyo","しゃsha しゅshu しょsho","ちゃcha ちゅchu ちょcho","にゃnya にゅnyu にょnyo","ひゃhya ひゅhyu ひょhyo","みゃmya みゅmyu みょmyo","りゃrya りゅryu りょryo","ぎゃgya ぎゅgyu ぎょgyo","じゃja じゅju じょjo","びゃbya びゅbyu びょbyo","ぴゃpya ぴゅpyu ぴょpyo"]);
const kata=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const hira=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const MH={あ:"An apple with a stick pushed through it: a!",い:"Two eels swimming side by side: i (ee).",う:"Someone doubled over going “oof”: u.",え:"A ninja doing a high kick and yelling “eh!”",お:"A golf ball (o) with a club swinging around it.",
か:"A karate chop, with a dash for the impact: ka!",き:"A key with two teeth: ki.",く:"A cuckoo’s open beak: ku.",け:"A keg with a tap on the side: ke.",こ:"Two koi fish swimming side by side: ko.",
さ:"A saw cutting through a branch: sa.",し:"A fishing hook. She’s fishing: shi.",す:"Someone swinging on a rope with a loop: su.",せ:"A big mouth with one tooth saying “say cheese”: se.",そ:"A zig-zag of thread for sewing: so.",
た:"The letters t and a squeezed together: ta.",ち:"A cheerleader with a big pompom: chi.",つ:"A tsunami wave curling over: tsu.",て:"A big hand reaching down (te means hand).",と:"A toe with a splinter in it: to.",
な:"A nun kneeling by a cross: na.",に:"A knee next to two lines: ni (knee).",ぬ:"A bowl of noodles with chopsticks: nu.",ね:"A cat (neko) with a curled tail: ne.",の:"A “no entry” sign: no.",
は:"Looks like H and a squeezed together: ha!",ひ:"A big grin going hee-hee: hi.",ふ:"Mount Fuji with clouds around it: fu.",へ:"A gentle hill you climb going “heh”: he.",ほ:"Like は with a chimney on top, a home: ho.",
ま:"A mama with a long braid: ma.",み:"Looks like the number 21: me at 21, mi.",む:"A cow’s face going moo: mu.",め:"An eye with a tear (me means eye).",も:"A fishing hook catching more fish: mo.",
や:"A yak’s head with horns: ya.",ゆ:"A unique fish swimming in a loop: yu.",よ:"A yo-yo hanging on its string: yo.",
ら:"A rabbit’s ear and round body: ra.",り:"Two reeds swaying: ri.",る:"A route that ends in a loop: ru.",れ:"Like ね but with a straight tail, a rail: re.",ろ:"Like る but with no loop, a road: ro.",
わ:"Like ね and れ but ends in a curve, a wave: wa.",を:"Someone surfing a wave going “whoa”. Only used as the particle, said o.",ん:"A lowercase n with a tail: n."};
const MK={ア:"An axe: a.",イ:"An easel leaning over: i (ee).",ウ:"Like う with a roof on top, a hut: u.",エ:"An elevator between two floors: e.",オ:"An opera singer with arms spread: o.",
カ:"Like か without the dash, a karate chop: ka.",キ:"A key with two teeth: ki.",ク:"A cook’s hat seen from the side: ku.",ケ:"A kebab on a stick: ke.",コ:"The corner of a box: ko.",
サ:"A saddle on a fence: sa.",シ:"She looks up from the left: the dots sit on the left and the stroke rises up. shi.",ス:"A stick figure taking a swing: su.",セ:"Like せ, a mouth saying “say”: se.",ソ:"A needle stitching down: the strokes are mostly vertical. so.",
タ:"Like ク with an extra line, a taco: ta.",チ:"A cheerleader with arms out: chi.",ツ:"Tsunami drops falling from the top: tsu.",テ:"A telephone pole: te.",ト:"A totem pole with one wing: to.",
ナ:"A knife cutting a cross: na.",ニ:"Two lines, and ni means two.",ヌ:"Noodles with chopsticks: nu.",ネ:"A net on a pole: ne.",ノ:"One stroke, no: no.",
ハ:"Two lines laughing apart: ha!",ヒ:"A heel kicking out: hi.",フ:"A hook, like the top of ふ: fu.",ヘ:"Same as へ, a hill: he.",ホ:"A holy cross with two feet: ho.",
マ:"Mama’s face looking down: ma.",ミ:"Three lines: me, me, me (mi).",ム:"A cow’s nose: mu.",メ:"An X marks the spot on a medal: me.",モ:"Like も, more hooks: mo.",
ヤ:"A yak’s horn: ya.",ユ:"A U-turn: yu.",ヨ:"A backwards E, yo!",
ラ:"A rabbit ear on top: ra.",リ:"Like り, two reeds: ri.",ル:"Roots spreading in the ground: ru.",レ:"A lever, or a check mark: re.",ロ:"A box, like a road sign: ro.",
ワ:"The top of a wagon: wa.",ヲ:"Whoa, a rare one: used only as the particle, said o.",ン:"Strokes lean flat (unlike ソ), like a winking n: n."};
const SMALLV={'ゃ':'ya','ゅ':'yu','ょ':'yo','ぁ':'a','ぃ':'i','ぅ':'u','ぇ':'e','ぉ':'o'};
const KANA=[],CARDS={},ROM={};
for(const s of ['h','k'])for(const [g,rows] of [['basic',BASIC],['daku',DAKU],['yoon',YOON]])rows.forEach((row,ri)=>row.forEach(c=>{if(!c)return;const ch=s==='h'?c.h:kata(c.h);const it={id:s+':'+ch,t:'kana',s,g,row:g+ri,ch,r:c.r};KANA.push(it);CARDS[it.id]=it;ROM[ch]=c.r}));
const ALT={shi:['si'],chi:['ti'],tsu:['tu'],fu:['hu'],ji:['zi','di'],zu:['du'],wo:['o'],n:['nn'],sha:['sya'],shu:['syu'],sho:['syo'],cha:['tya','cya'],chu:['tyu','cyu'],cho:['tyo','cyo'],ja:['zya','jya'],ju:['zyu','jyu'],jo:['zyo','jyo']};
function toRomaji(str){const s=hira(str);let o='',i=0;
 while(i<s.length){const two=s.substr(i,2),c=s[i];
  if(two.length===2&&ROM[two]){o+=ROM[two];i+=2;continue}
  if(c==='っ'){const nx=ROM[s.substr(i+1,2)]||ROM[s[i+1]]||'';o+=nx.startsWith('ch')?'t':(nx[0]||'');i++;continue}
  if(c==='ー'){o+=o.slice(-1);i++;continue}
  if(SMALLV[c]){o+=SMALLV[c];i++;continue}
  o+=ROM[c]||c;i++}
 return o}
const R2K={};
for(const [k,r] of Object.entries(ROM))if(/^[ぁ-ゖ]+$/.test(k)&&!R2K[r])R2K[r]=k;
Object.assign(R2K,{si:'し',ti:'ち',tu:'つ',hu:'ふ',zi:'じ',di:'ぢ',du:'づ',sya:'しゃ',syu:'しゅ',syo:'しょ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',cya:'ちゃ',cyu:'ちゅ',cyo:'ちょ',jya:'じゃ',jyu:'じゅ',jyo:'じょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',wo:'を',xa:'ぁ',xi:'ぃ',xu:'ぅ',xe:'ぇ',xo:'ぉ',xtu:'っ',xya:'ゃ',xyu:'ゅ',xyo:'ょ',fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',vu:'ゔ',je:'じぇ',she:'しぇ',che:'ちぇ'});
function toKana(raw){const r=raw.toLowerCase();let o='',i=0;
 while(i<r.length){const c=r[i];
  if(c==='-'){o+='ー';i++;continue}
  if(c==='n'){const nx=r[i+1];if(nx==="'"){o+='ん';i+=2;continue}if(nx==='n'){o+='ん';i+=(r[i+2]&&'aiueoy'.includes(r[i+2]))?1:2;continue}if(nx&&!'aiueoy'.includes(nx)){o+='ん';i++;continue}}
  if(/[bcdfghjkmpqrstvwxz]/.test(c)&&r[i+1]===c){o+='っ';i++;continue}
  if(c==='t'&&r[i+1]==='c'&&r[i+2]==='h'){o+='っ';i++;continue}
  let hit=false;for(const L of [3,2,1]){const seg=r.substr(i,L);if(seg.length===L&&R2K[seg]){o+=R2K[seg];i+=L;hit=true;break}}
  if(!hit){o+=c;i++}}
 return o}
const VOW={a:'あ',i:'い',u:'う',e:'え',o:'お'};
const norm=s=>{const k=hira(toKana(String(s).replace(/[\s　。、！？!?.,]/g,'')));let o='';for(const ch of k){if(ch==='ー'&&o){const r=toRomaji(o.slice(-1));o+=VOW[r.slice(-1)]||ch}else o+=ch}return o};
function kanaMnem(c){
 if(c.g==='basic')return (c.s==='h'?MH:MK)[c.ch]||'';
 if(c.g==='daku'){const p=c.r[0]==='p',base=String.fromCharCode(c.ch.charCodeAt(0)-(p?2:1));return `${base} (${ROM[base]}) + ${p?'゜':'゛'} → ${c.r}. ${p?'The circle turns h into p.':'The ticks make the sound voiced.'}`}
 const a=c.ch[0],b=c.ch[1];return `${a} (${ROM[a]}) + small ${b} (${SMALLV[hira(b)]||''}) → ${c.r}, said as one beat.`}

/* ================= other cards ================= */
const VOCAB=[];
for(const L of LESSONS)for(const v of L.vocab){let id='v:'+v[0];if(CARDS[id])id+='#'+L.n;const it={id,t:'word',k:v[0],kj:v[1],r:v[2],en:v[3],n:L.n,src:'Lesson '+L.n};VOCAB.push(it);CARDS[id]=it}
const KW=KWORDS.map(([k,en])=>{const it={id:'w:'+k,t:'word',k,kj:'',r:toRomaji(k),en,src:'Katakana word'};CARDS[it.id]=it;return it});
const KJ=KANJI.map(a=>{const it={id:'j:'+a[0],t:'kanji',ch:a[0],en:a[1],on:a[2],kun:a[3],ex:a[4],exr:a[5],exm:a[6],story:a[7]};CARDS[it.id]=it;return it});
const RW=RWORDS.map(([k,en])=>({k,en,r:toRomaji(k)}));

/* ================= state ================= */
const KEY='nihongo-notebook-v1';
const fresh=()=>({srs:{},done:{},daily:{},streak:{n:0,last:''},best:0,freeze:0,notes:{},first:{},miss:{},badges:{},stats:{total:0,speed:{},match:{},story:{},talk:{}},course:{start:'',off:0,ticks:{},tests:{},r:{},traced:{},heard:{},ann:{},fin:{}},set:{h:true,k:false,v:true,w:false,j:false,per:8,goal:20,romaji:true,furi:true,rate:.85},v:2,updated:0});
function merge(o){const b=fresh();o=o||{};const r=Object.assign(b,o);for(const k of ['set','streak','stats','course'])r[k]=Object.assign(fresh()[k],o[k]||{});for(const k of ['speed','match','story','talk'])r.stats[k]=Object.assign({},(o.stats||{})[k]||{});
 if(!o.v){if(r.set.per===15)r.set.per=8;r.best=Math.max(r.best||0,r.streak.n||0);r.v=2}return r}
let S=fresh();
try{const raw=localStorage.getItem(KEY);if(raw)S=merge(JSON.parse(raw))}catch(e){}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
function save(){S.updated=Date.now();checkBadges();try{courseCheck()}catch(e){}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* ================= audio ================= */
if(window.speechSynthesis){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch(e){}}
function say(t){try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/[\[\]]/g,''));u.lang='ja-JP';const v=ss.getVoices().find(v=>/^ja/i.test(v.lang));if(v)u.voice=v;u.rate=S.set.rate||.85;ss.speak(u)}catch(e){}}

/* ================= SRS + progress ================= */
function nextState(c,g,now){
 c=c?Object.assign({},c):{ivl:0,ease:2.5,reps:0,lapse:0,step:0,due:now};
 if(g===0){if(c.ivl>=1)c.lapse++;c.ivl=0;c.step=0;c.ease=Math.max(1.3,c.ease-.2);c.due=now+MIN}
 else if(c.ivl<1){
  if(g===1)c.due=now+6*MIN;
  else if(g===2){if(!c.step){c.step=1;c.due=now+10*MIN}else{c.ivl=1;c.due=now+DAY}}
  else{c.ivl=4;c.ease+=.15;c.due=now+4*DAY}
 }else{
  if(g===1){c.ivl=Math.max(1,c.ivl*1.2);c.ease=Math.max(1.3,c.ease-.15)}
  else if(g===2)c.ivl=c.ivl*c.ease;
  else{c.ivl=c.ivl*c.ease*1.3;c.ease+=.15}
  c.ivl=Math.round(c.ivl*10)/10;c.due=now+c.ivl*DAY}
 c.reps++;return c}
const fmt=ms=>{if(ms<=0)return 'now';const m=ms/MIN;if(m<60)return Math.max(1,Math.round(m))+' min';const h=m/60;if(h<24)return Math.round(h)+' h';const d=h/24;return d<45?Math.round(d)+' d':Math.round(d/30)+' mo'};
const learned=id=>!!(S.srs[id]&&S.srs[id].ivl>=1);
const cardStat=id=>S.srs[id]?(S.srs[id].ivl>=1?'learned':'seen'):'';
function dayRec(){const t=today();return S.daily[t]=S.daily[t]||{n:0,r:0,p:0}}
function bump(){const t=today(),st=S.streak;if(st.last===t)return;
 if(!st.last)st.n=1;else{const gap=dayNum(t)-dayNum(st.last)-1;if(gap<=0)st.n++;else if(gap<=S.freeze){S.freeze-=gap;st.n++}else st.n=1}
 st.last=t;if(st.n%7===0&&S.freeze<2)S.freeze++;S.best=Math.max(S.best||0,st.n)}
function streak(){const st=S.streak;if(!st.last)return 0;const gap=dayNum(today())-dayNum(st.last);return gap<=1||gap-1<=S.freeze?st.n:0}
function practiced(){const d=dayRec();d.p=(d.p||0)+1;S.stats.total++;bump();save()}
function prune(){const cut=dstr(new Date(Date.now()-400*DAY));for(const k of Object.keys(S.daily))if(k<cut)delete S.daily[k]}
const lessonsDone=()=>Object.keys(S.done).length;
const unlocked=n=>n===1||!!S.done[n-1];
const doneVocab=()=>VOCAB.filter(v=>S.done[v.n]);
function pools(){const o=[];
 if(S.set.h)o.push(KANA.filter(k=>k.s==='h').map(k=>k.id));
 if(S.set.k)o.push(KANA.filter(k=>k.s==='k').map(k=>k.id));
 if(S.set.v)o.push(doneVocab().filter(v=>canRead(v.k)).map(v=>v.id));
 if(S.set.w)o.push(KW.filter(v=>canRead(v.k)).map(v=>v.id));
 if(S.set.j)o.push(KJ.map(v=>v.id));
 if(S.set.n&&typeof N5!=='undefined')o.push(n5Order().filter(v=>canRead(v.k)).map(v=>v.id));
 if(S.set.g&&typeof GRAM!=='undefined')o.push(GRAM.filter(g=>S.done[g.n]&&canRead(g.jp)).map(g=>g.id));
 return o.map(p=>p.filter(id=>!S.srs[id])).filter(p=>p.length)}
function newCards(n){const ps=pools(),out=[];let i=0;while(out.length<n&&ps.some(p=>p.length)){const p=ps[i%ps.length];if(p.length)out.push(p.shift());i++}return out}
const newAvail=()=>pools().reduce((a,p)=>a+p.length,0);
function newLeft(){const d=S.daily[today()];return Math.max(0,S.set.per-(d?d.n:0))}
function dueIds(){const now=Date.now();return Object.keys(S.srs).filter(id=>CARDS[id]&&S.srs[id].due<=now)}
const trouble=()=>Object.keys(S.miss).filter(id=>CARDS[id]&&S.miss[id]>0).sort((a,b)=>S.miss[b]-S.miss[a]);
/* a word only enters reviews once you've started every kana in it (kanji, ー, っ and punctuation don't count) */
const KANA_RE=/[ぁ-ゖァ-ヶ]/;
let KC_=null,KC_n=-1;const kcNow=()=>{const n=Object.keys(S.srs).length;if(n!==KC_n){KC_=knownChars();KC_n=n}return KC_};
function unknownKana(t){const kc=kcNow(),out=[];for(const ch of t)if(KANA_RE.test(ch)&&!'っッー'.includes(ch)&&!kc.has(ch)&&!out.includes(ch))out.push(ch);return out}
const canRead=t=>!unknownKana(t).length;
function knownChars(){const s=new Set();for(const id of Object.keys(S.srs))if(/^[hk]:/.test(id))for(const ch of id.slice(2))s.add(ch);return s}
const counts=()=>({hl:KANA.filter(k=>k.s==='h'&&learned(k.id)).length,hb:KANA.filter(k=>k.s==='h'&&k.g==='basic'&&learned(k.id)).length,kl:KANA.filter(k=>k.s==='k'&&learned(k.id)).length,kb:KANA.filter(k=>k.s==='k'&&k.g==='basic'&&learned(k.id)).length,wl:[...VOCAB,...KW].filter(v=>learned(v.id)).length,jl:KJ.filter(v=>learned(v.id)).length,ld:lessonsDone()});
function badgeList(){const c=counts(),T=S.stats.total||0,sp=Math.max(0,...Object.values(S.stats.speed));
 return [['first','First steps','Answer your first card',T>=1],['hb','Hiragana basics','Learn all 46 basic hiragana',c.hb>=46],['ha','Hiragana master','Learn all 104 hiragana',c.hl>=104],['kb','Katakana basics','Learn all 46 basic katakana',c.kb>=46],['ka','Katakana master','Learn all 104 katakana',c.kl>=104],
 ['l1','First lesson','Pass lesson 1',c.ld>=1],['l5','Getting going','Pass 5 lessons',c.ld>=5],['l10','Halfway there','Pass 10 lessons',c.ld>=10],['l20','Course complete','Pass all 20 lessons',c.ld>=20],
 ['w50','Word collector','Learn 50 words',c.wl>=50],['w150','Word hoarder','Learn 150 words',c.wl>=150],['j10','First kanji','Learn 10 kanji',c.jl>=10],['j50','Kanji climber','Learn 50 kanji',c.jl>=50],
 ['s3','On a roll','Reach a 3-day streak',S.best>=3],['s7','One whole week','Reach a 7-day streak',S.best>=7],['s30','Habit formed','Reach a 30-day streak',S.best>=30],
 ['r100','Hundred answers','Answer 100 cards',T>=100],['r1000','Thousand answers','Answer 1,000 cards',T>=1000],['sp','Speed demon','Score 20 or more in a speed round',sp>=20],
 ['mt','Matchmaker','Finish a matching game',Object.keys(S.stats.match).length>0],['st','Bookworm','Finish a story',Object.keys(S.stats.story).length>0],['tk','Conversation starter','Finish a conversation',Object.keys(S.stats.talk).length>0],['nt','Memory maker','Write your own memory trick',Object.keys(S.notes).length>0]]}
function checkBadges(){for(const [id,name,,got] of badgeList())if(got&&!S.badges[id]){S.badges[id]=today();toast('Badge earned: '+name)}}

/* ================= toast + popup ================= */
document.body.insertAdjacentHTML('beforeend',`<style>
#toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;visibility:hidden;background:var(--ink);color:var(--bg);padding:12px 18px;border-radius:12px;font-weight:600;z-index:20;transition:transform .3s,opacity .3s,visibility .3s;max-width:90vw;pointer-events:none}
#toast.on{transform:translate(-50%,0);opacity:1;visibility:visible}
#pop{position:fixed;left:0;right:0;bottom:0;z-index:15;background:var(--bg);border-top:2px solid var(--red);padding:16px max(5vw,16px) calc(16px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgb(0 0 0/.15)}
#pop .in{max-width:700px;margin:0 auto;display:flex;gap:14px;align-items:center}
</style><div id="toast" role="status"></div><div id="pop" hidden></div>`);
let toastT=null;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
function popup(html){const p=$('#pop');p.innerHTML=`<div class="in">${html}<button class="btn sm" data-act="popclose" style="margin-left:auto">Close</button></div>`;p.hidden=false}

/* ================= router ================= */
const ACT={},INPUT={};let CUR={v:'home',arg:null},AFTER=null,TIMERS=[];
const GROUP={cards:'review',test:'course',course:'course',home:'home',review:'review',learn:'learn',kana:'learn',lessons:'learn',lesson:'learn',kwords:'learn',kanji:'learn',numbers:'learn',stories:'learn',story:'learn',talks:'learn',talk:'learn',practice:'practice',drill:'practice',listen:'practice',match:'practice',speed:'practice',build:'practice',spell:'practice',verbs:'practice',reading:'practice',more:'more',dict:'more',phrases:'more',progress:'more',setup:'more'};
const TABS=['learn','course','home','review','practice'];
const ARR=d=>`<svg viewBox="0 0 14 20" aria-hidden="true"><path d="${d<0?'M13 1L1 10l12 9z':'M1 1l12 9L1 19z'}" fill="#8fc1ff" stroke="#0f141e" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
function dock(){const g=GROUP[CUR.v];document.querySelectorAll('.dock .t').forEach(b=>{const on=b.dataset.tab===g;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');b.querySelectorAll('.arr').forEach(a=>a.remove());if(on){const k=TABS.indexOf(g);b.insertAdjacentHTML('beforeend',`<span class="arr l" data-step="-1" ${k>0?'':'hidden'} aria-hidden="true">${ARR(-1)}</span><span class="arr r" data-step="1" ${k<4?'':'hidden'} aria-hidden="true">${ARR(1)}</span>`)}});const m=$('#moreBtn');if(g==='more')m.setAttribute('aria-current','page');else m.removeAttribute('aria-current')}
function tabStep(d){const k=TABS.indexOf(GROUP[CUR.v]);if(k<0)return;const n=TABS[k+d];if(n)location.hash='#'+n}
document.querySelector('.dock').addEventListener('click',e=>{const a=e.target.closest('.arr');if(a){e.stopPropagation();tabStep(+a.dataset.step);return}const t=e.target.closest('.t');if(t){if(location.hash==='#'+t.dataset.tab)scrollTo({top:0,behavior:'smooth'});else location.hash='#'+t.dataset.tab}});
{let sx=0,sy=0,ok=false;const v=document.getElementById('view');v.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;ok=TABS.includes(CUR.v)&&!(CUR.v==='review'&&Q)&&!e.target.closest('input,textarea,select,canvas,.opts,.wk')},{passive:true});v.addEventListener('touchend',e=>{if(!ok)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<45)tabStep(dx<0?1:-1)},{passive:true})}
;
function clearTimers(){TIMERS.forEach(clearInterval);TIMERS=[]}
function route(){clearTimers();CW=null;$('#pop').hidden=true;showEn={};NOTE=null;const h=location.hash.slice(1)||'home',m=h.match(/^(lesson|story|talk)-(\d+)$/),mt=h.match(/^test-([a-z0-9]+)$/);
 CUR=m?{v:m[1],arg:+m[2]}:mt?{v:'test',arg:mt[1]}:{v:VIEWS[h]?h:'home',arg:null};render();scrollTo(0,0)}
function render(){clearTimers();const fn=VIEWS[CUR.v];AFTER=null;$('#view').innerHTML=fn(CUR.arg);
 dock();
 badge();if(AFTER)AFTER()}
function badge(){const n=dueIds().length,b=$('#dueBadge');b.hidden=!n;b.textContent=n>99?'99+':n;const cb=$('#courseBadge');if(cb&&S.course.start){const [d,t]=weekProg(curWeek());cb.hidden=d>=t;cb.textContent=t-d}}
document.addEventListener('click',e=>{const pp=$('#pop');if(!pp.hidden&&!e.target.closest('#pop')&&!e.target.closest('[data-act=look]'))pp.hidden=true;const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);if(s.dataset.heard){const [ln,ix]=s.dataset.heard.split(':');S.course.heard[ln]=Object.assign({},S.course.heard[ln]||{},{[ix]:1});save()}}const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act]){e.preventDefault();ACT[a.dataset.act](a,e)}});
document.addEventListener('input',e=>{const f=e.target.dataset&&e.target.dataset.input;if(f&&INPUT[f])INPUT[f](e.target)});
document.addEventListener('change',e=>{const f=e.target.dataset&&e.target.dataset.change;if(f&&ACT[f])ACT[f](e.target)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const f=e.target.dataset&&e.target.dataset.enter;if(f&&ACT[f]){e.preventDefault();ACT[f](e.target)}});
ACT.popclose=()=>{$('#pop').hidden=true};
const back=(h,l)=>`<a class="back" href="#${h}">← ${l}</a>`;
const tile=(h,g,b,d,extra='')=>`<a class="tile" href="#${h}"><span class="g brush">${g}</span><b>${b}</b><span class="mut">${d}</span>${extra}</a>`;
const ring=(v,max,size=96)=>{const p=Math.min(1,max?v/max:0),C=2*Math.PI*40;return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${v} of ${max}"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="${p>=1?'var(--ok)':'var(--red)'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(p*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="49" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">${v}</text><text x="50" y="68" text-anchor="middle" font-size="12" fill="var(--mut)">of ${max}</text></svg>`};
const SMALLK=/([ぁぃぅぇぉゃゅょゎっァィゥェォャュョヮッ])/g;
const glyphBox=(txt,cls='')=>{const n=[...txt].length,sm=(txt.match(SMALLK)||[]).length,w=n-sm*.4;return `<div class="sq ${cls}"><div class="big brush jp" style="white-space:nowrap;font-size:${Math.min(68,84/w).toFixed(1)}cqw"><span>${esc(txt).replace(SMALLK,'<small style="font-size:.6em">$1</small>')}</span></div></div>`};

/* ================= notes (own memory tricks) ================= */
let NOTE=null;
function noteBox(id,def){const mine=S.notes[id];
 if(NOTE===id)return `<div class="note"><b>Your memory trick</b><textarea id="noteTxt" rows="2" placeholder="Picture something vivid or silly…">${esc(mine||'')}</textarea><div class="row" style="margin-top:6px"><button class="btn sm pri" data-act="notesave" data-id="${esc(id)}">Save</button><button class="btn sm" data-act="notecancel">Cancel</button>${mine?`<button class="btn sm" data-act="notedel" data-id="${esc(id)}">Use default</button>`:''}</div></div>`;
 if(!mine&&!def)return `<div style="margin:8px 0"><button class="btn sm" data-act="noteedit" data-id="${esc(id)}" style="padding:4px 10px;min-height:32px">✎ Add a memory trick</button></div>`;
 return `<div class="note">${mine?`<b>Your trick:</b> ${esc(mine)}`:esc(def||'')}<div><button class="btn sm" data-act="noteedit" data-id="${esc(id)}" style="margin-top:6px;padding:4px 10px;min-height:32px">✎ ${mine?'Edit my trick':'Write my own trick'}</button></div></div>`}
ACT.noteedit=b=>{NOTE=b.dataset.id;render();const t=$('#noteTxt');if(t)t.focus()};
ACT.notecancel=()=>{NOTE=null;render()};
ACT.notesave=b=>{const v=($('#noteTxt').value||'').trim();if(v)S.notes[b.dataset.id]=v;else delete S.notes[b.dataset.id];NOTE=null;save();render()};
ACT.notedel=b=>{delete S.notes[b.dataset.id];NOTE=null;save();render()};

/* ================= HOME ================= */
function vHome(){
 const due=dueIds().length,nl=Math.min(newLeft(),newAvail()),d=S.daily[today()]||{},done=(d.r||0)+(d.p||0),c=counts(),started=Object.keys(S.srs).length>0;
 const nxt=KANA.find(k=>!S.srs[k.id]&&(k.s==='h'||S.set.k));
 const nextL=LESSONS.find(L=>!S.done[L.n]&&unlocked(L.n)),tr=trouble().length,st=streak();
 const story=STORIES.findIndex(s=>S.done[s.after]&&!S.stats.story[s.t]);
 const up=[],cw=curWeek(),[cd,cn]=weekProg(cw);up.push(tile('course','週',`Week ${cw}: ${esc(COURSE[cw-1].t)}`,`Course plan · ${cd} of ${cn} done this week`));
 if(due+nl)up.push(tile('review','復',`Review ${plural(due+nl,'card')}`,`${due} due · ${nl} new`));
 if(nextL)up.push(tile('lesson-'+nextL.n,nextL.n,`Lesson ${nextL.n}: ${esc(nextL.t)}`,esc(nextL.s)));
 {const fw=Object.keys(S.first).filter(id=>S.first[id]===today()&&CARDS[id]&&CARDS[id].t==='word').length;if(fw)up.push(tile('cards','札',`Today’s new words (${fw})`,'Flip through the words you met today'))}
 if(tr)up.push(tile('drill','難',`Trouble cards (${tr})`,'A quick drill of the ones you keep missing'));
 if(story>=0)up.push(tile('story-'+story,'読',`Story: ${STORIES[story].en}`,'Read a short story with what you know'));
 if(up.length<4)up.push(tile('match','合','Matching game','Pair them up against the clock'));
 const earned=badgeList().filter(b=>b[3]).slice(-3);
 return `<style>.hero{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(22px,4vw,52px);align-items:center}.hero .sq{width:100%;max-width:400px;justify-self:center}.sqcap{position:absolute;left:12px;bottom:8px;font-size:14px;color:var(--mut)}
 .today{display:flex;gap:16px;align-items:center;background:var(--card);border-radius:14px;padding:12px 16px;margin-top:20px}.today b{font-size:22px;display:block;line-height:1.1}
 .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:16px 0 0}.stat{background:var(--card);border-radius:12px;padding:10px 12px;font-size:14px;color:var(--mut)}.stat b{display:block;font-size:24px;line-height:1.15;color:var(--ink)}
 @media(max-width:760px){.hero{grid-template-columns:1fr}.hero .sq{max-width:300px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>
 <div class="hero"><div class="sq"><div class="big brush jp">${nxt?nxt.ch:'語'}</div><div class="sqcap">${nxt?(started?'Next new character: ':'Your first character: ')+nxt.r:'Every kana started!'}</div></div>
 <div><h1>${started?'おかえり! Welcome back':'Learn Japanese from zero'}</h1>
 <p class="mut">${!started?'Start with hiragana: 46 characters that spell every sound in Japanese. A few new ones a day, reviewed right before you would forget them.':(due+nl?`You have ${plural(due,'review')} and ${nl} new card${nl===1?'':'s'} waiting today.`:'All caught up on reviews. Try a lesson, a story or a game.')}</p>
 <div class="row"><a class="btn pri" href="${due+nl||!started?'#review':(nextL?'#lesson-'+nextL.n:'#practice')}">${!started?'Start learning':(due+nl?'Review now':(nextL?'Next lesson':'Practice'))}</a><a class="btn" href="#learn">Learn</a><a class="btn" href="#practice">Practice</a></div>
 <div class="today">${ring(done,S.set.goal,84)}<div><b>${done>=S.set.goal?'Daily goal done!':'Today’s goal'}</b><span class="mut small">${done} of ${S.set.goal} answers · ${Math.round(((S.daily[today()]||{}).sec||0)/60)} min today · ${st} day streak${S.freeze?` · ${plural(S.freeze,'streak freeze')}`:''}</span></div></div>
 <div class="stats">${[[c.hl+c.kl,'kana learned'],[c.wl,'words learned'],[c.jl,'kanji learned'],[c.ld+'/'+LESSONS.length,'lessons']].map(([b,l])=>`<div class="stat"><b>${b}</b>${l}</div>`).join('')}</div></div></div>
 <h2 style="margin-top:40px">Up next</h2><div class="tiles">${up.join('')}</div>
 ${earned.length?`<h2 style="margin-top:36px">Latest badges</h2><div class="row">${earned.map(b=>`<span class="chip"><span class="brush" style="color:var(--red)">済</span>${b[1]}</span>`).join('')}<a class="btn sm" href="#progress">All badges</a></div>`:''}`}

/* ================= hubs ================= */
function vLearn(){const c=counts();
 return `<h1>Learn</h1><p class="mut">New material. Everything you learn here can be added to your daily reviews.</p><div class="tiles">
 ${tile('course','週','Course plan',`Week ${curWeek()} of ${COURSE.length} · ${esc(COURSE[curWeek()-1].t)}`)}
 ${tile('kana','あ','Kana chart',`${c.hl+c.kl} of 208 learned · trace, hear, memory tricks`)}
 ${tile('lessons','文','Grammar lessons',`${c.ld} of ${LESSONS.length} passed`)}
 ${tile('kwords','カ','Katakana words',`${KW.length} loanwords like コーヒー and ゲーム`)}
 ${typeof N5!=='undefined'?tile('vocab','語','N5 vocabulary',`${N5.length} core words in ${N5_TOPICS.length} topics`):''}
 ${tile('kanji','漢','Kanji',`${c.jl} of ${KJ.length} learned · picture stories`)}
 ${tile('numbers','数','Numbers, time and dates','Readers, tables, counters and quizzes')}
 ${tile('stories','話','Stories',`${STORIES.length} short reads with tap-to-translate`)}
 ${tile('talks','会','Conversations',`${TALKS.length} scenes: pick the right reply`)}</div>`}
function vPractice(){const tr=trouble().length;
 return `<h1>Practice</h1><p class="mut">Quick games built from what you’ve already seen. They count toward your daily goal and streak.</p><div class="tiles">
 ${tile('drill','難','Trouble cards',tr?`${tr} card${tr===1?'':'s'} you keep missing`:'Nothing yet. Missed cards land here.')}
 ${tile('listen','耳','Listening','Hear it, pick what you heard')}
 ${tile('match','合','Matching game','Pair them up against the clock')}
 ${tile('speed','速','Speed round','60 seconds, as many as you can')}
 ${tile('build','組','Sentence builder','Put the words in the right order')}
 ${tile('spell','書','Spell it','Type or tap the word in Japanese')}
 ${tile('verbs','変','Verb forms','ます, て, ない, た and more')}
 ${tile('reading','読','Word reading','Real words using only kana you know')}
 ${tile('shadow','声','Shadowing','Listen and repeat out loud: speaking practice')}
 ${tile('mock','試','JLPT N5 mock exam','Timed, three sections, real pass marks')}</div>`}
function vMore(){return `<h1>More</h1><div class="tiles">
 ${tile('dict','辞','Dictionary','Search every word, kanji and phrase')}
 ${tile('phrases','句','Phrasebook','Everyday phrases with audio')}
 ${tile('progress','績','Progress and badges','Calendar, streaks and achievements')}
 ${tile('setup','設','Settings and backup','Daily goal, pace, voice, backup')}</div>`}

/* ================= REVIEW + DRILL ================= */
let Q=null;
const aheadIds=()=>{const now=Date.now();return Object.keys(S.srs).filter(id=>CARDS[id]&&S.srs[id].due>now).sort((a,b)=>S.srs[a].due-S.srs[b].due).slice(0,20)};
function extraBtns(){const a=aheadIds().length,m=Math.min(5,newAvail());return (a?`<button class="btn" data-act="start" data-k="ahead">Review ahead (${a})</button>`:'')+(m?`<button class="btn" data-act="start" data-k="more">Learn ${m} more new</button>`:'')}
function startReview(kind){let due=shuffle(dueIds()),nw=newCards(kind==='more'?5:newLeft());if(kind==='ahead'){due=aheadIds();nw=[]}const q=[];let i=0,j=0;
 while(i<due.length||j<nw.length){for(let k=0;k<3&&i<due.length;k++)q.push(due[i++]);if(j<nw.length)q.push(nw[j++])}
 if(!q.length)return;Q={mode:'review',queue:q,done:0,right:0,intro:new Set(),cur:null,phase:'',typed:'',ok:false,fin:false};advance()}
function startDrill(){const ids=trouble().slice(0,15);if(!ids.length)return;Q={mode:'drill',queue:shuffle(ids),done:0,right:0,intro:new Set(),cur:null,phase:'',typed:'',ok:false,fin:false};advance()}
function advance(){if(!Q.queue.length){Q.fin=true;render();return}Q.cur=Q.queue.shift();Q.phase=(Q.mode==='review'&&!S.srs[Q.cur]&&!Q.intro.has(Q.cur))?'intro':'ask';Q.typed='';Q.pending=null;Q.typo=false;NOTE=null;render()}
function applyGrade(g){const id=Q.cur,now=Date.now(),d=dayRec();
 if(g===0)S.miss[id]=(S.miss[id]||0)+1;else if(g>=2&&S.miss[id]){S.miss[id]--;if(!S.miss[id])delete S.miss[id]}
 if(Q.mode==='review'){const isNew=!S.srs[id];if(isNew)S.first[id]=today();S.srs[id]=nextState(S.srs[id],g,now);d.r++;if(isNew)d.n++;if(S.srs[id].due-now<20*MIN)Q.queue.splice(Math.min(4,Q.queue.length),0,id)}
 else{d.p=(d.p||0)+1;if(g>0)rec('c_drill',1,'add');if(g===0){if(S.srs[id])S.srs[id].due=now;Q.queue.splice(Math.min(3,Q.queue.length),0,id)}}
 S.stats.total++;Q.done++;if(g>0)Q.right++;bump();prune();save();badge()}
function cardFace(c){return c.t==='kana'?c.ch:c.t==='kanji'?c.ch:c.t==='gram'?c.en:c.k}
function cardHTML(){
 const id=Q.cur,c=CARDS[id],left=Q.queue.length+1,pct=Q.done/(Q.done+left)*100,txt=cardFace(c);
 let h=`<div class="row" style="justify-content:space-between"><span class="mut">${Q.mode==='drill'?'Trouble drill · ':''}${Q.done} done · ${left} left</span><button class="chip" data-act="quit">End</button></div><div class="bar"><i style="width:${pct.toFixed(1)}%"></i></div><div class="card">`;
 const sayT=c.t==='kanji'?c.exr:c.t==='gram'?c.jp:txt;
 if(c.t==='gram'){const top=`<span class="tag" style="color:var(--ind);border-color:var(--ind)">Grammar · ${esc(c.src)}</span><p style="font-size:22px;font-weight:600;margin:8px 0">${esc(c.en)}</p><p class="mut jp">Pattern: ${esc(c.pat)}</p>`;
  if(Q.phase==='intro')h+=`<span class="tag">New</span>${top}<div class="jp" style="font-size:24px;margin:12px 0">${esc(c.jp)}</div><p style="color:var(--ind)">${esc(c.ro)}</p><div class="row center">${sayBtn(c.jp)}<button class="btn pri" data-act="got" id="mainBtn">Got it</button></div>`;
  else if(Q.phase==='ask')h+=`${top}<p class="mut">Say it in Japanese (out loud or in your head), then check.</p><button class="btn pri" data-act="reveal" id="mainBtn">Show answer</button>`;
  else{const now=Date.now();h+=`${top}<div class="jp" style="font-size:24px;margin:12px 0">${esc(c.jp)}</div><p style="color:var(--ind)">${esc(c.ro)}</p><div class="row center">${sayBtn(c.jp)}</div>`+(Q.mode==='drill'?`<div class="grades" style="grid-template-columns:1fr 1fr"><button class="btn" data-act="grade" data-g="0">Missed it</button><button class="btn pri" data-act="grade" data-g="2">Got it</button></div>`:`<div class="grades">${['Again','Hard','Good','Easy'].map((l,g)=>`<button class="btn ${g===2?'pri':''}" data-act="grade" data-g="${g}">${l}<small>${fmt(nextState(S.srs[id],g,now).due-now)}</small></button>`).join('')}</div>`)}
  return h+'</div>'}
 const details=()=>c.t==='kana'?`<div class="ans">${esc(c.r)}</div>${noteBox(id,kanaMnem(c))}`
  :c.t==='kanji'?`<div class="mean">${esc(c.en)}</div><p class="mut small">On: ${esc(c.on)} · Kun: ${esc(c.kun)}</p><p class="jp">${esc(c.ex)} <span class="mut">(${esc(c.exr)})</span> · ${esc(c.exm)}</p>${noteBox(id,c.story)}`
  :`<div class="mean">${esc(c.en)}</div><p class="mut">${esc(c.r)}${c.kj?` · <span class="jp">${esc(c.kj)}</span>`:''} · ${esc(c.src)}</p>${noteBox(id,'')}`;
 if(Q.phase==='intro'){h+=`<span class="tag">New</span>${glyphBox(txt)}${details()}<div class="row center">${sayBtn(sayT)}<button class="btn pri" data-act="got" id="mainBtn">Got it</button></div>`}
 else if(c.t==='kana'){
  if(Q.phase==='ask')h+=`${glyphBox(txt)}<label for="ans" class="mut" style="display:block">Type the romaji</label><input id="ans" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" data-enter="check"><div class="row center"><button class="btn" data-act="dk">Don’t know</button><button class="btn pri" data-act="check">Check</button></div>`;
  else h+=`${glyphBox(txt)}<p class="${Q.ok?'ok':'no'}">${Q.typo?'Counted as correct':Q.ok?'Correct':(Q.typed?'You typed “'+esc(Q.typed)+'”':'Here it is')}</p>${!Q.ok&&Q.typed?'<button class="btn sm" data-act="typo" style="margin-bottom:8px">I knew it, just mistyped</button>':''}${details()}<div class="row center">${sayBtn(sayT)}<button class="btn pri" data-act="next" id="mainBtn">Next</button></div>`}
 else{h+=glyphBox(txt);
  if(Q.phase==='ask')h+=`<p class="mut">${c.t==='kanji'?'What does it mean, and how is it read?':'What does it mean?'}</p><div class="row center">${c.t==='kanji'?'':sayBtn(sayT)}<button class="btn pri" data-act="reveal" id="mainBtn">Show answer</button></div>`;
  else{h+=details()+`<div class="row center">${sayBtn(sayT)}</div>`;const now=Date.now();
   h+=Q.mode==='drill'?`<div class="grades" style="grid-template-columns:1fr 1fr"><button class="btn" data-act="grade" data-g="0">Missed it</button><button class="btn pri" data-act="grade" data-g="2">Got it</button></div>`
   :`<div class="grades">${['Again','Hard','Good','Easy'].map((l,g)=>`<button class="btn ${g===2?'pri':''}" data-act="grade" data-g="${g}">${l}<small>${fmt(nextState(S.srs[id],g,now).due-now)}</small></button>`).join('')}</div>`}}
 return h+'</div>'}
function sessionEnd(){const p=Q.done?Math.round(Q.right/Q.done*100):0;return `<div class="empty-st"><div class="seal brush" style="width:64px;height:64px;font-size:34px;margin:0 auto 12px;border-radius:12px">済</div><h2>${Q.mode==='drill'?'Drill complete':'Session complete'}</h2><p class="mut">${Q.done} answers · ${p}% right · ${streak()} day streak</p><div class="row center"><button class="btn pri" data-act="quit">Done</button>${Q.mode==='review'?extraBtns():'<a class="btn" href="#practice">Practice</a>'}</div>${Q.mode==='review'?'<p class="small mut" style="margin-top:12px">Want more? Review ahead goes over cards that aren’t due yet. Learn more adds new cards beyond today’s limit.</p>':''}</div>`}
function afterCard(){AFTER=()=>{const a=$('#ans');if(a)a.focus({preventScroll:true});else{const m=$('#mainBtn');if(m)m.focus({preventScroll:true})}}}
function vReview(){
 if(Q&&Q.mode==='review'){if(Q.fin)return `<div class="narrow">${sessionEnd()}</div>`;afterCard();return `<div class="narrow">${cardHTML()}</div>`}
 const due=dueIds().length,nl=Math.min(newLeft(),newAvail()),nextDue=Object.values(S.srs).reduce((m,c)=>Math.min(m,c.due),Infinity),tr=trouble().length;
 const decks=[['h','Hiragana'],['k','Katakana'],['v','Lesson words'],['w','Katakana words'],['n','N5 words'],['g','Grammar sentences'],['j','Kanji']].map(([k,l])=>`<button class="chip" data-act="deck" data-k="${k}" aria-pressed="${!!S.set[k]}">${l}</button>`).join('');
 const per=[3,5,8,10,15,20,30].map(n=>`<option value="${n}" ${n===S.set.per?'selected':''}>${n}</option>`).join('');
 const first=newCards(1)[0];
 return `<div class="narrow">${segRC('review')}<h1>Review</h1><p class="mut">${due} due now · ${nl} new today</p>
 <div class="chips">${decks}<label class="chip">New per day <select data-change="per">${per}</select></label></div>
 ${S.set.v&&!lessonsDone()?'<p class="small mut">Lesson words join once you pass a lesson.</p>':''}
 ${due+nl?`<div class="card">${glyphBox(due?'復習':cardFace(CARDS[first]))}<p>${due?`${plural(due,'card')} to review${nl?` and ${nl} new`:''}.`:`${nl} new card${nl===1?'':'s'} to meet.`} New cards are shown to you first, then tested a little later.</p><div class="row center"><button class="btn pri" data-act="start">Start · ${due+nl} cards</button>${aheadIds().length?`<button class="btn" data-act="start" data-k="ahead">Review ahead (${aheadIds().length})</button>`:''}</div></div>`
 :`<div class="empty-st"><h2>All caught up</h2><p class="mut">${isFinite(nextDue)?'Next review in '+fmt(nextDue-Date.now())+'.':'Turn on a deck above to begin.'}</p><div class="row center">${extraBtns()}<a class="btn" href="#practice">Practice instead</a></div><p class="small mut" style="margin-top:12px">Review ahead goes over cards that aren’t due yet. Learn more adds new cards beyond today’s limit.</p></div>`}
 ${tr?`<p style="margin-top:16px"><a class="btn" href="#drill">Drill ${plural(tr,'trouble card')}</a></p>`:''}
 <p class="small mut" style="margin-top:18px">Kana cards: type the romaji. Word and kanji cards: recall it, then rate yourself honestly. A small daily number of new cards sticks far better than a big pile. Tip: say each answer out loud.</p></div>`}
function vDrill(){
 if(Q&&Q.mode==='drill'){if(Q.fin)return `<div class="narrow">${sessionEnd()}</div>`;afterCard();return `<div class="narrow">${cardHTML()}</div>`}
 const tr=trouble();
 return `<div class="narrow">${back('practice','Practice')}<h1>Trouble cards</h1><p class="mut">Cards you’ve missed land here. Get one right and it climbs out; miss it and it comes straight back.</p>
 ${tr.length?`<div class="list">${tr.slice(0,15).map(id=>{const c=CARDS[id];return `<div class="li"><span class="j jp" style="min-width:3em">${esc(cardFace(c))}</span><span class="e">${esc(c.t==='kana'?c.r:c.en)}</span><span class="mut small" style="margin-left:auto">missed ${S.miss[id]}×</span></div>`}).join('')}</div><p><button class="btn pri" data-act="drill">Start drill</button></p>`
 :'<div class="empty-st"><h2>No trouble cards</h2><p class="mut">Nice. Any card you miss in a review will show up here.</p></div>'}</div>`}
ACT.deck=b=>{S.set[b.dataset.k]=!S.set[b.dataset.k];save();render()};
ACT.per=el=>{S.set.per=+el.value;save();render()};
ACT.start=b=>startReview(b.dataset.k);ACT.drill=()=>startDrill();
ACT.quit=()=>{if(Q&&Q.pending!=null)applyGrade(Q.pending);Q=null;render()};
ACT.got=()=>{Q.intro.add(Q.cur);Q.queue.splice(Math.min(2,Q.queue.length),0,Q.cur);advance()};
function checkKana(dk){const c=CARDS[Q.cur],v=dk?'':(($('#ans')||{}).value||'').trim().toLowerCase().replace(/\s+/g,'');
 Q.typed=v;Q.ok=!!v&&(v===c.r||(ALT[c.r]||[]).includes(v));Q.phase='show';Q.pending=Q.ok?2:0;render();say(c.ch)}
ACT.check=()=>checkKana(false);ACT.dk=()=>checkKana(true);ACT.next=()=>{if(Q.pending!=null){applyGrade(Q.pending);Q.pending=null}advance()};
ACT.typo=()=>{Q.ok=true;Q.typo=true;Q.pending=2;render()};
ACT.reveal=()=>{Q.phase='show';render();const c=CARDS[Q.cur];say(c.t==='kanji'?c.exr:c.t==='gram'?c.jp:c.k)};
ACT.grade=b=>{applyGrade(+b.dataset.g);advance()};


/* ================= stroke order (KanjiVG data, CC BY-SA 3.0) ================= */
const SVGC={},PAL=['#d23a2a','#2f6fd6','#2e9a63','#8b5bd6','#e08a1c','#0f8f9a','#c2418f','#6b7a1f'];
async function strokeData(ch){if(SVGC[ch])return SVGC[ch];const cp=ch.codePointAt(0).toString(16).padStart(5,'0');
 const r=await fetch(`https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${cp}.svg`);if(!r.ok)throw new Error('no data');
 const doc=new DOMParser().parseFromString(await r.text(),'image/svg+xml');
 const paths=[...doc.querySelectorAll('path')].map(p=>({id:p.getAttribute('id')||'',d:p.getAttribute('d')})).filter(p=>/-s\d+$/.test(p.id)).sort((a,b)=>+a.id.split('-s').pop()-+b.id.split('-s').pop()).map(p=>p.d);
 const nums=[...doc.querySelectorAll('text')].map(t=>{const m=(t.getAttribute('transform')||'').match(/matrix\(1 0 0 1 ([\d.]+) ([\d.]+)\)/);return m?[+m[1],+m[2]]:null});
 return SVGC[ch]={paths,nums}}
const SAFE_D=/^[MmCcSsLlHhVvZzQqTtAa0-9.,\s-]+$/;
async function mountStrokes(el,txt){const chars=[...txt];
 try{const data=await Promise.all(chars.map(strokeData));if(!el.isConnected)return;
  let g='';data.forEach((d,ci)=>{const ps=d.paths.filter(p=>SAFE_D.test(p));g+=`<g transform="translate(${ci*109} 0)">`+ps.map(p=>`<path class="sb" d="${p}"/>`).join('')+ps.map(p=>`<path class="sa" d="${p}"/>`).join('')+`<g class="mk"></g>`+ps.map((p,i)=>d.nums[i]?`<text class="sn" x="${d.nums[i][0]}" y="${d.nums[i][1]}" fill="${PAL[i%PAL.length]}">${i+1}</text>`:'').join('')+'</g>'});
  el.innerHTML=`<svg viewBox="0 0 ${109*chars.length} 109" preserveAspectRatio="xMidYMid meet" aria-label="Stroke order">${g}</svg>`;
  el.querySelectorAll('svg>g').forEach(G=>{const mk=G.querySelector('.mk');let h='';G.querySelectorAll('path.sb').forEach((p,i)=>{const L=p.getTotalLength(),a=p.getPointAtLength(0),b=p.getPointAtLength(Math.min(9,L)),c=PAL[i%PAL.length],ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
   h+=`<circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="2.8" fill="${c}"/><path d="M-3.2,-3.2L3.2,0L-3.2,3.2z" fill="${c}" transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${ang.toFixed(0)})"/>`});mk.innerHTML=h});
  el.classList.add('has')}catch(e){if(el.isConnected){el.classList.remove('has');const n=el.querySelector('.nofetch');if(n)n.hidden=false}}}
function playStrokes(el){const ps=[...el.querySelectorAll('path.sa')];if(!ps.length)return;ps.forEach(p=>{const L=p.getTotalLength();p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.style.opacity=1});el.getBoundingClientRect();let t=0;
 ps.forEach(p=>{const L=p.getTotalLength(),dur=Math.max(350,L*10);setTimeout(()=>{p.style.transition=`stroke-dashoffset ${dur}ms linear`;p.style.strokeDashoffset=0},t);t+=dur+180})}
const strokeCSS=`<style>.guide.has{font-size:0!important;opacity:1!important}.guide.has svg{width:100%;height:100%;display:block}.guide .fb{opacity:.17}.guide.has .fb{display:none}
.guide .sb{fill:none;stroke:var(--ink);stroke-opacity:.16;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.guide.strong .sb{stroke-opacity:.85;stroke-width:4}
.guide .sa{fill:none;stroke:var(--red);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;opacity:0}.guide .sn{font:700 8px Inter,sans-serif}.guide.off{opacity:0!important}
.credit{font-size:12px;color:var(--mut)}.credit a{color:inherit}</style>`;
const CREDIT='<p class="credit">Stroke order data: <a href="https://kanjivg.tagaini.net">KanjiVG</a> by Ulrich Apel, CC BY-SA 3.0. Loads once with internet, then works offline.</p>';
ACT.play=b=>{const el=document.getElementById(b.dataset.el);if(el)playStrokes(el)};

/* ================= FLASHCARDS ================= */
let FC={kind:'words',deck:'today',i:0,flip:false,rev:false,order:null};
const segRC=cur=>`<div class="seg" style="display:inline-flex;border:1.5px solid var(--ink);border-radius:999px;padding:3px;margin-bottom:14px"><a href="#review" style="padding:8px 18px;border-radius:999px;font-weight:600;text-decoration:none;${cur==='review'?'background:var(--ink);color:var(--bg)':'color:inherit'}">Review</a><a href="#cards" style="padding:8px 18px;border-radius:999px;font-weight:600;text-decoration:none;${cur==='cards'?'background:var(--ink);color:var(--bg)':'color:inherit'}">Flashcards</a></div>`;
const FC_KINDS=[['words','Words'],['kana','Kana'],['kanji','Kanji']];
const FC_DECKS={words:[['today','Today’s new'],['week','This week'],['trouble','Trouble'],['lessons','Lesson words'],['kata','Katakana words'],['n5','N5 words'],['all','All words']],
 kana:[['today','Today’s new'],['week','This week'],['trouble','Trouble'],['hira','Hiragana'],['kata','Katakana']],
 kanji:[['today','Today’s new'],['week','This week'],['trouble','Trouble'],['all','All kanji']]};
function fcIds(kind,deck){const t=today(),wk=dstr(new Date(Date.now()-6*DAY));
 const type=kind==='words'?'word':kind,started=Object.keys(S.srs).filter(id=>CARDS[id]&&CARDS[id].t===type);
 let pool=started;if(kind==='words'){const set=new Set(started);doneVocab().forEach(v=>set.add(v.id));pool=[...set]}
 const byNew=a=>a.sort((x,y)=>(S.first[y]||'').localeCompare(S.first[x]||''));
 switch(deck){case 'today':return started.filter(id=>S.first[id]===t);case 'week':return byNew(started.filter(id=>(S.first[id]||'')>=wk));
  case 'trouble':return trouble().filter(id=>CARDS[id].t===type);
  case 'lessons':return pool.filter(id=>id.startsWith('v:')).sort((a,b)=>CARDS[a].n-CARDS[b].n);
  case 'kata':return kind==='words'?pool.filter(id=>id.startsWith('w:')):pool.filter(id=>CARDS[id].s==='k');
  case 'hira':return pool.filter(id=>CARDS[id].s==='h');
  case 'n5':return pool.filter(id=>id.startsWith('n:'));
  default:return pool}}
function fcFace(c,front){const jp=c.t==='word'?c.k:c.ch;
 if(front)return FC.rev?`<div class="mut small">What’s the Japanese?</div><div style="font-size:30px;font-weight:700;margin-top:10px">${esc(c.t==='kana'?c.r:c.en)}</div>`:glyphBox(jp);
 const body=c.t==='kana'?`<div class="ans">${esc(c.r)}</div>${S.notes[c.id]?`<p><b>Your trick:</b> ${esc(S.notes[c.id])}</p>`:`<p>${esc(kanaMnem(c))}</p>`}`
  :c.t==='kanji'?`<div class="mean">${esc(c.en)}</div><p class="mut small">On: ${esc(c.on)} · Kun: ${esc(c.kun)}</p><p class="jp">${esc(c.ex)} (${esc(c.exr)}) · ${esc(c.exm)}</p><p class="small">${esc(S.notes[c.id]||c.story)}</p>`
  :`<div class="mean">${esc(c.en)}</div><p class="mut">${esc(c.r)}${c.kj?` · <span class="jp">${esc(c.kj)}</span>`:''}</p>${S.notes[c.id]?`<p class="small"><b>Your trick:</b> ${esc(S.notes[c.id])}</p>`:''}`;
 return (FC.rev?glyphBox(jp):`<div class="jp" style="font-size:40px;line-height:1.2;margin-bottom:6px">${esc(jp)}</div>`)+body}
function vCards(){
 const tag=FC.kind+'/'+FC.deck;if(!FC.order||FC.order.tag!==tag){const ids=fcIds(FC.kind,FC.deck);FC.order=Object.assign(ids,{tag});FC.i=0;FC.flip=false}
 const ids=FC.order,n=ids.length,kinds=`<div class="seg" style="display:flex;border:1.5px solid var(--line);border-radius:12px;padding:3px;margin:4px 0 6px">${FC_KINDS.map(([k,l])=>`<button data-act="fckind" data-k="${k}" style="flex:1;border:0;border-radius:9px;min-height:42px;font-weight:700;${FC.kind===k?'background:var(--ink);color:var(--bg)':'background:none'}">${l}</button>`).join('')}</div>`,chips=FC_DECKS[FC.kind].map(([k,l])=>{const c=fcIds(FC.kind,k).length;return `<button class="chip" data-act="fcdeck" data-k="${k}" aria-pressed="${FC.deck===k}">${l} <span class="mut" style="font-weight:400">${c}</span></button>`}).join('');
 let h=`<style>.fc{perspective:1200px;margin:6px auto 0;max-width:420px}.fc .in{position:relative;min-height:400px;transition:transform .45s;transform-style:preserve-3d;cursor:pointer}.fc.on .in{transform:rotateY(180deg)}
 .fc .f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border:1.5px solid var(--line);border-radius:18px;background:var(--bg);padding:24px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 6px 0 var(--line)}
 .fc .f .sq{width:min(100%,220px);margin:0 auto}.fc .b{transform:rotateY(180deg);overflow:auto}.fc .hint{position:absolute;bottom:12px;left:0;right:0;font-size:13px;color:var(--mut)}</style>
 <div class="narrow">${segRC('cards')}<h1>Flashcards</h1><p class="mut">Flip through what you’ve learned as much as you like; it doesn’t change your review schedule. Words, kana and kanji are kept in separate piles.</p>${kinds}<div class="chips">${chips}</div>`;
 if(!n)return h+`<div class="empty-st"><h2>No cards here yet</h2><p class="mut">${FC.kind==='words'?(FC.deck==='today'||FC.deck==='week'?'New words arrive once you pass a lesson and meet its words in Review.':'Pass a lesson and its words show up here.'):FC.kind==='kanji'?'Switch on Kanji in Review to start collecting kanji.':'Meet new kana in Review (or through your Course) and they’ll show up here.'}</p><a class="btn pri" href="#review">Go to Review</a></div></div>`;
 const c=CARDS[ids[FC.i%n]],jp=c.t==='word'?c.k:c.t==='kanji'?c.exr:c.ch;
 h+=`<div class="row" style="justify-content:space-between"><b>${FC.i%n+1} / ${n}</b><div class="row"><button class="chip" data-act="fcrev" aria-pressed="${FC.rev}">English first</button><button class="chip" data-act="fcshuf">Shuffle</button></div></div>
 <div class="fc ${FC.flip?'on':''}" id="fc"><div class="in" data-act="fcflip"><div class="f">${fcFace(c,true)}<div class="hint">Tap to flip</div></div><div class="f b">${fcFace(c,false)}</div></div></div>
 <div class="row center" style="margin-top:18px"><button class="btn" data-act="fcstep" data-d="-1" aria-label="Previous card">←</button>${sayBtn(jp)}<button class="btn" data-act="fctricky">Still tricky</button><button class="btn pri" data-act="fcstep" data-d="1" aria-label="Next card">Next →</button></div>
 <p class="small mut center" style="margin-top:10px">Swipe the card left or right to move. “Still tricky” sends it to your Trouble cards.</p></div>`;
 AFTER=()=>{const el=$('#fc');if(!el)return;let sx=0;el.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60){fcMove(dx<0?1:-1)}},{passive:true})};
 return h+''}
function fcMove(d){const n=FC.order.length;if(!n)return;FC.i=(FC.i+d+n)%n;FC.flip=false;render()}
ACT.fcdeck=b=>{FC.deck=b.dataset.k;FC.order=null;render()};
ACT.fckind=b=>{FC.kind=b.dataset.k;FC.deck=FC.kind==='words'&&!fcIds('words','today').length?'all':'today';FC.order=null;render()};
ACT.fcflip=()=>{FC.flip=!FC.flip;const el=$('#fc');if(el)el.classList.toggle('on',FC.flip);if(FC.flip){const c=CARDS[FC.order[FC.i%FC.order.length]];say(c.t==='word'?c.k:c.t==='kanji'?c.exr:c.ch)}};
ACT.fcstep=b=>fcMove(+b.dataset.d);
ACT.fcshuf=()=>{const s=shuffle(FC.order);FC.order=Object.assign(s,{deck:FC.deck});FC.i=0;FC.flip=false;render();toast('Shuffled')};
ACT.fcrev=()=>{FC.rev=!FC.rev;FC.flip=false;render()};
ACT.fctricky=()=>{const id=FC.order[FC.i%FC.order.length];S.miss[id]=(S.miss[id]||0)+1;save();toast('Added to Trouble cards');fcMove(1)};

/* ================= KANA CHART ================= */
let kScript='h',kId='h:あ',guideOn=true,roCv=null;
function cellHTML(c){if(!c)return '<div class="kc empty"></div>';const ch=kScript==='h'?c.h:kata(c.h),id=kScript+':'+ch;
 return `<button class="kc jp ${cardStat(id)}" data-act="kpick" data-id="${id}" aria-pressed="${id===kId}"><span class="g">${ch}</span><span class="r">${c.r}</span></button>`}
function vKana(){const c=CARDS[kId];AFTER=()=>{setupPad();mountStrokes($('#kguide'),c.ch)};
 return `<style>.kgrid{display:grid;grid-template-columns:minmax(0,350px) minmax(0,1fr);gap:clamp(20px,4vw,44px);align-items:start}.pad{position:sticky;top:76px}
 .pad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}.guide{position:absolute;inset:0;display:grid;place-items:center;font-size:68cqw;line-height:1;opacity:.17;pointer-events:none;white-space:nowrap}.guide.off{opacity:0}
 .seg{display:inline-flex;border:1.5px solid var(--ink);border-radius:999px;padding:3px}.seg button{border:0;background:none;border-radius:999px;padding:8px 16px;min-height:38px;font-weight:600}.seg button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
 .ktab{display:grid;gap:6px;margin:10px 0 8px}.ktab.c5{grid-template-columns:repeat(5,minmax(0,1fr))}.ktab.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
 .kc{border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:8px 2px 6px;text-align:center;min-height:62px;position:relative}.kc .g{display:block;font-size:27px;line-height:1.15}.kc .r{font-size:13px;color:var(--mut)}
 .kc[aria-pressed=true]{border-color:var(--red);box-shadow:inset 0 0 0 1.5px var(--red)}.kc.seen::after,.kc.learned::after{content:"";position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--ind)}.kc.learned::after{background:var(--ok)}.kc.empty{visibility:hidden}
 .tip .w{display:flex;gap:10px;align-items:center;margin-top:8px}@media(max-width:760px){.kgrid{grid-template-columns:1fr}.pad{position:static;max-width:400px}}</style>
 ${strokeCSS}<div class="kgrid"><div class="pad" id="pad"><div class="sq"><div class="guide brush ${guideOn?'':'off'}" id="kguide" style="${c.ch.length>1?'font-size:44cqw':''}"><span class="fb">${c.ch}</span></div><canvas id="cv" aria-label="Tracing pad: draw over the faint character"></canvas></div>
 <div style="display:flex;align-items:baseline;gap:12px;margin:12px 0 2px"><span style="font-size:34px;font-weight:700">${c.r}</span><span class="mut">${c.s==='h'?'hiragana':'katakana'} · ${({basic:'basic',daku:'voiced',yoon:'combination'})[c.g]}</span></div>
 ${noteBox(kId,kanaMnem(c))}
 <div class="row"><button class="btn" data-act="kstep" data-d="-1" aria-label="Previous character">←</button><button class="btn" data-say="${c.ch}">${SPK} Hear it</button><button class="btn" data-act="play" data-el="kguide">▶ Stroke order</button><button class="btn" data-act="kclear">Clear</button><button class="btn" data-act="kguide">${guideOn?'Hide guide':'Show guide'}</button><button class="btn" data-act="kstep" data-d="1" aria-label="Next character">→</button></div><p class="small mut" style="margin:10px 0 0">Numbers show the order; the colored dot and arrow show where each stroke starts and which way it goes.</p>${CREDIT}</div>
 <div><div class="row" style="justify-content:space-between"><h2 style="margin:0">Kana chart</h2><div class="seg"><button data-act="kseg" data-s="h" aria-pressed="${kScript==='h'}">Hiragana</button><button data-act="kseg" data-s="k" aria-pressed="${kScript==='k'}">Katakana</button></div></div>
 <p class="mut">Tap a character to hear it and trace it. Blue dot: in your reviews. Green: learned. Say each one out loud as you trace it.</p>
 <h3>Basic sounds</h3><div class="ktab c5">${BASIC.flat().map(cellHTML).join('')}</div>
 <h3>Voiced sounds ゛ ゜</h3><div class="tip">Two small ticks ゛ make a sound voiced: k→g, s→z, t→d, h→b. A small circle ゜ turns h into p. ぢ and づ sound like じ and ず and are rare.</div>
 <div class="ktab c5">${DAKU.flat().map(cellHTML).join('')}</div>
 <h3>Combinations</h3><div class="tip">A small ゃ ゅ ょ after an “i” kana blends into one beat: き + ゃ = kya, not ki-ya. It matters: びょういん (byōin) is a hospital, びよういん (biyōin) is a hair salon.
 <div class="w">${sayBtn('びょういん')}<span class="jp">びょういん · hospital</span></div><div class="w">${sayBtn('びよういん')}<span class="jp">びよういん · hair salon</span></div></div>
 <div class="ktab c3">${YOON.flat().map(cellHTML).join('')}</div>
 <h3>Two more spelling rules</h3><div class="tip"><b>Small っ</b> doubles the next consonant with a tiny pause.<div class="w">${sayBtn('きって')}<span class="jp">きって · kitte · stamp</span></div><div class="w">${sayBtn('きて')}<span class="jp">きて · kite · come</span></div></div>
 <div class="tip"><b>Long vowels</b> are held twice as long. Hiragana adds a vowel; katakana uses a dash ー.<div class="w">${sayBtn('おかあさん')}<span class="jp">おかあさん · okāsan · mother</span></div><div class="w">${sayBtn('せんせい')}<span class="jp">せんせい · sensē · teacher (えい is said ē)</span></div><div class="w">${sayBtn('コーヒー')}<span class="jp">コーヒー · kōhī · coffee</span></div></div>
 </div></div>`}
function setupPad(){const cv=$('#cv');if(!cv)return;const cx=cv.getContext('2d');let drawing=false;
 const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;const d=devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cx.setTransform(d,0,0,d,0,0);cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=Math.max(7,r.width/24)};
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{drawing=true;S.course.traced[CARDS[kId].ch]=1;cv.setPointerCapture(e.pointerId);cx.strokeStyle=getComputedStyle(document.body).color;const [x,y]=pos(e);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+.1,y+.1);cx.stroke()};
 cv.onpointermove=e=>{if(!drawing)return;const [x,y]=pos(e);cx.lineTo(x,y);cx.stroke()};
 cv.onpointerup=cv.onpointercancel=()=>{if(drawing)save();drawing=false};
 if(roCv)roCv.disconnect();roCv=new ResizeObserver(size);roCv.observe(cv);size()}
ACT.kpick=b=>{kId=b.dataset.id;NOTE=null;render();say(CARDS[kId].ch);if(innerWidth<760)$('#pad').scrollIntoView({behavior:'smooth',block:'start'})};
ACT.kseg=b=>{kScript=b.dataset.s;const c=CARDS[kId];kId=kScript+':'+(kScript==='h'?hira(c.ch):kata(c.ch));render()};
ACT.kstep=b=>{const list=KANA.filter(k=>k.s===kScript),i=list.findIndex(k=>k.id===kId);kId=list[(i+ +b.dataset.d+list.length)%list.length].id;render();say(CARDS[kId].ch)};
ACT.kclear=()=>{const cv=$('#cv');if(cv)cv.getContext('2d').clearRect(0,0,cv.width,cv.height)};
ACT.kguide=()=>{guideOn=!guideOn;render()};

/* ================= LESSONS ================= */
let LQ=null;
function vLessons(){return `<h1>Grammar lessons</h1><p class="mut" style="max-width:62ch">Each lesson teaches a pattern, a handful of words and a short quiz. Score 4 of 5 to stamp it complete, unlock the next one and send its words to your reviews.</p>
 <div class="tiles">${LESSONS.map(L=>{const ok=unlocked(L.n),d=S.done[L.n];return `<a class="tile ${ok?'':'locked'}" href="#lesson-${L.n}" ${ok?'':'aria-disabled="true" tabindex="-1"'} style="padding-right:66px"><span class="mut small" style="font-weight:600">Lesson ${L.n}${ok?'':' · locked'}</span><b>${esc(L.t)}</b><span class="mut jp">${esc(L.s)}</span>${d?'<span class="stamp brush" aria-label="Completed">済</span>':''}</a>`}).join('')}</div>`}
function vLesson(n){const L=LESSONS.find(l=>l.n===n);if(JUMPQ){JUMPQ=false;AFTER=()=>{const qz=$('#quiz');if(qz)qz.scrollIntoView({block:'start'})}}
 if(!L||!unlocked(n))return `${back('lessons','All lessons')}<h1>Not unlocked yet</h1><p class="mut">Pass the lesson before this one first.</p>`;
 if(!LQ||LQ.n!==n)LQ={n,picks:{},order:L.quiz.map(()=>shuffle([1,2,3,4]))};
 let exI=0;const ex=e=>`<div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0">${sayBtn(e[0].replace(/[〜＿]/g,'')).replace('<button ',`<button data-heard="${n}:${exI++}" `)}<div><div class="jp" style="font-size:21px;line-height:1.4">${esc(e[0])}</div>${S.set.romaji?`<div style="color:var(--ind);font-size:15px">${esc(e[1])}</div>`:''}<div class="mut" style="font-size:15px">${esc(e[2])}</div></div></div>`;
 return `<div class="narrow">${back('lessons','All lessons')}<p class="mut" style="margin:6px 0 2px;font-weight:600">Lesson ${L.n}${S.done[n]?' · completed':''}</p><h1>${esc(L.t)}</h1>
 <div class="row" style="margin-bottom:12px"><span class="mut jp">${esc(L.s)}</span><button class="chip" data-act="rotog" aria-pressed="${S.set.romaji}" style="margin-left:auto">Romaji ${S.set.romaji?'on':'off'}</button></div>${typeof lessonTop==='function'?lessonTop(n):''}
 ${L.pts.map(p=>`<div style="border-top:1px solid var(--line);padding:20px 0 8px"><h2 style="font-size:22px">${esc(p.h)}</h2><div class="jp" style="display:inline-block;background:var(--card);border-radius:8px;padding:6px 12px;font-size:20px;margin:2px 0 8px">${esc(p.p)}</div><p>${esc(p.x)}</p>${p.ex.map(ex).join('')}</div>`).join('')}
 <div style="border-top:1px solid var(--line);padding:20px 0 8px"><h2 style="font-size:22px">Words in this lesson</h2><div class="list">${VOCAB.filter(v=>v.n===n).map(v=>`<div class="li"><span class="dot ${cardStat(v.id)}"></span>${sayBtn(v.k)}<div><span class="j jp">${esc(v.k)}</span>${v.kj?` <span class="mut small jp">${esc(v.kj)}</span>`:''}${S.set.romaji?`<div class="r">${esc(v.r)}</div>`:''}</div><span class="e" style="margin-left:auto;text-align:right">${esc(v.en)}</span></div>`).join('')}</div></div>
 ${typeof lessonBottom==='function'?lessonBottom(n):''}<div style="border-top:1px solid var(--line);padding:20px 0 8px"><h2 style="font-size:22px">Quiz</h2><div id="quiz">${quizHTML(L)}</div></div></div>`}
function quizHTML(L){const p=LQ.picks,all=L.quiz.every((q,i)=>p[i]!=null),score=L.quiz.filter((q,i)=>p[i]===1).length;
 let h=L.quiz.map((q,i)=>`<div style="margin:18px 0"><p class="jp" style="font-weight:600;margin:0">${i+1}. ${esc(q[0])}</p><div class="opts">${LQ.order[i].map(o=>{let cl='';if(p[i]!=null){if(o===1)cl='right';else if(p[i]===o)cl='wrong'}return `<button class="opt jp ${cl}" data-act="qpick" data-q="${i}" data-o="${o}">${esc(q[o])}</button>`}).join('')}</div></div>`).join('');
 if(all){const pass=score>=4,nx=LESSONS.find(l=>l.n===L.n+1);
  h+=`<div class="tip" style="padding:18px"><h3 style="margin-top:0">${score} of ${L.quiz.length} right${pass?' · lesson complete':''}</h3><p>${pass?`The ${L.vocab.length} words from this lesson are now in your reviews${S.set.v?'':' (switch on “Lesson words” in Review)'}.`:'You need 4 of 5 to pass. Read the examples once more, out loud, and try again.'}</p><div class="row">${pass?(nx?`<a class="btn pri" href="#lesson-${nx.n}">Lesson ${nx.n}</a>`:'')+'<a class="btn" href="#review">Review words</a>':''}<button class="btn" data-act="qretry">Retake quiz</button></div></div>`}
 return h}
ACT.rotog=()=>{S.set.romaji=!S.set.romaji;save();render()};
ACT.qretry=()=>{const L=LESSONS.find(l=>l.n===LQ.n);LQ.picks={};LQ.order=L.quiz.map(()=>shuffle([1,2,3,4]));$('#quiz').innerHTML=quizHTML(L)};
ACT.qpick=b=>{const L=LESSONS.find(l=>l.n===LQ.n),i=+b.dataset.q;if(LQ.picks[i]!=null)return;LQ.picks[i]=+b.dataset.o;
 const all=L.quiz.every((q,k)=>LQ.picks[k]!=null),score=L.quiz.filter((q,k)=>LQ.picks[k]===1).length;
 if(all)rec('quiz_'+L.n,score);if(all&&score>=4&&!S.done[L.n]){S.done[L.n]={score,at:today()};bump();save()}else if(all)save();
 $('#quiz').innerHTML=quizHTML(L)};

/* ================= KATAKANA WORDS ================= */
function vKwords(){return `<div class="narrow">${back('learn','Learn')}<h1>Katakana words</h1><p class="mut">Katakana mostly spells words borrowed from other languages, so many of these will sound familiar once you read them out. Long vowels use a dash ー.</p>
 <div class="chips"><button class="chip" data-act="deck" data-k="w" aria-pressed="${!!S.set.w}">${S.set.w?'In your reviews':'Add these to my reviews'}</button>${S.set.romaji?'':''}</div>
 <div class="list">${KW.map(v=>`<div class="li"><span class="dot ${cardStat(v.id)}"></span>${sayBtn(v.k)}<div><span class="j jp">${esc(v.k)}</span><div class="r">${esc(v.r)}</div></div><span class="e" style="margin-left:auto;text-align:right">${esc(v.en)}</span></div>`).join('')}</div></div>`}

/* ================= KANJI ================= */
let kjSel='j:一';
function vKanji(){const c=CARDS[kjSel];AFTER=()=>{mountStrokes($('#kjguide'),c.ch);if(typeof setupKanjiPad==='function')setupKanjiPad()};
 return `<style>.jgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}.jc{border:1px solid var(--line);background:var(--bg);border-radius:10px;padding:6px 2px;text-align:center;min-height:64px;position:relative}.jc .g{display:block;font-size:28px;line-height:1.2}.jc .r{display:block;font-size:11px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 3px}
 .jc[aria-pressed=true]{border-color:var(--red);box-shadow:inset 0 0 0 1.5px var(--red)}.jc.seen::after,.jc.learned::after{content:"";position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:var(--ind)}.jc.learned::after{background:var(--ok)}
 .kj{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:clamp(20px,4vw,44px);align-items:start}.kjd{position:sticky;top:76px}@media(max-width:760px){.kj{grid-template-columns:1fr}.kjd{position:static}.kjd .sq{max-width:260px}}</style>
 ${back('learn','Learn')}<h1>Kanji</h1><p class="mut" style="max-width:62ch">Kanji are built from smaller pictures. Learn the story, and the shape follows. Most have an on reading (from Chinese, used in compound words) and a kun reading (native Japanese, used on its own).</p>
 <div class="chips"><button class="chip" data-act="deck" data-k="j" aria-pressed="${!!S.set.j}">${S.set.j?'In your reviews':'Add kanji to my reviews'}</button></div>
 ${strokeCSS}<div class="kj"><div class="kjd" id="kjd"><div class="sq"><div class="guide big brush" id="kjguide" style="opacity:1"><span class="fb">${c.ch}</span></div><canvas id="kcv" style="position:absolute;inset:0;width:100%;height:100%;touch-action:none" aria-label="Tracing pad"></canvas></div><div class="row" style="margin-top:10px"><button class="btn sm" data-act="play" data-el="kjguide">▶ Stroke order</button><button class="btn sm" data-act="kjclear">Clear</button><span class="small mut">Trace it with your finger.</span></div><h2 style="margin-top:14px">${esc(c.en)}</h2>
 <p class="small"><b>On:</b> <span class="jp">${esc(c.on)}</span> · <b>Kun:</b> <span class="jp">${esc(c.kun)}</span></p>
 <div class="row">${sayBtn(c.exr)}<span class="jp" style="font-size:20px">${esc(c.ex)}</span><span class="mut">${esc(c.exr)} · ${esc(c.exm)}</span></div>${noteBox(c.id,c.story)}${CREDIT}</div>
 <div class="jgrid">${KJ.map(k=>`<button class="jc ${cardStat(k.id)}" data-act="kjpick" data-id="${k.id}" aria-pressed="${k.id===kjSel}"><span class="g brush">${k.ch}</span><span class="r">${esc(k.en)}</span></button>`).join('')}</div></div>`}
ACT.kjpick=b=>{kjSel=b.dataset.id;NOTE=null;render();if(innerWidth<760)$('#kjd').scrollIntoView({behavior:'smooth',block:'start'})};

/* ================= NUMBERS ================= */
const D=['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];
function numKana(n){n=Math.floor(n);if(n===0)return 'ゼロ';let o='';
 if(n>=10000){const m=Math.floor(n/10000);o+=numKana(m)+'まん';n%=10000}
 const t=Math.floor(n/1000),h=Math.floor(n%1000/100),te=Math.floor(n%100/10),u=n%10;
 if(t)o+=({1:'せん',3:'さんぜん',8:'はっせん'})[t]||D[t]+'せん';
 if(h)o+=({1:'ひゃく',3:'さんびゃく',6:'ろっぴゃく',8:'はっぴゃく'})[h]||D[h]+'ひゃく';
 if(te)o+=(te===1?'':D[te])+'じゅう';
 if(u)o+=D[u];return o}
const HOURS=['','いちじ','にじ','さんじ','よじ','ごじ','ろくじ','しちじ','はちじ','くじ','じゅうじ','じゅういちじ','じゅうにじ'];
const FUN=['','いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん'];
function minKana(m){if(!m)return '';const te=Math.floor(m/10),u=m%10;if(!u)return (te===1?'':D[te])+'じゅっぷん';return (te?(te===1?'':D[te])+'じゅう':'')+FUN[u]}
const timeKana=(h,m)=>HOURS[h]+(m===30?'はん':(m?' '+minKana(m):''));
const DATES={1:'ついたち',2:'ふつか',3:'みっか',4:'よっか',5:'いつか',6:'むいか',7:'なのか',8:'ようか',9:'ここのか',10:'とおか',14:'じゅうよっか',20:'はつか',24:'にじゅうよっか'};
const dateKana=d=>DATES[d]||(d%10===7?numKana(d-7)+'しちにち':d%10===9?numKana(d-9)+'くにち':numKana(d)+'にち');
const MONTHS=['','いちがつ','にがつ','さんがつ','しがつ','ごがつ','ろくがつ','しちがつ','はちがつ','くがつ','じゅうがつ','じゅういちがつ','じゅうにがつ'];
const TSU=['','ひとつ','ふたつ','みっつ','よっつ','いつつ','むっつ','ななつ','やっつ','ここのつ','とお'];
const NIN=['','ひとり','ふたり','さんにん','よにん','ごにん','ろくにん','ななにん','はちにん','きゅうにん','じゅうにん'];
let NQ=null;
function nqNew(kind){let ans,optsN=[];
 if(kind==='num'){const n=pick([Math.ceil(Math.random()*99),Math.ceil(Math.random()*999),Math.ceil(Math.random()*9999)]);ans={q:n.toLocaleString('en-US'),a:numKana(n)};const cand=new Set([n]);for(const d of shuffle([1,10,100,2,20,200,-1,-10,-100])){if(cand.size>=4)break;if(n+d>0)cand.add(n+d)}optsN=[...cand].map(numKana)}
 else{const h=1+Math.floor(Math.random()*12),m=pick([0,5,10,15,20,30,40,45,50,1,3,6,8]);const f=(a,b)=>timeKana(a,b);ans={q:`${h}:${String(m).padStart(2,'0')}`,a:f(h,m)};const cand=new Set([ans.a]);for(const [a,b] of shuffle([[h%12+1,m],[h,(m+10)%60],[(h+2)%12+1,m],[h,(m+30)%60],[(h+5)%12+1,(m+5)%60]])){if(cand.size>=4)break;cand.add(f(a,b))}optsN=[...cand]}
 return {kind,q:ans.q,a:ans.a,opts:shuffle(optsN),pick:null}}
function vNumbers(){if(NQSTART){const k=NQSTART;NQSTART=null;NQ={score:0,n:0,kind:k};NQ.q=nqNew(k);AFTER=()=>{const e=$('#nq');if(e)e.scrollIntoView({block:'center'})}}const days=VOCAB.filter(v=>/ようび$/.test(v.k)&&v.n===8);
 const tbl=(arr,from=1,lab=i=>i)=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px">${arr.slice(from).map((k,i)=>`<div class="li" style="border:1px solid var(--line);border-radius:10px;padding:6px 10px;gap:8px">${sayBtn(k)}<div><b>${lab(i+from)}</b><div class="jp small">${k}</div></div></div>`).join('')}</div>`;
 return `<div class="narrow">${back('learn','Learn')}<h1>Numbers, time and dates</h1>
 <h2>Number reader</h2><div class="tip"><label for="numIn" class="mut small">Type any number up to 99,999</label><div class="row" style="margin-top:6px"><input id="numIn" type="number" inputmode="numeric" min="0" max="99999" value="350" data-input="num" style="width:150px"><button class="say" id="numSay" data-say="${numKana(350)}" aria-label="Hear it">${SPK}</button></div><div id="numOut" style="margin-top:8px"><div class="jp" style="font-size:24px">${numKana(350)}</div><div style="color:var(--ind)">${toRomaji(numKana(350))}</div></div></div>
 <h2>Time reader</h2><div class="tip"><div class="row"><select id="hSel" data-change="tm">${HOURS.slice(1).map((x,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select><span>:</span><select id="mSel" data-change="tm">${Array.from({length:60},(x,i)=>`<option value="${i}">${String(i).padStart(2,'0')}</option>`).join('')}</select><button class="say" id="tmSay" data-say="${HOURS[1]}" aria-label="Hear it">${SPK}</button></div><div id="tmOut" style="margin-top:8px"><div class="jp" style="font-size:24px">${HOURS[1]}</div></div><p class="small mut">Watch for よじ (4), しちじ (7) and くじ (9), and the ぷん minutes: いっぷん, さんぷん, ろっぷん, はっぷん, じゅっぷん.</p></div>
 <h2>Quick quiz</h2><div class="tip" id="nq">${nqHTML()}</div>
 <h2>Counting things</h2><p class="mut small">General objects use the つ counter up to 10.</p>${tbl(TSU)}
 <p class="mut small" style="margin-top:14px">People use 人 (にん), with two special ones: ひとり and ふたり.</p>${tbl(NIN)}
 <div class="tip" style="margin-top:14px">Other counters you’ll meet: 本 (ほん) for long thin things like pens and bottles, 枚 (まい) for flat things like paper and tickets, 匹 (ひき) for small animals, 台 (だい) for machines and cars.</div>
 <h2>Days of the week</h2>${tbl(['',...days.map(d=>d.k)],1,i=>days[i-1].en)}
 <h2>Months</h2>${tbl(MONTHS,1,i=>new Date(2000,i-1,1).toLocaleString('en-US',{month:'long'}))}
 <h2>Days of the month</h2><p class="mut small">The 1st to 10th, the 14th, 20th and 24th are irregular.</p>${tbl(['',...Array.from({length:31},(x,i)=>dateKana(i+1))],1,i=>i+(['th','st','nd','rd'][(i%100>10&&i%100<14)?0:i%10]||'th'))}</div>`}
function nqHTML(){if(!NQ)return `<p>Read a number or a time and pick the right Japanese.</p><div class="row"><button class="btn pri" data-act="nqgo" data-k="num">Number quiz</button><button class="btn" data-act="nqgo" data-k="time">Time quiz</button></div>`;
 return `<p class="mut small" style="margin:0">${NQ.kind==='num'?'Number':'Time'} quiz · question ${Math.min(10,NQ.n+(NQ.q.pick==null?1:0))} of 10 · ${NQ.score} right</p><div style="font-size:38px;font-weight:700">${NQ.q.q}</div><div class="opts">${NQ.q.opts.map((o,i)=>{let cl='';if(NQ.q.pick!=null){if(o===NQ.q.a)cl='right';else if(i===NQ.q.pick)cl='wrong'}return `<button class="opt jp ${cl}" data-act="nqpick" data-i="${i}">${o}</button>`}).join('')}</div>${NQ.q.pick!=null?`${NQ.n>=10?`<p><b>Round done: ${NQ.score} of 10</b></p>`:''}<div class="row" style="margin-top:10px">${sayBtn(NQ.q.a)}<button class="btn pri" data-act="nqgo" data-k="${NQ.q.kind}">${NQ.n>=10?'New round':'Next'}</button><button class="btn" data-act="nqstop">Stop</button></div>`:''}`}
INPUT.num=el=>{const n=Math.max(0,Math.min(99999,+el.value||0)),k=numKana(n);$('#numOut').innerHTML=`<div class="jp" style="font-size:24px">${k}</div><div style="color:var(--ind)">${esc(toRomaji(k))}</div>`;$('#numSay').dataset.say=k};
ACT.tm=()=>{const k=timeKana(+$('#hSel').value,+$('#mSel').value);$('#tmOut').innerHTML=`<div class="jp" style="font-size:24px">${k}</div><div style="color:var(--ind)">${esc(toRomaji(k.replace(/\s/g,'')))}</div>`;$('#tmSay').dataset.say=k};
ACT.nqgo=b=>{const k=b.dataset.k;if(!NQ||NQ.kind!==k||NQ.n>=10)NQ={score:0,n:0,kind:k};NQ.q=nqNew(k);$('#nq').innerHTML=nqHTML()};
ACT.nqstop=()=>{NQ=null;$('#nq').innerHTML=nqHTML()};
ACT.nqpick=b=>{if(NQ.q.pick!=null)return;const i=+b.dataset.i;NQ.q.pick=i;NQ.n++;if(NQ.q.opts[i]===NQ.q.a)NQ.score++;if(NQ.n>=10)rec(NQ.kind==='num'?'numq':'timeq',NQ.score);practiced();say(NQ.q.a);$('#nq').innerHTML=nqHTML()};

/* ================= DICTIONARY index ================= */
const DICT=[];
{const seen=new Set();const add=e=>{const key=e.jp+'|'+e.en;if(seen.has(key))return;seen.add(key);DICT.push(e)};
 VOCAB.forEach(v=>add({jp:v.k,kj:v.kj,r:v.r,en:v.en,tag:v.src}));KW.forEach(v=>add({jp:v.k,kj:'',r:v.r,en:v.en,tag:'Katakana'}));
 KJ.forEach(k=>add({jp:k.ch,kj:'',r:`${k.on} · ${k.kun}`,en:k.en,tag:'Kanji',say:k.exr}));KJ.forEach(k=>add({jp:k.exr,kj:k.ex,r:toRomaji(k.exr),en:k.exm,tag:'Kanji example'}));
 RW.forEach(w=>add({jp:w.k,kj:'',r:w.r,en:w.en,tag:'Word'}));PHRASES.forEach(p=>add({jp:p[1],kj:'',r:p[2],en:p[3],tag:'Phrase'}))}
const DKANA={};DICT.forEach(e=>{const k=hira(e.jp);if(/^[ぁ-ゟ]+$/.test(k)&&!DKANA[k])DKANA[k]=e});
const ENDS=['ませんでした','でした','ました','ません','ます','です','から','まで','には','では','に','は','を','が','で','の','も','と','へ','か','ね','よ'];
function lookup(raw){let k=hira(raw.replace(/^[^：:]*[：:]/,'').replace(/[。、！？「」：…\s]/g,''));if(DKANA[k])return DKANA[k];
 for(const e of ENDS)if(k.length>e.length+1&&k.endsWith(e)){const b=k.slice(0,-e.length);if(DKANA[b])return DKANA[b];if(DKANA[b+'ます'])return DKANA[b+'ます']}
 for(let L=k.length-1;L>=2;L--){const e=DKANA[k.slice(0,L)];if(e)return e}return null}
function dictRows(q){q=q.trim().toLowerCase();if(!q)return `<p class="mut">${DICT.length} entries. Search in English, romaji, kana or kanji.</p>`;
 const qk=hira(q),qkana=hira(toKana(q));
 const res=DICT.filter(e=>e.jp.includes(q)||hira(e.jp).includes(qk)||(qkana.length>1&&hira(e.jp).includes(qkana))||e.kj.includes(q)||e.en.toLowerCase().includes(q)||e.r.toLowerCase().replace(/[ōū]/g,m=>m==='ō'?'o':'u').includes(q)).slice(0,60);
 if(!res.length)return '<p class="mut">No matches.</p>';
 return `<div class="list">${res.map(e=>`<div class="li">${sayBtn(e.say||e.jp)}<div><span class="j jp">${esc(e.jp)}</span>${e.kj?` <span class="mut small jp">${esc(e.kj)}</span>`:''}<div class="r">${esc(e.r)}</div></div><div style="margin-left:auto;text-align:right"><div class="e">${esc(e.en)}</div><div class="mut" style="font-size:12px">${esc(e.tag)}</div></div></div>`).join('')}</div>`}
function vDict(){AFTER=()=>$('#dq').focus({preventScroll:true});return `<div class="narrow">${back('more','More')}<h1>Dictionary</h1><input id="dq" type="search" placeholder="cat, neko, ねこ, 猫…" data-input="dict" style="width:100%" autocomplete="off" autocapitalize="off"><div id="dres" style="margin-top:12px">${dictRows('')}</div></div>`}
INPUT.dict=el=>{$('#dres').innerHTML=dictRows(el.value)};
function vPhrases(){const groups=[...new Set(PHRASES.map(p=>p[0]))];
 return `<div class="narrow">${back('more','More')}<h1>Phrasebook</h1><p class="mut">Everyday phrases worth knowing by heart. Tap to hear each one, then say it back.</p>${groups.map(g=>`<h2 style="margin-top:24px">${g}</h2><div class="list">${PHRASES.filter(p=>p[0]===g).map(p=>`<div class="li">${sayBtn(p[1])}<div><span class="j jp">${esc(p[1])}</span><div class="r">${esc(p[2])}</div></div><span class="e" style="margin-left:auto;text-align:right">${esc(p[3])}</span></div>`).join('')}</div>`).join('')}</div>`}

/* ================= STORIES ================= */
const furi=s=>esc(s).replace(/([一-鿿々]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
const kanaOf=s=>s.replace(/([一-鿿々]+)\[([^\]]+)\]/g,'$2');
const plainOf=s=>s.replace(/\[[^\]]+\]/g,'');
let showEn={};
function vStories(){return `${back('learn','Learn')}<h1>Stories</h1><p class="mut">Short reads using grammar from the lessons. Tap a word to look it up, tap the speaker to hear the line.</p><div class="tiles">${STORIES.map((s,i)=>`<a class="tile" href="#story-${i}" style="padding-right:66px"><span class="mut small" style="font-weight:600">Best after lesson ${s.after}</span><b class="jp">${furi(s.t)}</b><span class="mut">${esc(s.en)}</span>${S.stats.story[s.t]?'<span class="stamp brush">済</span>':''}</a>`).join('')}</div>`}
function vStory(i){const s=STORIES[i];if(!s)return back('stories','Stories');
 return `<div class="narrow">${back('stories','All stories')}<h1 class="jp">${furi(s.t)}</h1><p class="mut">${esc(s.en)}</p>
 <div class="chips"><button class="chip" data-act="furitog" aria-pressed="${S.set.furi}">Readings ${S.set.furi?'on':'off'}</button><button class="chip" data-act="entog" aria-pressed="${!!showEn.all}">English ${showEn.all?'on':'off'}</button></div>
 <div class="${S.set.furi?'':'nofuri'}">${s.lines.map((l,j)=>`<div style="display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line)">${sayBtn(plainOf(l[0]),'Hear this line')}<div><div class="jp" style="font-size:22px;line-height:1.9">${l[0].split(' ').map(ch=>`<span data-act="look" data-k="${esc(kanaOf(ch))}" style="cursor:pointer;border-bottom:1px dotted var(--line)">${furi(ch)}</span>`).join(' ')}</div>${showEn.all||showEn[j]?`<div class="mut">${esc(l[1])}</div>`:`<button class="btn sm" data-act="enline" data-j="${j}" style="margin-top:4px">Translate</button>`}</div></div>`).join('')}</div>
 <div class="row" style="margin-top:18px">${S.stats.story[s.t]?`<span class="chip"><span class="brush" style="color:var(--red)">済</span> Finished</span><button class="btn" data-act="storydone" data-i="${i}">I read it again</button>`:`<button class="btn pri" data-act="storydone" data-i="${i}">I read it all</button>`}${STORIES[i+1]?`<a class="btn" href="#story-${i+1}">Next story</a>`:''}</div></div>`}
ACT.furitog=()=>{S.set.furi=!S.set.furi;save();render()};
ACT.entog=()=>{showEn={all:!showEn.all};render()};
ACT.enline=b=>{showEn[b.dataset.j]=1;render()};
ACT.look=b=>{const e=lookup(b.dataset.k);say(b.dataset.k.replace(/[：:]/g,''));
 popup(e?`${sayBtn(e.jp)}<div><div class="jp" style="font-size:22px">${esc(e.jp)}${e.kj?` <span class="mut small">${esc(e.kj)}</span>`:''}</div><div style="color:var(--ind);font-size:14px">${esc(e.r)}</div><div>${esc(e.en)}</div></div>`:`<div><div class="jp" style="font-size:22px">${esc(b.dataset.k)}</div><div class="mut">Not in your dictionary yet. Tap Translate to see the whole line.</div></div>`)};
ACT.storydone=b=>{const i=+b.dataset.i;S.stats.story[STORIES[i].t]=today();if(!S.set.furi)rec('storyoff_'+i,1,'set');toast(S.set.furi?'Story finished':'Story finished with readings off');practiced();render()};

/* ================= CONVERSATIONS ================= */
let TQ=null;
function vTalks(){return `${back('learn','Learn')}<h1>Conversations</h1><p class="mut">Everyday scenes. Read what the other person says, then pick the best reply. Say your reply out loud before you tap it.</p><div class="tiles">${TALKS.map((t,i)=>`<a class="tile" href="#talk-${i}" style="padding-right:66px"><span class="mut small" style="font-weight:600">Best after lesson ${t.after}</span><b>${esc(t.t)}</b><span class="mut">${t.steps.filter(s=>s[0]==='c').length} replies to choose</span>${S.stats.talk[t.t]?'<span class="stamp brush">済</span>':''}</a>`).join('')}</div>`}
function talkRun(){const st=TALKS[TQ.i].steps;while(TQ.s<st.length&&st[TQ.s][0]!=='c'){TQ.log.push(st[TQ.s]);TQ.s++}if(TQ.s<st.length)TQ.ord=shuffle([0,1,2]);TQ.pick=null}
function vTalk(i){const t=TALKS[i];if(!t)return back('talks','Conversations');
 if(!TQ||TQ.i!==i){TQ={i,s:0,log:[],pick:null,ord:[0,1,2]};talkRun()}
 const st=t.steps,cur=st[TQ.s],end=TQ.s>=st.length;
 const bub=l=>l[0]==='n'?`<p class="tip mut small">${esc(l[1])}</p>`:`<div style="display:flex;gap:8px;align-items:flex-end;margin:10px 0;${l[0]==='me'?'flex-direction:row-reverse':''}">${sayBtn(l[1])}<div style="max-width:78%;background:${l[0]==='me'?'color-mix(in srgb,var(--ind) 14%,var(--bg))':'var(--card)'};border-radius:16px;padding:10px 14px"><div class="jp" style="font-size:19px">${esc(l[1])}</div><div class="mut small">${esc(l[2])}</div></div></div>`;
 let h=`<div class="narrow">${back('talks','All conversations')}<h1>${esc(t.t)}</h1>${TQ.log.map(bub).join('')}`;
 if(!end){const ch=cur[1];h+=`<h3>Your reply</h3><div class="opts">${TQ.ord.map(k=>{const o=ch[k];let cl='';if(TQ.pick===k)cl=o[2]?'right':'wrong';return `<button class="opt ${cl}" data-act="tpick" data-k="${k}"><span class="jp" style="font-size:18px">${esc(o[0])}</span></button>`}).join('')}</div>`;
  if(TQ.pick!=null){const o=ch[TQ.pick];h+=`<p class="${o[2]?'ok':'no'}" style="margin-top:10px">${o[2]?'Good choice.':'Not quite.'} <span style="font-weight:400;color:var(--ink)">${esc(o[3])}</span></p>`}}
 else h+=`<div class="empty-st" style="margin-top:18px"><h2>Conversation complete</h2><div class="row center"><button class="btn" data-act="trestart">Play again</button>${TALKS[i+1]?`<a class="btn pri" href="#talk-${i+1}">Next scene</a>`:''}</div></div>`;
 return h+'</div>'}
ACT.tpick=b=>{const t=TALKS[TQ.i],ch=t.steps[TQ.s][1],k=+b.dataset.k,o=ch[k];TQ.pick=k;if(!o[2])TQ.wrong=(TQ.wrong||0)+1;practiced();
 if(o[2]){say(o[0]);render();setTimeout(()=>{if(!TQ||TQ.pick!==k)return;TQ.log.push(['me',o[0],o[1]]);TQ.s++;talkRun();if(TQ.s>=t.steps.length){S.stats.talk[t.t]=today();if(!TQ.wrong)rec('talkclean_'+TQ.i,1,'set');save()}render();const last=TQ.log[TQ.log.length-1];if(last&&last[0]==='a')say(last[1])},1100)}else render()};
ACT.trestart=()=>{TQ=null;render()};

/* ================= practice pools ================= */
function kanaPool(s){const seen=KANA.filter(k=>k.s===s&&S.srs[k.id]);return seen.length>=6?seen:KANA.filter(k=>k.s===s).slice(0,Math.max(10,seen.length))}
function wordPool(){let w=[...VOCAB,...KW].filter(v=>S.srs[v.id]);if(w.length<6)w=w.concat(doneVocab().filter(v=>!w.includes(v)));if(w.length<6){const kc=knownChars();w=w.concat(RW.filter(x=>[...x.k].every(c=>kc.has(c))).map(x=>({k:x.k,en:x.en,r:x.r})))}if(w.length<6)w=w.concat(RW.slice(0,10));return w}
function kanjiPool(){const s=KJ.filter(k=>S.srs[k.id]);return s.length>=6?s:KJ.slice(0,Math.max(12,s.length))}
const PTYPE=t=>({h:'Hiragana',k:'Katakana',w:'Words',j:'Kanji'})[t];
const typeChips=(cur,act,types=['h','k','w','j'])=>`<div class="chips">${types.map(t=>`<button class="chip" data-act="${act}" data-t="${t}" aria-pressed="${cur===t}">${PTYPE(t)}</button>`).join('')}</div>`;
const itemOf=(t,x)=>t==='h'||t==='k'?{jp:x.ch,en:x.r,say:x.ch}:t==='j'?{jp:x.ch,en:x.en,say:x.exr}:{jp:x.k,en:x.en,say:x.k};
const poolOf=t=>(t==='h'||t==='k'?kanaPool(t):t==='j'?kanjiPool():wordPool()).map(x=>itemOf(t,x));
function mcq(t){const p=poolOf(t),a=pick(p),wrong=shuffle(p.filter(x=>x.jp!==a.jp&&x.en!==a.en)).slice(0,3);return {a,opts:shuffle([a,...wrong])}}

/* ================= LISTENING ================= */
let LS={t:'h'};
function vListen(){const h=`<div class="narrow">${back('practice','Practice')}<h1>Listening</h1><p class="mut">Hear it, then pick what you heard. 10 questions.</p>${typeChips(LS.t,'lst',['h','k','w'])}`;
 if(!LS.q)return h+`<div class="empty-st"><p>Turn your sound on.</p><button class="btn pri" data-act="lsgo">Start</button></div></div>`;
 if(LS.n>=10&&LS.q.pick!=null&&LS.fin)return h+`<div class="empty-st"><h2>${LS.score} of 10</h2><p class="mut">${LS.score>=8?'Great ears!':'Try another round: listening improves quickly with practice.'}</p><button class="btn pri" data-act="lsgo">Play again</button></div></div>`;
 const q=LS.q;return h+`<div class="card"><p class="mut small">Question ${LS.n+(q.pick==null?1:0)} of 10 · ${LS.score} right</p><button class="btn pri" data-say="${esc(q.a.say)}" style="min-width:180px">${SPK} Play sound</button>
 <div class="opts two" style="margin-top:16px">${q.opts.map((o,i)=>{let cl='';if(q.pick!=null){if(o===q.a)cl='right';else if(i===q.pick)cl='wrong'}return `<button class="opt jp ${cl}" data-act="lspick" data-i="${i}">${esc(o.jp)}</button>`}).join('')}</div>
 ${q.pick!=null?`<p class="mut" style="margin-top:12px">${esc(q.a.jp)} · ${esc(q.a.en)}</p><button class="btn pri" data-act="lsnext" id="mainBtn">${LS.n>=10?'See score':'Next'}</button>`:''}</div></div>`}
ACT.lst=b=>{LS={t:b.dataset.t};render()};
ACT.lsgo=()=>{LS={t:LS.t,n:0,score:0,q:mcq(LS.t)};render();say(LS.q.a.say)};
ACT.lspick=b=>{const q=LS.q;if(q.pick!=null)return;q.pick=+b.dataset.i;LS.n++;if(q.opts[q.pick]===q.a)LS.score++;practiced();render()};
ACT.lsnext=()=>{if(LS.n>=10){LS.fin=true;rec('listen_'+LS.t,LS.score);save();render();return}LS.q=mcq(LS.t);render();say(LS.q.a.say)};

/* ================= MATCHING ================= */
let MQ={t:'h'};
function vMatch(){const h=`<div class="narrow">${back('practice','Practice')}<h1>Matching game</h1><p class="mut">Tap a Japanese card, then its partner. Clear the board as fast as you can.</p>${typeChips(MQ.t,'mtt')}`;
 const best=S.stats.match[MQ.t];
 if(!MQ.pairs)return h+`<div class="empty-st"><p>${best?`Your best: ${best}s`:'Six pairs per round.'}</p><button class="btn pri" data-act="mtgo">Start</button></div></div>`;
 if(MQ.end){const s=Math.round((MQ.end-MQ.start)/1000);return h+`<div class="empty-st"><h2>Cleared in ${s}s</h2><p class="mut">${MQ.wrong} mistake${MQ.wrong===1?'':'s'} · best ${S.stats.match[MQ.t]}s</p><button class="btn pri" data-act="mtgo">Play again</button></div></div>`}
 TIMERS.push(setInterval(()=>{const e=$('#mtime');if(e)e.textContent=Math.round((Date.now()-MQ.start)/1000)+'s'},500));
 const cell=(side,i)=>{const p=MQ.pairs[i],done=MQ.done.has(i),sel=MQ.sel&&MQ.sel[0]===side&&MQ.sel[1]===i,bad=MQ.bad&&MQ.bad[0]===side&&MQ.bad[1]===i;return `<button class="opt ${side==='a'?'jp':''} ${done?'right':''} ${bad?'wrong':''}" data-act="mtpick" data-s="${side}" data-i="${i}" ${done?'disabled':''} style="text-align:center;${sel?'border-color:var(--ind);box-shadow:inset 0 0 0 2px var(--ind)':''};${side==='a'?'font-size:22px':''}">${esc(side==='a'?p.jp:p.en)}</button>`};
 return h+`<p><b id="mtime">${Math.round((Date.now()-MQ.start)/1000)}s</b> · ${MQ.done.size} of 6</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="opts">${MQ.la.map(i=>cell('a',i)).join('')}</div><div class="opts">${MQ.lb.map(i=>cell('b',i)).join('')}</div></div></div>`}
ACT.mtt=b=>{MQ={t:b.dataset.t};render()};
ACT.mtgo=()=>{const p=shuffle(poolOf(MQ.t)),pairs=[];const seenA=new Set(),seenB=new Set();for(const x of p){if(pairs.length>=6)break;if(seenA.has(x.jp)||seenB.has(x.en))continue;seenA.add(x.jp);seenB.add(x.en);pairs.push(x)}
 MQ={t:MQ.t,pairs,la:shuffle(pairs.map((x,i)=>i)),lb:shuffle(pairs.map((x,i)=>i)),done:new Set(),sel:null,bad:null,wrong:0,start:Date.now()};render()};
ACT.mtpick=b=>{const s=b.dataset.s,i=+b.dataset.i;MQ.bad=null;if(s==='a')say(MQ.pairs[i].say);
 if(!MQ.sel||MQ.sel[0]===s){MQ.sel=[s,i];render();return}
 if(MQ.sel[1]===i){MQ.done.add(i);practiced()}else{MQ.wrong++;MQ.bad=[s,i]}
 MQ.sel=null;if(MQ.done.size===MQ.pairs.length){MQ.end=Date.now();const t=Math.round((MQ.end-MQ.start)/1000);if(!S.stats.match[MQ.t]||t<S.stats.match[MQ.t])S.stats.match[MQ.t]=t;rec('match_'+MQ.t,Math.max(1,t),'min');save()}render()};

/* ================= SPEED ROUND ================= */
let SR={t:'h'};
function vSpeed(){const h=`<div class="narrow">${back('practice','Practice')}<h1>Speed round</h1><p class="mut">60 seconds. Answer as many as you can. Wrong answers cost nothing but time.</p>${typeChips(SR.t,'srt')}`;
 const best=S.stats.speed[SR.t];
 if(!SR.end)return h+`<div class="empty-st"><p>${best?`Your best: ${best}`:'Ready?'}</p><button class="btn pri" data-act="srgo">Go!</button></div></div>`;
 if(Date.now()>=SR.end){if((S.stats.speed[SR.t]||0)<SR.score||(R(curWeek())['speed_'+SR.t]||0)<SR.score){S.stats.speed[SR.t]=Math.max(S.stats.speed[SR.t]||0,SR.score);rec('speed_'+SR.t,SR.score);save()}return h+`<div class="empty-st"><h2>${SR.score} correct</h2><p class="mut">${SR.miss} missed · best ${S.stats.speed[SR.t]}</p><button class="btn pri" data-act="srgo">Again</button></div></div>`}
 TIMERS.push(setInterval(()=>{const left=Math.max(0,Math.ceil((SR.end-Date.now())/1000)),e=$('#srt');if(e)e.textContent=left+'s';if(left<=0){clearTimers();if((S.stats.speed[SR.t]||0)<SR.score)S.stats.speed[SR.t]=SR.score;rec('speed_'+SR.t,SR.score);save();render()}},250));
 const q=SR.q,big=SR.t==='h'||SR.t==='k'||SR.t==='j';
 return h+`<div class="card"><div class="row" style="justify-content:space-between"><b id="srt">${Math.ceil((SR.end-Date.now())/1000)}s</b><b>${SR.score} ✓</b></div>${big?glyphBox(q.a.jp):`<div class="jp" style="font-size:34px;margin:24px 0">${esc(q.a.jp)}</div>`}<div class="opts two">${q.opts.map((o,i)=>`<button class="opt ${SR.flash===i?'wrong':''}" style="font-size:17px" data-act="srpick" data-i="${i}">${esc(o.en)}</button>`).join('')}</div></div></div>`}
ACT.srt=b=>{SR={t:b.dataset.t};render()};
ACT.srgo=()=>{SR={t:SR.t,score:0,miss:0,end:Date.now()+60000,q:mcq(SR.t)};render()};
ACT.srpick=b=>{if(Date.now()>=SR.end)return;const o=SR.q.opts[+b.dataset.i];if(o===SR.q.a){SR.score++;SR.flash=null;practiced();SR.q=mcq(SR.t)}else{SR.miss++;SR.flash=+b.dataset.i}render()};

/* ================= SENTENCE BUILDER ================= */
let BQ=null;
const sentPool=()=>SENTS.filter(s=>s[0]===1||S.done[s[0]]||S.done[s[0]-1]);
function bqNew(){const p=sentPool(),s=pick(p);return {s,tiles:shuffle(s[1].map((t,i)=>({t,i}))),picked:[],res:null}}
function vBuild(){if(!BQ)BQ=bqNew();const s=BQ.s,ans=BQ.picked.map(k=>BQ.tiles[k].t);
 return `<div class="narrow">${back('practice','Practice')}<h1>Sentence builder</h1><p class="mut">Tap the pieces in the right order. Sentences come from lessons you’ve unlocked (${sentPool().length} so far).</p>
 <div class="card"><p style="font-size:20px">${esc(s[2])}</p><div style="min-height:58px;border-bottom:2px solid var(--line);display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:8px 0">${BQ.picked.map((k,j)=>`<button class="opt jp" style="font-size:19px;min-height:44px;padding:6px 12px" data-act="bqun" data-j="${j}">${esc(BQ.tiles[k].t)}</button>`).join('')}</div>
 <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:14px 0">${BQ.tiles.map((t,k)=>BQ.picked.includes(k)?'':`<button class="opt jp" style="font-size:19px;min-height:44px;padding:6px 12px" data-act="bqpick" data-k="${k}">${esc(t.t)}</button>`).join('')}</div>
 ${BQ.res==null?`<button class="btn pri" data-act="bqcheck" ${BQ.picked.length===s[1].length?'':'disabled'}>Check</button>`:`<p class="${BQ.res?'ok':'no'}">${BQ.res?'Correct!':'Not quite. The answer is:'}</p><div class="row center">${sayBtn(s[1].join(''))}<span class="jp" style="font-size:20px">${esc(s[1].join(' '))}</span></div><div class="row center" style="margin-top:12px"><button class="btn" data-act="bqreset">Try again</button><button class="btn pri" data-act="bqnext">Next</button></div>`}</div></div>`}
ACT.bqpick=b=>{BQ.picked.push(+b.dataset.k);render()};ACT.bqun=b=>{if(BQ.res!=null)return;BQ.picked.splice(+b.dataset.j,1);render()};
ACT.bqcheck=()=>{BQ.res=BQ.picked.map(k=>BQ.tiles[k].t).join('')===BQ.s[1].join('');if(BQ.res)rec('c_build',1,'add');practiced();if(BQ.res)say(BQ.s[1].join(''));render()};
ACT.bqreset=()=>{BQ.picked=[];BQ.res=null;render()};ACT.bqnext=()=>{BQ=bqNew();render()};

/* ================= SPELL IT ================= */
let SP=null;
function spNew(){const p=wordPool().filter(w=>[...w.k].length<=8),w=pick(p);const chars=[...w.k];const isK=/[゠-ヿ]/.test(w.k);
 const extra=shuffle((isK?KANA.filter(k=>k.s==='k'&&k.g==='basic'):KANA.filter(k=>k.s==='h'&&k.g==='basic')).map(k=>k.ch).filter(c=>!chars.includes(c))).slice(0,4);
 return {w,tiles:shuffle([...chars,...extra]),res:null}}
function vSpell(){if(!SP)SP=spNew();const w=SP.w;AFTER=()=>{const i=$('#spIn');if(i&&SP.res==null)i.focus({preventScroll:true})};
 return `<div class="narrow">${back('practice','Practice')}<h1>Spell it</h1><p class="mut">Write the word in Japanese. Tap the tiles, or type romaji (it turns into kana), or use a Japanese keyboard.</p>
 <div class="card"><div class="row center">${sayBtn(w.k)}<span style="font-size:22px;font-weight:600">${esc(w.en)}</span></div>
 <input id="spIn" class="inp jp" value="${esc(SP.val||'')}" data-input="spell" data-enter="spcheck" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="type here" style="margin-top:14px" ${SP.res!=null?'disabled':''}>
 <div id="spPrev" class="jp" style="font-size:28px;min-height:40px">${esc(toKana(SP.val||''))}</div>
 ${SP.res==null?`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0">${SP.tiles.map(c=>`<button class="opt jp" style="font-size:22px;min-width:48px;text-align:center;padding:6px" data-act="sptile" data-c="${c}">${c}</button>`).join('')}<button class="opt" data-act="spdel" style="min-width:48px;text-align:center" aria-label="Delete">⌫</button></div><div class="row center"><button class="btn" data-act="spskip">Show me</button><button class="btn pri" data-act="spcheck">Check</button></div>`
 :`<p class="${SP.res?'ok':'no'}">${SP.res?'Correct!':'The answer is:'}</p><div class="jp" style="font-size:30px">${esc(w.k)}</div><p class="mut">${esc(w.r)}</p><button class="btn pri" data-act="spnext" id="mainBtn">Next word</button>`}</div></div>`}
INPUT.spell=el=>{SP.val=el.value;$('#spPrev').textContent=toKana(el.value)};
ACT.sptile=b=>{SP.val=(SP.val||'')+b.dataset.c;render()};
ACT.spdel=()=>{const v=SP.val||'';SP.val=[...v].slice(0,-1).join('');render()};
ACT.spcheck=()=>{if(SP.res!=null){ACT.spnext();return}SP.res=norm(SP.val||'')===norm(SP.w.k);if(SP.res)rec('c_spell',1,'add');practiced();say(SP.w.k);render()};
ACT.spskip=()=>{SP.res=false;practiced();say(SP.w.k);render()};ACT.spnext=()=>{SP=spNew();render()};

/* ================= VERB FORMS ================= */
const IROW={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'},AROW={う:'わ',く:'か',ぐ:'が',す:'さ',つ:'た',ぬ:'な',ぶ:'ば',む:'ま',る:'ら'};
function stemI(v){const [d,,t]=v;if(t==='irr')return d==='する'?'し':'き';const b=d.slice(0,-1);return t==='ru'?b:b+IROW[d.slice(-1)]}
function teForm(v){const [d,,t]=v;if(d==='する')return 'して';if(d==='くる')return 'きて';if(d==='いく')return 'いって';const b=d.slice(0,-1),l=d.slice(-1);
 if(t==='ru')return b+'て';if('うつる'.includes(l))return b+'って';if('むぶぬ'.includes(l))return b+'んで';if(l==='く')return b+'いて';if(l==='ぐ')return b+'いで';return b+'して'}
function conj(v,f){const [d,,t]=v,st=stemI(v);
 switch(f){case 'masu':return st+'ます';case 'masen':return st+'ません';case 'mashita':return st+'ました';case 'masendeshita':return st+'ませんでした';case 'tai':return st+'たい';
  case 'te':return teForm(v);case 'ta':return teForm(v).replace(/て$/,'た').replace(/で$/,'だ');
  case 'nai':if(d==='する')return 'しない';if(d==='くる')return 'こない';return t==='ru'?d.slice(0,-1)+'ない':d.slice(0,-1)+AROW[d.slice(-1)]+'ない'}}
const FORMS=[['masu','polite (ます)',4],['masen','polite negative (ません)',4],['mashita','polite past (ました)',4],['masendeshita','polite past negative (ませんでした)',4],['tai','want to (たい)',12],['te','て-form',13],['nai','plain negative (ない)',16],['ta','plain past (た)',17]];
let VQ=null;
const formsOpen=()=>FORMS.filter(f=>S.done[f[2]]);
function vqNew(){const fs=formsOpen(),f=pick(fs),v=pick(VERBS),a=conj(v,f[0]);
 const wrong=new Set();for(const g of shuffle(FORMS))if(g[0]!==f[0]){const x=conj(v,g[0]);if(x!==a)wrong.add(x)}
 const mist={te:[stemI(v)+'て',v[0]+'て'],ta:[stemI(v)+'た',v[0]+'た'],nai:[stemI(v)+'ない',v[0]+'ない'],masu:[v[0]+'ます'],tai:[v[0]+'たい']}[f[0]]||[];
 const opts=[...new Set([...mist.filter(x=>x!==a),...shuffle([...wrong])])].slice(0,3);
 return {v,f,a,opts:shuffle([a,...opts]),pick:null}}
function vVerbs(){const fs=formsOpen();
 const h=`<div class="narrow">${back('practice','Practice')}<h1>Verb forms</h1><p class="mut">Pick the right form of the verb. New forms unlock as you pass lessons 4, 12, 13, 16 and 17.</p>`;
 if(!fs.length)return h+'<div class="empty-st"><p>Pass lesson 4 to unlock this drill.</p><a class="btn pri" href="#lessons">Go to lessons</a></div></div>';
 if(!VQ)VQ={n:0,score:0,q:vqNew()};const q=VQ.q;
 return h+`<p class="small mut">Unlocked: ${fs.map(f=>f[1]).join(' · ')}</p><div class="card"><p class="mut small">Round of 10 · question ${Math.min(10,VQ.n+(q.pick==null?1:0))} · ${VQ.score} right</p><div class="row center">${sayBtn(q.v[0])}<span class="jp" style="font-size:30px">${q.v[0]}</span>${q.v[1]?`<span class="mut jp">${q.v[1]}</span>`:''}</div><p class="mut">${esc(q.v[3])} · ${q.v[2]==='ru'?'る-verb':q.v[2]==='u'?'う-verb':'irregular'}</p><p style="font-size:19px;font-weight:600">→ ${esc(q.f[1])}</p>
 <div class="opts two">${q.opts.map((o,i)=>{let cl='';if(q.pick!=null){if(o===q.a)cl='right';else if(i===q.pick)cl='wrong'}return `<button class="opt jp ${cl}" data-act="vqpick" data-i="${i}">${o}</button>`}).join('')}</div>
 ${q.pick!=null?(VQ.n>=10?`<div class="tip" style="margin-top:12px"><b>Round done: ${VQ.score} of 10</b></div><div class="row center">${sayBtn(q.a)}<button class="btn pri" data-act="vqround" id="mainBtn">New round</button></div>`:`<div class="row center" style="margin-top:12px">${sayBtn(q.a)}<button class="btn pri" data-act="vqnext" id="mainBtn">Next</button></div>`):''}</div></div>`}
ACT.vqpick=b=>{const q=VQ.q;if(q.pick!=null)return;q.pick=+b.dataset.i;VQ.n++;if(q.opts[q.pick]===q.a){VQ.score++;rec('c_verbs',1,'add')}if(VQ.n>=10)rec('verbs',VQ.score);practiced();say(q.a);render()};
ACT.vqround=()=>{VQ=null;render()};
ACT.vqnext=()=>{VQ.q=vqNew();render()};

/* ================= WORD READING ================= */
let RD={i:0,show:false};
function readable(){const kc=knownChars();return [...RW,...KW.map(v=>({k:v.k,en:v.en,r:v.r}))].filter(w=>[...w.k].every(c=>kc.has(c)||c==='ー'))}
function vReading(){const list=readable(),all=RW.length+KW.length;
 const h=`<div class="narrow">${back('practice','Practice')}<h1>Word reading</h1><p class="mut">Real words spelled only with kana you’ve started learning. Read it out loud, then check. You can read ${list.length} of ${all} words so far.</p>`;
 if(!list.length)return h+'<div class="empty-st"><p>Start some hiragana in Review first. After the first two rows you’ll already be able to read words like あい and いえ.</p><a class="btn pri" href="#review">Go to Review</a></div></div>';
 const w=list[RD.i%list.length];
 return h+`<div class="card">${glyphBox(w.k)}${RD.show?`<div class="ans">${esc(w.r)}</div><div class="mean">${esc(w.en)}</div><div class="row center">${sayBtn(w.k)}<button class="btn pri" data-act="rdnext" id="mainBtn">Next word</button></div>`:`<div class="row center"><button class="btn pri" data-act="rdshow" id="mainBtn">Check</button><button class="btn" data-act="rdnext">Skip</button></div>`}</div></div>`}
ACT.rdshow=()=>{RD.show=true;rec('c_reading',1,'add');practiced();const l=readable();say(l[RD.i%l.length].k);render()};
ACT.rdnext=()=>{RD={i:Math.floor(Math.random()*1e6),show:false};render()};

/* ================= PROGRESS ================= */
function vProgress(){const d=S.daily[today()]||{},done=(d.r||0)+(d.p||0),c=counts();
 const start=new Date();start.setDate(start.getDate()-start.getDay()-7*15);const cells=[];
 for(let i=0;i<16*7;i++){const x=new Date(start);x.setDate(start.getDate()+i);const k=dstr(x),r=S.daily[k],v=r?(r.r||0)+(r.p||0):0,fut=k>today();cells.push(`<i title="${k}: ${v}" style="background:${fut?'transparent':v===0?'var(--line)':v<10?'color-mix(in srgb,var(--red) 35%,var(--bg))':v<25?'color-mix(in srgb,var(--red) 65%,var(--bg))':'var(--red)'}"></i>`)}
 const bl=badgeList(),got=bl.filter(b=>b[3]).length;
 return `<style>.cal{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;max-width:520px}.cal i{aspect-ratio:1;border-radius:3px;display:block}
 .bgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:10px}.bg{border:1.5px solid var(--line);border-radius:12px;padding:12px;display:flex;gap:10px;align-items:center}.bg.off{opacity:.45}.bg .s{width:40px;height:40px;flex:none;border:2px solid var(--red);color:var(--red);border-radius:50%;display:grid;place-items:center;font-size:18px;transform:rotate(-12deg)}.bg.off .s{border-color:var(--line);color:var(--mut)}</style>
 <div class="narrow">${back('more','More')}<h1>Progress</h1>
 <div class="row" style="gap:18px">${ring(done,S.set.goal,110)}<div><b style="font-size:22px">${streak()} day streak</b><div class="mut">Best ${S.best} · ${plural(S.freeze,'streak freeze')} saved</div><div class="mut small">Every 7-day streak earns a freeze (up to 2). A freeze covers one missed day automatically.</div></div></div>
 <h2 style="margin-top:28px">Last 16 weeks</h2><div class="cal">${cells.join('')}</div><p class="small mut">Darker squares mean more answers that day.</p>
 <h2 style="margin-top:24px">Totals</h2><div class="list">${[['Answers',S.stats.total||0],['Hiragana learned',c.hl+' / 104'],['Katakana learned',c.kl+' / 104'],['Words learned',c.wl+' / '+(VOCAB.length+KW.length)],['Kanji learned',c.jl+' / '+KJ.length],['Lessons passed',c.ld+' / '+LESSONS.length],['Stories read',Object.keys(S.stats.story).length+' / '+STORIES.length],['Conversations',Object.keys(S.stats.talk).length+' / '+TALKS.length]].map(([a,b])=>`<div class="li"><span>${a}</span><b style="margin-left:auto">${b}</b></div>`).join('')}</div>
 ${typeof timeBlock==='function'?timeBlock():''}<h2 style="margin-top:24px">Badges · ${got} of ${bl.length}</h2><div class="bgs">${bl.map(b=>`<div class="bg ${b[3]?'':'off'}"><span class="s brush">${b[3]?'済':'?'}</span><div><b>${b[1]}</b><div class="mut small">${b[2]}</div></div></div>`).join('')}</div></div>`}

/* ================= SETTINGS ================= */
let resetArm=false;
function vSetup(){const sel=(id,vals,cur,lab=v=>v)=>`<select data-change="${id}">${vals.map(v=>`<option value="${v}" ${v===cur?'selected':''}>${lab(v)}</option>`).join('')}</select>`;
 return `<div class="narrow">${back('more','More')}<h1>Settings and backup</h1>
 <div class="list">
 <div class="li"><div><b>Daily goal</b><div class="mut small">Answers per day, reviews and practice combined</div></div><span style="margin-left:auto">${sel('sgoal',[10,20,30,50,80],S.set.goal)}</span></div>
 <div class="li"><div><b>New cards per day</b><div class="mut small">Fewer new cards means they stick better</div></div><span style="margin-left:auto">${sel('per',[3,5,8,10,15,20,30],S.set.per)}</span></div>
 <div class="li"><div><b>Voice speed</b><div class="mut small">Uses your phone’s Japanese voice</div></div><span style="margin-left:auto">${sel('srate',[.6,.75,.85,1],S.set.rate,v=>({.6:'Very slow',.75:'Slow',.85:'Normal',1:'Fast'})[v])}</span></div>
 <div class="li"><div><b>Romaji in lessons</b></div><button class="chip" style="margin-left:auto" data-act="rotog" aria-pressed="${S.set.romaji}">${S.set.romaji?'On':'Off'}</button></div>
 <div class="li"><div><b>Readings over kanji in stories</b></div><button class="chip" style="margin-left:auto" data-act="furitog" aria-pressed="${S.set.furi}">${S.set.furi?'On':'Off'}</button></div></div>
 <h2 style="margin-top:28px">Backup</h2><div class="tip"><b>Your progress lives on this phone.</b> <span class="mut">Copy a backup now and then (paste it into Notes) so you can restore it if you ever reinstall.</span>
 <div class="row" style="margin-top:10px"><button class="btn" data-act="bkcopy" id="bkCopy">Copy backup</button><button class="btn" data-act="bkopen">Restore from backup</button></div>
 <div id="bkBox" hidden style="margin-top:10px"><textarea id="bkText" rows="4" style="width:100%;font:16px/1.4 monospace" placeholder="Paste your backup here"></textarea><div class="row" style="margin-top:8px"><button class="btn pri" data-act="bkdo">Restore</button><span class="mut small" id="bkMsg"></span></div></div></div>
 <h2 style="margin-top:28px">Start over</h2><p class="mut small">Erases all progress on this phone.</p><button class="btn" data-act="reset" style="border-color:var(--red);color:var(--red)">${resetArm?'Tap again to erase everything':'Reset progress'}</button></div>`}
ACT.sgoal=el=>{S.set.goal=+el.value;save()};ACT.srate=el=>{S.set.rate=+el.value;save();say('こんにちは')};
ACT.bkcopy=async()=>{const t='NN1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));try{await navigator.clipboard.writeText(t);toast('Backup copied. Paste it into Notes.')}catch(e){$('#bkBox').hidden=false;$('#bkText').value=t;$('#bkMsg').textContent='Copy the text above.'}};
ACT.bkopen=()=>{$('#bkBox').hidden=false;$('#bkText').focus()};
ACT.bkdo=()=>{try{const t=$('#bkText').value.trim().replace(/^NN1:/,'');S=merge(JSON.parse(decodeURIComponent(escape(atob(t)))));save();toast('Progress restored');render()}catch(e){$('#bkMsg').textContent='That doesn’t look like a backup.'}};
ACT.reset=()=>{if(!resetArm){resetArm=true;render();setTimeout(()=>{resetArm=false},5000);return}S=fresh();resetArm=false;Q=null;save();toast('Progress erased');location.hash='#home'};


/* ================= COURSE PLAN ================= */
function monday(d){const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return dstr(x)}
function curWeek(){if(!S.course.start){S.course.start=monday(new Date());try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}return Math.max(1,Math.min(COURSE.length,Math.floor((dayNum(today())-dayNum(S.course.start))/7)+1+(S.course.off||0)))}
const R=w=>S.course.r[w]||(S.course.r[w]={});
function rec(k,v,mode){const r=R(curWeek());if(mode==='add')r[k]=(r[k]||0)+v;else if(mode==='set')r[k]=v;else if(mode==='min')r[k]=r[k]?Math.min(r[k],v):v;else r[k]=Math.max(r[k]||0,v)}
const rowsOf=(s,rs)=>{const L=rs.split('+');return KANA.filter(x=>x.s===s&&L.includes(x.row))};
const exCount=n=>{const L=LESSONS.find(l=>l.n===n);return L?L.pts.reduce((a,p)=>a+p.ex.length,0):0};
const range=s=>s.split('-').map(Number);
function info(code,w){const p=code.split(':'),k=p[0],r=S.course.r[w]||{};
 switch(k){
 case 'rows':{const xs=rowsOf(p[1],p[2]),n=xs.filter(x=>S.srs[x.id]).length;return {done:n===xs.length,prog:`${n} of ${xs.length} started`}}
 case 'trace':{const xs=rowsOf(p[1],p[2]),n=xs.filter(x=>S.course.traced[x.ch]).length;return {done:n===xs.length,prog:`${n} of ${xs.length} traced`}}
 case 'lesson':return {done:!!S.done[+p[1]],prog:S.done[+p[1]]?'Passed':'Not passed yet'};
 case 'quiz':{const [a,b]=range(p[1]),m=+p[2];let n=0;for(let i=a;i<=b;i++)if((r['quiz_'+i]||0)>=m)n++;const t=b-a+1;return {done:n===t,prog:t>1?`${n} of ${t} quizzes this week`:(r['quiz_'+a]!=null?`best ${r['quiz_'+a]} of 5 this week`:'Not taken this week')}}
 case 'heard':{const n=+p[1],t=exCount(n),h=Object.keys(S.course.heard[n]||{}).length;return {done:h>=t,prog:`${Math.min(h,t)} of ${t} heard`}}
 case 'story':{const d=!!S.stats.story[STORIES[+p[1]].t];return {done:d,prog:d?'Finished':''}}
 case 'talk':{const d=!!S.stats.talk[TALKS[+p[1]].t];return {done:d,prog:d?'Finished':''}}
 case 'storyoff':{const [a,b]=range(p[1]);let n=0;for(let i=a;i<=b;i++)if(r['storyoff_'+i])n++;return {done:n===b-a+1,prog:`${n} of ${b-a+1} read this week`}}
 case 'talkclean':return {done:!!r['talkclean_'+p[1]],prog:r['talkclean_'+p[1]]?'Perfect run':''};
 case 'talkall':{const n=TALKS.filter(t=>S.stats.talk[t.t]).length;return {done:n===TALKS.length,prog:`${n} of ${TALKS.length} finished`}}
 case 'deck':return {done:!!S.set[p[1]],prog:S.set[p[1]]?'Switched on':'Tap to switch on'};
 case 'listen':{const b=r['listen_'+p[1]];return {done:(b||0)>=+p[2],prog:b!=null?`best ${b} of 10 this week`:'10-question round'}}
 case 'verbs':case 'numq':case 'timeq':{const b=r[k];return {done:(b||0)>=+p[1],prog:b!=null?`best ${b} of 10 this week`:'10-question round'}}
 case 'speed':{const b=r['speed_'+p[1]];return {done:(b||0)>=+p[2],prog:b!=null?`best ${b} this week`:'60-second round'}}
 case 'match':return {done:!!r['match_'+p[1]],prog:r['match_'+p[1]]?`best ${r['match_'+p[1]]}s this week`:''};
 case 'count':{const n=r['c_'+p[1]]||0;return {done:n>=+p[2],prog:`${Math.min(n,+p[2])} of ${p[2]} this week`}}
 case 'notes':{const n=Object.keys(S.notes).filter(id=>id.startsWith(p[1]+':')).length;return {done:n>=+p[2],prog:`${Math.min(n,+p[2])} of ${p[2]} written`}}
 case 'kanji':{const n=KJ.filter(x=>learned(x.id)).length;return {done:n>=+p[1],prog:`${Math.min(n,+p[1])} of ${p[1]} learned`}}
 case 'kanjiseen':{const n=KJ.filter(x=>S.srs[x.id]).length;return {done:n>=+p[1],prog:`${n} of ${p[1]} started`}}
 case 'test':{const t=S.course.tests[p[1]];return {done:!!(t&&t.passed),prog:t&&t.best!=null?`best ${t.best}%`:'In-app test'}}}
 const x=typeof infoX==='function'?infoX(p,k,r,w):null;if(x)return x;
 return {done:false,prog:''}}
const testDone=k=>!!(S.course.tests[k]&&S.course.tests[k].passed);
function items(w){const W=COURSE[w-1],out=W.tasks.map((t,i)=>({key:'t'+i,text:t[0],code:t[1]}));if(W.quiz)out.push({key:'q',text:W.quiz[0],code:W.quiz[1],quiz:1});if(W.test)out.push({key:'x',text:COURSE_TESTS[W.test].name,code:'test:'+W.test,test:1});
 return out.map(it=>{if(it.code==='manual'){const d=!!(S.course.ticks[w]||{})[it.key];return Object.assign(it,{done:d,prog:d?'Ticked':'Tick it when you’ve done it',manual:1})}return Object.assign(it,info(it.code,w))})}
function weekProg(w){const its=items(w);return [its.filter(x=>x.done).length,its.length]}
function courseCheck(){if(!S.course.start)return;const w=curWeek(),ann=S.course.ann[w]||(S.course.ann[w]={});let first=null;
 for(const it of items(w))if(it.done&&!ann[it.key]){ann[it.key]=1;first=first||it}
 const [d,n]=weekProg(w);
 if(d===n&&!S.course.fin[w]){S.course.fin[w]=today();setTimeout(()=>celebrate(w),400)}else if(first)setTimeout(()=>toast(`Course ✓ ${first.text}`),300)}
function celebrate(w){if($('#cele'))return;const nx=w<COURSE.length;
 document.body.insertAdjacentHTML('beforeend',`<div id="cele" style="position:fixed;inset:0;z-index:30;background:rgb(0 0 0/.45);display:grid;place-items:center;padding:20px"><div style="background:var(--bg);border-radius:18px;padding:28px 22px;max-width:380px;text-align:center;box-shadow:0 20px 60px rgb(0 0 0/.3)"><div class="seal brush" style="width:72px;height:72px;font-size:40px;margin:0 auto 14px;border-radius:14px">済</div><h2>Week ${w} complete!</h2><p class="mut">${esc(COURSE[w-1].t)}: every task done.${nx?' The next week starts on Monday, or you can start it now.':' You finished Japanese 1. おめでとう!'}</p><div class="row center">${nx&&w===curWeek()?`<button class="btn pri" data-act="celenext">Start week ${w+1} now</button>`:''}<button class="btn" data-act="celeclose">Keep practising</button></div></div></div>`)}
ACT.celeclose=()=>{const c=$('#cele');if(c)c.remove()};
ACT.celenext=()=>{ACT.celeclose();S.course.off=(S.course.off||0)+1;save();CW=null;if(location.hash==='#course')render();else location.hash='#course'};
let JUMPQ=false,NQSTART=null;
function launch(code){const p=code.split(':'),k=p[0],cw=curWeek(),r=R(cw),go=h=>{if(location.hash===h)render();else location.hash=h};
 switch(k){
 case 'rows':return go('#review');
 case 'trace':{const xs=rowsOf(p[1],p[2]),x=xs.find(x=>!S.course.traced[x.ch])||xs[0];kScript=p[1];kId=x.id;return go('#kana')}
 case 'lesson':case 'heard':LQ=null;return go('#lesson-'+p[1]);
 case 'quiz':{const [a,b]=range(p[1]);let n=a;for(let x=a;x<=b;x++)if((r['quiz_'+x]||0)<+p[2]){n=x;break}LQ=null;JUMPQ=true;return go('#lesson-'+n)}
 case 'story':return go('#story-'+p[1]);
 case 'storyoff':{const [a,b]=range(p[1]);let n=a;for(let x=a;x<=b;x++)if(!r['storyoff_'+x]){n=x;break}S.set.furi=false;save();return go('#story-'+n)}
 case 'talk':case 'talkclean':TQ=null;return go('#talk-'+p[1]);
 case 'talkall':{const n=Math.max(0,TALKS.findIndex(t=>!S.stats.talk[t.t]));TQ=null;return go('#talk-'+n)}
 case 'deck':S.set[p[1]]=true;save();toast('Switched on in Review');return render();
 case 'listen':LS={t:p[1]};return go('#listen');
 case 'verbs':VQ=null;return go('#verbs');
 case 'numq':case 'timeq':NQ=null;NQSTART=k==='numq'?'num':'time';return go('#numbers');
 case 'speed':SR={t:p[1]};return go('#speed');
 case 'match':MQ={t:p[1]};return go('#match');
 case 'count':if(p[1]==='verbs')VQ=null;return go('#'+({reading:'reading',build:'build',spell:'spell',drill:'drill',verbs:'verbs',shadow:'shadow'})[p[1]]);
 case 'notes':return go('#kanji');
 case 'kanji':case 'kanjiseen':S.set.j=true;save();return go('#review');
 case 'test':TS=null;return go('#test-'+p[1])}
 if(typeof launchX==='function')launchX(p,k)}
function termGrade(T,cw){if(cw<T.from)return null;const last=Math.min(cw-1,T.to);if(last<T.from)return {pending:true};const off=S.course.off||0,base=dayNum(S.course.start),weeks=last-T.from+1;
 const d0=base+(T.from-1-off)*7,d1=base+(last-off)*7-1;let days=0;for(const [k,v] of Object.entries(S.daily)){const n=dayNum(k);if(n>=d0&&n<=d1&&((v.r||0)+(v.p||0))>0)days++}
 const hw=Math.min(1,days/Math.max(1,weeks*6));let qn=0,qd=0,tn=0,td=0,ex=0,exDone=false,tasks=0,tdone=0;
 for(let w=T.from;w<=last;w++){for(const it of items(w)){if(it.test){const X=COURSE_TESTS[COURSE[w-1].test];if(X.exam){ex=1;exDone=it.done}else{tn++;if(it.done)td++}}else if(it.quiz){qn++;if(it.done)qd++}else{tasks++;if(it.done)tdone++}}}
 const parts=[hw*30,qn?qd/qn*20:0,tn?td/tn*20:0,exDone?30:0],max=30+(qn?20:0)+(tn?20:0)+(ex?30:0),score=Math.round(parts.reduce((a,b)=>a+b,0)/max*100);
 return {hw:Math.round(hw*30),q:`${qd}/${qn}`,t:`${td}/${tn}`,ex:ex?(exDone?'Passed':'Not yet'):'Week '+T.to,score,grade:score>=90?'A':score>=80?'B':score>=70?'C':score>=60?'D':'F',final:cw>T.to}}
let CW=null;
const partsText=T=>T.parts.map(([k,a,n])=>`${n} ${SECTION_NAMES[k].toLowerCase()}`).join(' · ');
function vCourse(){const cw=curWeek(),w=CW||cw,W=COURSE[w-1],term=TERMS.find(t=>w>=t.from&&w<=t.to),its=items(w),d=its.filter(x=>x.done).length,n=its.length;
 const row=it=>`<button class="mi ${it.done?'done':''}" data-act="mission" data-w="${w}" data-k="${it.key}"><span class="ck ${it.done?'on':''}">${it.done?'✓':''}</span><span class="tx"><span>${esc(it.text)}</span>${it.prog?`<small>${esc(it.prog)}</small>`:''}</span><span class="go">${it.manual?(it.done?'Undo':'Tick'):(it.done?'Again ›':'Start ›')}</span></button>`;
 let h=`<style>.ck{width:30px;height:30px;flex:none;border:2px solid var(--line);border-radius:8px;color:#fff;font-weight:700;display:grid;place-items:center}.ck.on{background:var(--ok);border-color:var(--ok)}
 .mi{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:12px 2px;min-height:60px}.mi .tx{flex:1;display:flex;flex-direction:column}.mi small{color:var(--mut);font-size:13px}.mi .go{font-weight:700;color:var(--red);font-size:14px;white-space:nowrap}.mi.done .go{color:var(--mut)}.mi.done .tx>span{color:var(--mut)}
 .wk{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:6px 0 14px}.wk button{border:1.5px solid var(--line);border-radius:10px;background:var(--bg);min-height:44px;font-size:13px;font-weight:600;padding:4px}.wk button.cur{border-color:var(--red);color:var(--red)}.wk button.sel{box-shadow:inset 0 0 0 2px var(--ind)}.wk button.full{background:var(--oksoft)}
 @media(max-width:600px){.rc thead{display:none}.rc tr{display:grid;grid-template-columns:1fr 1fr;padding:8px 0;border-bottom:1px solid var(--line)}.rc td{border:0;padding:2px 0!important}.rc td::before{content:attr(data-l)' ';color:var(--mut);font-size:12px}}</style>
 <div class="narrow"><p class="mut" style="margin:4px 0 0;font-weight:600">Japanese 1 · Term ${term.n}: ${esc(term.name)}</p><h1>Week ${w} of ${COURSE.length}${w===cw?'':' <span class="mut" style="font-size:.5em">(you’re on week '+cw+')</span>'}</h1>
 <div class="bar"><i style="width:${((cw-1)/COURSE.length*100).toFixed(1)}%"></i></div>
 <div class="card" style="text-align:left"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${esc(W.t)}</h2><span class="${d===n?'ok':'mut'}">${d===n?'Week complete ✓':`${d} of ${n} done`}</span></div>
 <p class="small mut" style="margin:6px 0 0">Tap a task to jump straight into it. It ticks itself when you hit the target.</p>
 <h3 style="margin-top:12px">This week</h3><div>${its.filter(x=>!x.quiz&&!x.test).map(row).join('')}</div>`;
 const q=its.find(x=>x.quiz);if(q)h+=`<h3>Friday quiz</h3><div>${row(q)}</div>`;
 const x=its.find(x=>x.test);if(x){const T=COURSE_TESTS[W.test],st=S.course.tests[W.test];
  h+=`<div class="tip" style="margin-top:18px;position:relative"><h3 style="margin-top:0;padding-right:56px">${T.name}${T.exam?' · term exam':''}</h3><p class="small" style="margin:4px 0">${T.parts.reduce((a,p)=>a+p[2],0)} questions: ${esc(partsText(T))}.</p><p class="small mut">Graded by the app. Pass mark ${T.pass}%. Retake as often as you need; new questions each time.</p>${st&&st.best!=null?`<p class="small"><b>Best: ${st.best}%</b>${st.last!=null?` · last ${st.last}%`:''}</p>`:''}<button class="btn ${x.done?'':'pri'}" data-act="mission" data-w="${w}" data-k="x">${st&&st.best!=null?'Retake test':'Start test'}</button>${x.done?'<span class="stamp brush" style="top:16px" aria-label="Passed">済</span>':''}</div>`}
 h+=`</div><div class="row" style="margin-top:14px;justify-content:space-between">${w>1?`<button class="btn sm" data-act="cview" data-w="${w-1}">← Week ${w-1}</button>`:'<span></span>'}${w!==cw?`<button class="btn sm" data-act="cview" data-w="${cw}">Back to this week</button>`:''}${w<COURSE.length?`<button class="btn sm" data-act="cview" data-w="${w+1}">Week ${w+1} →</button>`:''}</div>`;
 if(w===cw)h+=`<div class="row" style="margin-top:10px"><button class="btn sm" data-act="cshift" data-d="-1" ${cw>1?'':'disabled'}>Repeat a week</button><button class="btn sm" data-act="cshift" data-d="1" ${cw<COURSE.length?'':'disabled'}>Move on to week ${Math.min(COURSE.length,cw+1)} early</button></div><p class="small mut">A new week starts every Monday. Finish a week early and you can start the next one right away.</p>`;
 h+=`<h2 style="margin-top:28px">Report card</h2><p class="small mut">Homework (days you studied, 6 a week) 30 · Friday quizzes 20 · unit tests 20 · term exam 30. Grades count finished weeks.</p><table class="rc" style="width:100%;border-collapse:collapse"><thead><tr>${['Term','Homework','Quizzes','Unit tests','Exam','Grade'].map(x=>`<th style="text-align:left;padding:6px;border-bottom:1px solid var(--line);font-size:14px">${x}</th>`).join('')}</tr></thead><tbody>${TERMS.map(T=>{const g=termGrade(T,cw);return `<tr><td data-l="Term" style="padding:6px"><b>Term ${T.n}</b></td>${g&&g.pending?`<td data-l="" style="padding:6px" colspan="5" class="mut">First grade after week ${T.from} ends</td>`:g?`<td data-l="Homework" style="padding:6px">${g.hw}/30</td><td data-l="Quizzes" style="padding:6px">${g.q}</td><td data-l="Unit tests" style="padding:6px">${g.t}</td><td data-l="Exam" style="padding:6px">${g.ex}</td><td data-l="Grade" style="padding:6px"><b>${g.grade}</b> <span class="mut small">${g.score}%${g.final?'':' so far'}</span></td>`:`<td data-l="" style="padding:6px" colspan="5" class="mut">Starts week ${T.from}</td>`}</tr>`}).join('')}</tbody></table>
 <h2 style="margin-top:28px">All ${COURSE.length} weeks</h2>${TERMS.map(T=>`<h3>Term ${T.n} · ${esc(T.name)}</h3><div class="wk">${Array.from({length:T.to-T.from+1},(x,i)=>{const k=T.from+i,[a,b]=weekProg(k);return `<button class="${k===cw?'cur':''} ${k===w?'sel':''} ${a===b?'full':''}" data-act="cview" data-w="${k}" title="${esc(COURSE[k-1].t)}">W${k}${COURSE[k-1].test?' ★':''}</button>`}).join('')}</div>`).join('')}<p class="small mut">★ = a test week. Green = everything done.</p></div>`;
 return h}
ACT.mission=b=>{const w=+b.dataset.w,it=items(w).find(x=>x.key===b.dataset.k);if(!it)return;
 if(it.manual){const t=S.course.ticks[w]=Object.assign({},S.course.ticks[w]||{});t[it.key]=!t[it.key];save();render();return}launch(it.code)};
ACT.cview=b=>{CW=+b.dataset.w;render();scrollTo(0,0)};
ACT.cshift=b=>{S.course.off=(S.course.off||0)+ +b.dataset.d;CW=null;save();render()};

/* ================= IN-APP TESTS ================= */
let TS=null;
const many=(pool,n)=>{if(!pool.length)return [];let out=[];while(out.length<n)out=out.concat(shuffle(pool));return out.slice(0,n)};
const distinctOpts=(ans,pool,f)=>{const seen=new Set([f(ans)]),o=[ans];for(const x of shuffle(pool)){if(o.length>=4)break;const v=f(x);if(!seen.has(v)){seen.add(v);o.push(x)}}return shuffle(o)};
const inR=(n,a)=>n>=a[0]&&n<=a[1];
function genSection(kind,arg,n){
 switch(kind){
 case 'kana':{const pool=KANA.filter(k=>arg.includes(k.s));return many(pool,n).map(c=>({type:'type',big:c.ch,label:'Type the romaji',ans:c.r,alts:ALT[c.r]||[],plain:c.ch}))}
 case 'listen':{if(arg==='j'){const pool=KJ.filter(k=>S.srs[k.id]).length>=6?KJ.filter(k=>S.srs[k.id]):KJ.slice(0,20);return many(pool,n).map(k=>{const o=distinctOpts(k,pool,x=>x.ex);return {type:'mc',label:'Which word did you hear?',say:k.exr,opts:o.map(x=>x.ex),ans:k.ex,plain:'(audio) '+k.exr,two:1}})}
  const pool=arg==='w'?(()=>{let w=[...doneVocab(),...KW.filter(v=>S.srs[v.id])];if(w.length<8)w=VOCAB.slice(0,40);return w.map(v=>({jp:v.k}))})():KANA.filter(k=>k.s===arg&&k.g!=='yoon').map(k=>({jp:k.ch}));
  return many(pool,n).map(a=>{const o=distinctOpts(a,pool,x=>x.jp);return {type:'mc',label:'What did you hear?',say:a.jp,opts:o.map(x=>x.jp),ans:a.jp,plain:'(audio) '+a.jp,two:1}})}
 case 'vocab':case 'kwords':{const pool=kind==='kwords'?KW:VOCAB.filter(v=>inR(v.n,arg));return many(pool,n).map(v=>{const o=distinctOpts(v,pool,x=>x.en);return {type:'mc',big:v.k,small:v.kj,label:'What does it mean?',opts:o.map(x=>x.en),ans:v.en,plain:v.k}})}
 case 'grammar':{const pool=[];LESSONS.filter(L=>inR(L.n,arg)).forEach(L=>L.quiz.forEach(q=>pool.push(q)));return many(pool,n).map(q=>({type:'mc',text:q[0],opts:shuffle(q.slice(1)),ans:q[1],plain:q[0]}))}
 case 'build':{let pool=SENTS.filter(s=>inR(s[0],arg));if(!pool.length)pool=SENTS.filter(s=>s[0]<=arg[1]);return many(pool,n).map(s=>({type:'build',text:s[2],label:'Put the pieces in order',tiles:shuffle(s[1].slice()),ans:s[1].join(''),show:s[1].join(' '),plain:s[2]}))}
 case 'verbs':{const fs=FORMS.filter(f=>f[2]>=arg[0]&&f[2]<=arg[1]);return Array.from({length:n},()=>{const f=pick(fs),v=pick(VERBS),a=conj(v,f[0]),wrong=new Set();for(const g of shuffle(FORMS))if(g[0]!==f[0]){const x=conj(v,g[0]);if(x!==a)wrong.add(x)}const mist=({te:[stemI(v)+'て',v[0]+'て'],ta:[stemI(v)+'た',v[0]+'た'],nai:[stemI(v)+'ない',v[0]+'ない'],masu:[v[0]+'ます'],tai:[v[0]+'たい']})[f[0]]||[];const o=[...new Set([...mist.filter(x=>x!==a),...shuffle([...wrong])])].slice(0,3);return {type:'mc',big:v[0],small:v[3],label:'→ '+f[1],opts:shuffle([a,...o]),ans:a,plain:`${v[0]} → ${f[1]}`,two:1}})}
 case 'num':return Array.from({length:n},(x,i)=>{const q=nqNew(i%2?'time':'num');return {type:'mc',big:q.q,label:'How do you read it?',opts:q.opts,ans:q.a,plain:q.q}});
 case 'kanji':case 'kanjiread':{const seen=KJ.filter(k=>S.srs[k.id]),pool=seen.length>=Math.max(8,n)?seen:KJ.slice(0,Math.max(30,seen.length));
  return many(pool,n).map(k=>{if(kind==='kanji'){const o=distinctOpts(k,pool,x=>x.en);return {type:'mc',big:k.ch,label:'What does it mean?',opts:o.map(x=>x.en),ans:k.en,plain:k.ch}}const o=distinctOpts(k,pool,x=>x.exr);return {type:'mc',big:k.ex,label:'How is it read?',opts:o.map(x=>x.exr),ans:k.exr,plain:k.ex,two:1}})}
 case 'story':{const pool=[];STORIES.forEach((s,i)=>{if(inR(i,arg))s.lines.forEach(l=>pool.push(l))});return many(pool,n).map(l=>{const o=distinctOpts(l,pool,x=>x[1]);return {type:'mc',html:furi(l[0]),label:'What does this line mean?',opts:o.map(x=>x[1]),ans:l[1],plain:plainOf(l[0])}})}}
 return []}
function startTest(key){const T=COURSE_TESTS[key],qs=[];for(const [k,a,n] of T.parts)genSection(k,a,n).forEach(q=>{q.sec=k;qs.push(q)});TS={key,qs,i:0,ans:[],picked:[],done:false}}
function finishTest(){const T=COURSE_TESTS[TS.key];let right=0;const by={};TS.qs.forEach((q,i)=>{const ok=!!(TS.ans[i]&&TS.ans[i].ok);by[q.sec]=by[q.sec]||[0,0];by[q.sec][1]++;if(ok){by[q.sec][0]++;right++}});
 const pct=Math.round(right/TS.qs.length*100);Object.assign(TS,{done:true,pct,by,right});const prev=S.course.tests[TS.key]||{};
 S.course.tests[TS.key]={best:Math.max(prev.best||0,pct),last:pct,passed:!!prev.passed||pct>=T.pass,at:today()};
 const d=dayRec();d.p=(d.p||0)+TS.qs.length;S.stats.total+=TS.qs.length;bump();save()}
function answer(given){const q=TS.qs[TS.i];let ok;if(q.type==='type'){const v=String(given).trim().toLowerCase().replace(/\s+/g,'');ok=v===q.ans||q.alts.includes(v)}else ok=given===q.ans;
 TS.ans[TS.i]={given,ok};TS.i++;TS.picked=[];if(TS.i>=TS.qs.length)finishTest();render();const nq=TS.qs[TS.i];if(!TS.done&&nq&&nq.say)setTimeout(()=>say(nq.say),250)}
function vTest(key){const T=COURSE_TESTS[key];if(!T)return back('course','Course');
 const head=`<div class="narrow"><a class="back" href="#course">← Course</a>`;
 if(!TS||TS.key!==key)return head+`<h1>${T.name}</h1><p>${T.parts.reduce((a,p)=>a+p[2],0)} questions in ${T.parts.length} sections. Pass mark ${T.pass}%.</p><div class="list">${T.parts.map(([k,a,n])=>`<div class="li"><span>${SECTION_NAMES[k]}</span><b style="margin-left:auto">${n}</b></div>`).join('')}</div><div class="tip" style="margin-top:14px">Like a real test: no hints and no right-or-wrong until the end. Turn your sound on for listening. Answers are graded by the app, and you’ll see every mistake afterwards.</div>${S.course.tests[key]&&S.course.tests[key].best!=null?`<p><b>Best so far: ${S.course.tests[key].best}%</b></p>`:''}<button class="btn pri" data-act="tstart" data-k="${key}">Start test</button></div>`;
 if(TS.done){const pass=TS.pct>=T.pass;
  return head+`<div class="card"><div class="seal brush" style="width:72px;height:72px;font-size:40px;margin:0 auto 12px;border-radius:14px;background:${pass?'var(--red)':'var(--mut)'}">${pass?'済':'再'}</div><h1>${TS.pct}%</h1><p class="${pass?'ok':'no'}" style="font-size:18px">${pass?`Passed! (pass mark ${T.pass}%)`:`Not yet: you need ${T.pass}%. Review the mistakes below and try again.`}</p><p class="mut">${TS.right} of ${TS.qs.length} right</p></div>
  <h2 style="margin-top:22px">By section</h2><div class="list">${Object.entries(TS.by).map(([k,[a,b]])=>`<div class="li"><span>${SECTION_NAMES[k]}</span><b style="margin-left:auto" class="${a/b>=T.pass/100?'ok':'no'}">${a} / ${b}</b></div>`).join('')}</div>
  ${TS.right<TS.qs.length?`<h2 style="margin-top:22px">Your mistakes</h2><div class="list">${TS.qs.map((q,i)=>TS.ans[i]&&TS.ans[i].ok?'':`<div class="li" style="display:block"><div class="jp"><b>${esc(q.plain)}</b>${q.label&&q.type!=='type'?` <span class="mut small">${esc(q.label)}</span>`:''}</div><div class="small no">You: ${esc((TS.ans[i]||{}).given||'(blank)')}</div><div class="small ok">Answer: ${esc(q.show||q.ans)}</div></div>`).join('')}</div>`:''}
  <div class="row" style="margin-top:18px"><button class="btn pri" data-act="tstart" data-k="${key}">${pass?'Take it again':'Retake'}</button><a class="btn" href="#course">Back to course</a></div></div>`}
 const q=TS.qs[TS.i],N=TS.qs.length;
 AFTER=()=>{const a=$('#tin');if(a)a.focus({preventScroll:true})};
 let h=head+`<div class="row" style="justify-content:space-between"><b>${T.name}</b><span class="mut">${TS.i+1} of ${N} · ${SECTION_NAMES[q.sec]}</span></div><div class="bar"><i style="width:${(TS.i/N*100).toFixed(1)}%"></i></div><div class="card">`;
 if(q.say)h+=`<button class="btn pri" data-say="${esc(q.say)}" style="min-width:180px">${SPK} Play sound</button>`;
 if(q.big)h+=glyphBox(q.big)+(q.small?`<p class="mut jp" style="margin-top:-6px">${esc(q.small)}</p>`:'');
 if(q.html)h+=`<div class="jp" style="font-size:22px;line-height:1.9;margin:8px 0">${q.html}</div>`;
 if(q.text)h+=`<p class="jp" style="font-size:19px;font-weight:600">${esc(q.text)}</p>`;
 if(q.label)h+=`<p class="mut">${esc(q.label)}</p>`;
 if(q.type==='mc')h+=`<div class="opts ${q.two?'two':''}">${q.opts.map((o,i)=>`<button class="opt jp" data-act="tans" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
 else if(q.type==='type')h+=`<input id="tin" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" data-enter="ttype"><div class="row center"><button class="btn pri" data-act="ttype">Next</button></div>`;
 else{const used=TS.picked;h+=`<div style="min-height:58px;border-bottom:2px solid var(--line);display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:8px 0">${used.map((k,j)=>`<button class="opt jp" style="font-size:19px;min-height:44px;padding:6px 12px" data-act="tun" data-j="${j}">${esc(q.tiles[k])}</button>`).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:14px 0">${q.tiles.map((t,k)=>used.includes(k)?'':`<button class="opt jp" style="font-size:19px;min-height:44px;padding:6px 12px" data-act="tpk" data-k="${k}">${esc(t)}</button>`).join('')}</div><button class="btn pri" data-act="tbuild" ${used.length===q.tiles.length?'':'disabled'}>Next</button>`}
 return h+`</div><p class="small mut" style="margin-top:12px">Leaving this screen keeps your place until you close the app.</p></div>`}
ACT.tstart=b=>{startTest(b.dataset.k);render();scrollTo(0,0);const q=TS.qs[0];if(q&&q.say)setTimeout(()=>say(q.say),250)};
ACT.tans=b=>{const q=TS.qs[TS.i];answer(q.opts[+b.dataset.i])};
ACT.ttype=()=>answer(($('#tin')||{}).value||'');
ACT.tpk=b=>{TS.picked.push(+b.dataset.k);render()};ACT.tun=b=>{TS.picked.splice(+b.dataset.j,1);render()};
ACT.tbuild=()=>{const q=TS.qs[TS.i];answer(TS.picked.map(k=>q.tiles[k]).join(''))};

/* ================= boot ================= */
const VIEWS={cards:vCards,test:vTest,course:vCourse,home:vHome,review:vReview,learn:vLearn,practice:vPractice,more:vMore,kana:vKana,lessons:vLessons,lesson:vLesson,kwords:vKwords,kanji:vKanji,numbers:vNumbers,stories:vStories,story:vStory,talks:vTalks,talk:vTalk,drill:vDrill,listen:vListen,match:vMatch,speed:vSpeed,build:vBuild,spell:vSpell,verbs:vVerbs,reading:vReading,dict:vDict,phrases:vPhrases,progress:vProgress,setup:vSetup};
S.badges=S.badges||{};{const quiet=badgeList();for(const b of quiet)if(b[3]&&!S.badges[b[0]])S.badges[b[0]]=today()}

