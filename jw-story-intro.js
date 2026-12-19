/* V236.58 이야기 《새벽별 등불과 여덟 번째 노래》 (독립 스크립트, 게임 규칙은 건드리지 않음)
   - 첫 시작 그림책 5장: 탐험가로 들어올 때 탐험가마다 한 번.
   - 2장 달빛 호수: 1장을 다 보고 달빛 호수(지역 1)에 들어서면 같은 방식(정답 5·10, 호수 보스). 2장 정답 10 뒤 꼬미가 가끔 "퐁!" 불꽃.
   - 3장 바람의 협곡: 2장을 다 보고 협곡(지역 2)에 들어서면 같은 방식. s5 앞쪽에 '바람에게 길 알려 주기' 놀이(Left·Up·Right·Down, 틀려도 벌 없음). 3장 정답 10 뒤 꼬미가 가끔 활공.
   - 1장 초록빛 숲: 첫 그림책 뒤 정답 수·보스 기록을 보고 장면을 띄움(문제를 푼 직후에만).
       s1 첫 답 · s2 정답 5 · s3 정답 10(꼬미 탄생) · s4 숲 보스 도전 시작 또는 정답 30 · s5 숲 보스를 이겼거나(숲을 지났고 정답 40)
   - 꼬미가 태어난 뒤: 정답이면 꼬미가 반짝이를 "냠!", 틀리면 "뿌…".
   읽는 곳: little_lab_growth_v1_(earned·correctCount), little_lab_v71_battle_(region·raid·wins) — 읽기만 함.
   저장: jw_story_v1_<탐험가>_<학년>. 다시 보기: JWStory.show('intro'|'c1s1'~'c1s5') · 시험: ?story=1 · 끄기: ?story=0 */
(function(){'use strict';
if(window.JWStory||/[?&]story=0\b/.test(location.search))return;
var D=document,W=window,FORCE=/[?&]story=1\b/.test(location.search);
var BASE=(function(){var s=D.currentScript&&D.currentScript.src;return s?s.replace(/[^\/]*$/,''):'./'})();
var BOOKS={
 intro:[
  {img:'p1',t:'아주 먼 옛날, 아르누리에는 일곱 가지 노래로 아침이 왔어요.'},
  {img:'p2',t:'그런데 흐림안개가 덮이자, 모두 이름과 노래를 잊고 잠들어 버렸어요.'},
  {img:'p3',w:'다온 할머니',t:'얘야, 이 새벽별 등불을 받아 주렴. 네가 알아낸 답이 등불을 밝혀 줄 거란다.'},
  {img:'p4',w:'토리',t:'안녕! 나는 토리야. 같이 일곱 고장을 깨우러 가자! …헤헤, 지도가 거꾸로네!'},
  {img:'p5',up:1,t:'문제를 하나 풀 때마다 등불이 반짝여요. 자, 첫 모험을 떠나 볼까?'}],
 c1s1:[
  {img:'c1/1',ch:'1장 · 초록빛 숲',w:'토리',t:'어? 길이 또 숨었어! 지도에는… 어, 지도가 거꾸로네. 헤헤.'},
  {img:'c1/1',t:'정답을 맞혀 등불이 반짝이면, 숨은 길이 하나씩 나타나요!'}],
 c1s2:[
  {img:'c1/2',w:'가시 늑대',t:'가까이 오지 마! …아, 그 빛 따뜻하다.'},
  {img:'c1/2',w:'가시 늑대',t:'이 알이 안개 속에서 추울까 봐 내가 품고 있었어.'},
  {img:'c1/2',w:'토리',t:'우리 등불이라면 알을 깨울 수 있을지도 몰라! 문제를 더 맞혀 보자!'}],
 c1s3:[
  {img:'c1/3',t:'쩍! 알에 금이 갔어요!'},
  {img:'c1/4',w:'아기 용',t:'뿌!'},
  {img:'c1/4',w:'토리',t:'와, 먹보다! 이름은… 꼬미 어때?'},
  {img:'c1/4',w:'꼬미',t:'뿌뿌!'},
  {img:'c1/4',t:'이제 정답을 맞히면 꼬미가 반짝이를 냠! 받아먹어요.'}],
 c1s4:[
  {img:'c1/5',w:'고목 수호자',t:'오지 마라… 내 어린 나무들이 안개 속에서 길을 잃을라.'},
  {img:'c1/5',w:'토리',t:'할아버지 나무가 새싹들을 지키려고 길을 다 막았나 봐.'},
  {img:'c1/5',t:'등불을 더 밝게 하면 할아버지도 안심할 거예요!'}],
 c1s5:[
  {img:'c1/6',w:'새싹들',t:'할아버지, 우리 여기 있어요!'},
  {img:'c1/7',w:'고목 수호자',t:'고맙구나, 작은 탐험가야. 네 빛 덕분에 아이들이 다 보이는구나.'},
  {img:'c1/7',t:'새벽별 등불에 첫 번째 초록 빛이 켜졌어요!'},
  {img:'c1/8',w:'꼬미',t:'뿌?'},
  {img:'c1/8',t:'그때, 꼬미만 무언가를 보았어요… 다음 이야기는 달빛 호수에서!'}],
 c2s1:[
  {img:'c2/1',ch:'2장 · 달빛 호수',w:'토리',t:'앗! 물속에도 달이 하나 더 있어!'},
  {img:'c2/1',w:'호수 거북',t:'영차! 떨어진 달을 건져야 해!'},
  {img:'c2/1',t:'정답을 맞히면 밤하늘에 별이 하나씩 다시 떠요.'}],
 c2s2:[
  {img:'c2/2',t:'영차, 영차… 쑥! 그런데 나온 건 달이 아니라 커다란 수초 뭉치!'},
  {img:'c2/2',w:'꼬미',t:'뿌! …퉤!'},
  {img:'c2/2',w:'물방울 정령',t:'별이 몇 개였는지 아무도 기억 못 해요…'},
  {img:'c2/2',w:'토리',t:'그럼 우리가 하나씩 세어 보자!'}],
 c2s3:[
  {img:'c2/3',t:'에… 에취! 퐁!'},
  {img:'c2/3',w:'토리',t:'꼬미가 불을 뿜었다!'},
  {img:'c2/3',w:'달빛 가오리',t:'고마워! 해룡님이 호수 가운데에 계셔. 아기 달을 지키신대.'},
  {img:'c2/3',t:'이제 꼬미가 가끔 작은 불꽃을 퐁! 뿜어요.'}],
 c2s4:[
  {img:'c2/4',w:'달빛 해룡',t:'하늘에서 아기 달이 떨어졌어. 내가 지켜 줘야 해.'},
  {img:'c2/4',w:'토리',t:'어? 저건 물에 비친 거 아닐까?'},
  {img:'c2/4',t:'별을 하나씩 다시 띄우면 해룡님도 알게 될 거예요!'}],
 c2s5:[
  {img:'c2/5',w:'달빛 해룡',t:'하늘에 하나, 물 위에 하나… 아기 달이 아니라 거울이었구나!'},
  {img:'c2/6',w:'달빛 해룡',t:'고맙다, 작은 탐험가야. 이제 마음 놓고 웃을 수 있겠어.'},
  {img:'c2/6',t:'새벽별 등불에 두 번째 은빛이 켜졌어요!'},
  {img:'c2/7',w:'토리',t:'꼬미야, 먹지 마! …「바람이 길을 잃었어요. 도와주세요」?'},
  {img:'c2/7',t:'다음 이야기는 바람의 협곡에서!'}],
 c3s1:[
  {img:'c3/1',ch:'3장 · 바람의 협곡',w:'토리',t:'우와, 편지 눈이 와! 지도대로라면… 하늘로 걸어가야 하는데?'},
  {img:'c3/1',t:'토리는 오늘도 지도를 거꾸로 들고 있었어요.'},
  {img:'c3/1',t:'정답을 맞히면 편지가 하나씩 제 주인을 찾아가요!'}],
 c3s2:[
  {img:'c3/2',w:'토리',t:'하하! 꼬미 코에 편지가 착 붙었어!'},
  {img:'c3/2',w:'꼬미',t:'뿌우? …에취!'},
  {img:'c3/2',w:'협곡 골렘',t:'Hello! 안녕! 내 이정표 글씨가 바람에 다 날아갔어. 어느 쪽이 어디지?'},
  {img:'c3/2',w:'토리',t:'걱정 마! 나도 길을 자주 잃는데, 친구랑 같이 찾으면 되더라!'}],
 c3s3:[
  {img:'c3/3',t:'바람이 휘잉! 꼬미가 작은 날개를 쫙 폈어요.'},
  {img:'c3/3',w:'꼬미',t:'뿌우우~!'},
  {img:'c3/3',w:'토리',t:'날았다! 우리 꼬미가 날았어!'},
  {img:'c3/3',w:'바람 매',t:'작은 용아, 잘했어! 저 꼭대기에서 그리핀님이 도움을 기다리고 계셔.'},
  {img:'c3/3',t:'이제 꼬미가 가끔 슝~ 바람을 타고 날아요.'}],
 c3s4:[
  {img:'c3/4',w:'폭풍 그리핀',t:'바람을 보내야 하는데… 어디로 가라고 하는지 잊어버렸어!'},
  {img:'c3/4',w:'폭풍 그리핀',t:'또 엉뚱한 곳으로 편지를 보낼까 봐 겁이 나.'},
  {img:'c3/4',w:'토리',t:'괜찮아! 우리가 같이 길을 찾아 줄게!'}],
 c3s5:[
  {img:'c3/4',w:'토리',t:'바람에게 길을 알려 주자! 편지를 어느 쪽으로 보낼까?'},
  {img:'c3/4',g:'wind',t:''},
  {img:'c3/5',w:'폭풍 그리핀',t:'Up! Down! Left! Right! 기억났어! 길을 잃어도 같이 찾으면 되는구나!'},
  {img:'c3/6',w:'폭풍 그리핀',t:'Thank you! 고마워, 작은 탐험가야. 이제 답장이 모두 날아갈 거야!'},
  {img:'c3/6',t:'새벽별 등불에 세 번째 바람빛이 켜졌어요!'},
  {img:'c3/7',w:'폭풍 그리핀',t:'그런데 이 하얀 깃털 편지는 아주 높은 하늘에서 왔어. 네가 맡아 줄래?'},
  {img:'c3/7',t:'그때 멀리 동굴에서 목소리가 들렸어요. 「안녕… 안녕… 안녕…」'},
  {img:'c3/7',w:'토리',t:'어? 누가 자꾸 똑같은 말을 하지? 다음은 수정 동굴이다!'}]
};
var WC={'토리':'#5a8ae8','꼬미':'#ef8a2a','아기 용':'#ef8a2a','다온 할머니':'#c0567a','가시 늑대':'#4f9a4a','고목 수호자':'#8a6a3a','새싹들':'#6ab04a','호수 거북':'#2f9a8a','물방울 정령':'#3a8ad8','달빛 가오리':'#4a5ab8','달빛 해룡':'#6a6ad0','협곡 골렘':'#8a7358','바람 매':'#4c8f2f','폭풍 그리핀':'#2f7d55'};
function pk(){var p='',g='';try{p=player;g=grade}catch(e){}return p?encodeURIComponent(p)+'_'+encodeURIComponent(g):''}
function jget(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function st(){var k=pk();if(!k)return null;var s=jget('jw_story_v1_'+k);if(!s||typeof s!=='object'){s={seen:{}};try{if(localStorage.getItem('jw_story_intro_v1_'+k))s.seen.intro=1}catch(e){}}if(!s.seen)s.seen={};return s}
function save(s){var k=pk();if(k&&s)try{localStorage.setItem('jw_story_v1_'+k,JSON.stringify(s))}catch(e){}}
function growth(){var g=jget('little_lab_growth_v1_'+pk())||{};return {n:Math.max(0,Number(g.earned)||0),c:Math.max(0,Math.floor(Number(g.correctCount)||0))}}
function battle(){return jget('little_lab_v71_battle_'+pk())||{}}

var css='#jwStory{position:fixed;inset:0;z-index:2147483600;background:#1a1208;overflow:hidden;font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif;user-select:none;-webkit-user-select:none;touch-action:manipulation}'+
'#jwStory .pg{position:absolute;inset:0;background-size:cover;background-position:center 30%;opacity:0;transition:opacity .7s}'+
'#jwStory .pg.on{opacity:1;animation:jwsKB 14s ease-out forwards}'+
'@keyframes jwsKB{from{transform:scale(1.02)}to{transform:scale(1.1)}}'+
'#jwStory .tx{position:absolute;left:50%;bottom:3.5vh;transform:translateX(-50%);width:min(70vw,1000px);box-sizing:border-box;padding:2.2vh 3vw 2.4vh;border-radius:28px;background:#fffaf0f2;border:4px solid #c9963a;box-shadow:0 8px 0 #7a5420,0 12px 30px #0006;color:#3a2410;font-weight:900;font-size:clamp(20px,3.3vw,40px);line-height:1.45;text-align:center;word-break:keep-all}'+
'#jwStory .tx b{display:inline-block;margin:-5vh 0 .6vh;padding:.15em .8em;border-radius:999px;background:#5a8ae8;color:#fff;font-size:.72em;box-shadow:0 3px 0 #0004}'+
'#jwStory .tx.up{bottom:auto;top:8vh}#jwStory .tx.up b{margin:0 0 .6vh}#jwStory .tx.pop{animation:jwsPop .45s ease-out}@keyframes jwsPop{from{transform:translateX(-50%) translateY(18px);opacity:0}to{transform:translateX(-50%);opacity:1}}'+
'#jwStory .chp{position:absolute;left:50%;top:9vh;transform:translateX(-50%);padding:.25em 1.2em;border-radius:999px;background:#2f6e2fe6;color:#fff;font-weight:900;font-size:clamp(20px,3vw,38px);border:3px solid #fff;box-shadow:0 5px 0 #0005;animation:jwsChp 2.6s ease-out forwards;pointer-events:none;white-space:nowrap}'+
'@keyframes jwsChp{0%{opacity:0;transform:translateX(-50%) scale(.6)}15%{opacity:1;transform:translateX(-50%) scale(1.08)}25%{transform:translateX(-50%) scale(1)}80%{opacity:1}100%{opacity:0}}'+
'#jwStory button{position:absolute;border:0;cursor:pointer;font-family:inherit;font-weight:900;color:#3a2410;background:#fff3c4;border:3px solid #c9963a;box-shadow:0 5px 0 #7a5420;border-radius:22px}'+
'#jwStory button:active{transform:translateY(3px);box-shadow:0 2px 0 #7a5420}'+
'#jwStory .sk{top:2.5vh;right:2vw;font-size:clamp(16px,2.2vw,26px);padding:.35em 1em;background:#fffaf0dd}'+
'#jwStory .vo{top:2.5vh;left:2vw;font-size:clamp(18px,2.4vw,30px);padding:.25em .6em;background:#fffaf0dd}'+
'#jwStory .nx{right:1.5vw;bottom:calc(3.5vh + 10px);font-size:clamp(20px,2.6vw,34px);padding:.3em .7em;background:#ffd84a;z-index:2}'+
'#jwStory .pv{left:1.5vw;bottom:calc(3.5vh + 10px);font-size:clamp(20px,2.6vw,34px);padding:.3em .7em;z-index:2}'+
'#jwStory .nx.go{padding:.3em .6em;background:linear-gradient(#ffe46a,#ffb52a);animation:jwsGo .8s ease-in-out infinite alternate}@keyframes jwsGo{to{transform:scale(1.08)}}'+
'#jwStory .wd{position:absolute;inset:0;z-index:1;pointer-events:none}#jwStory .wd.ok .db{opacity:.35}'+
'#jwStory .wd .db{pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;width:clamp(104px,19vh,180px);height:clamp(84px,15vh,140px);font-size:clamp(20px,3.6vh,34px);line-height:1.05;background:#e9fbff;border-color:#3a9ac0;box-shadow:0 5px 0 #22607a;color:#123a50;margin:0;transition:opacity .25s}'+
'#jwStory .wd .db i{font-style:normal;font-size:1.5em}#jwStory .wd .db.hint{background:#ffe46a;border-color:#ef8a2a;animation:jwsHint .7s ease-in-out infinite alternate}@keyframes jwsHint{to{filter:brightness(1.08);box-shadow:0 5px 0 #22607a,0 0 0 12px #ffe46a88}}'+
'#jwStory .wd .Up{top:11vh;left:calc(50% - clamp(52px,9.5vh,90px))}#jwStory .wd .Down{top:53vh;left:calc(50% - clamp(52px,9.5vh,90px))}#jwStory .wd .Left{top:32vh;left:max(3vw,calc(50% - 46vh))}#jwStory .wd .Right{top:32vh;right:max(3vw,calc(50% - 46vh))}'+
'#jwStory .wd .lt{position:absolute;left:50%;top:39.5vh;width:clamp(90px,17vh,150px);transform:translate(-50%,-50%);transition:transform .55s ease-in,opacity .5s;filter:drop-shadow(0 6px 5px #0005)}#jwStory .wd .lt svg{display:block;width:100%;animation:jwsFl 1.4s ease-in-out infinite alternate}@keyframes jwsFl{from{transform:translateY(-6px) rotate(-4deg)}to{transform:translateY(6px) rotate(4deg)}}'+
'#jwStory .tx .en{display:block;font-size:1.35em;color:#1f6f9a}#jwStory .tx .ko{display:block;font-size:.8em;min-height:1.45em}'+
'#jwStory .dots{position:absolute;top:3.4vh;left:50%;transform:translateX(-50%);display:flex;gap:10px}'+
'#jwStory .dots i{width:14px;height:14px;border-radius:50%;background:#fff8;border:2px solid #7a5420}#jwStory .dots i.on{background:#ffd84a;transform:scale(1.25)}'+
'#jwKomi{position:fixed;left:1.5vw;bottom:2vh;width:clamp(90px,12vw,160px);z-index:2147483500;pointer-events:none;opacity:0}'+
'#jwKomi img{width:100%;display:block;filter:drop-shadow(0 6px 6px #0006)}'+
'#jwKomi b{position:absolute;left:70%;top:-8%;padding:.15em .6em;border-radius:16px;background:#fff;color:#7a3a0a;font:900 clamp(18px,2.4vw,30px) "Malgun Gothic",sans-serif;border:3px solid #ef8a2a;white-space:nowrap}'+
'#jwKomi.fly{animation:jwkFly 1.7s ease-in-out forwards}@keyframes jwkFly{0%{opacity:0;transform:translate(-70%,30%) rotate(8deg)}20%{opacity:1}45%{transform:translate(8%,-22%) rotate(-10deg)}75%{opacity:1;transform:translate(4%,-6%) rotate(3deg)}100%{opacity:0;transform:translate(-60%,-30%) rotate(-12deg)}}'+
'#jwKomi.eat{animation:jwkEat 1.6s ease-out forwards}#jwKomi.sad{animation:jwkSad 1.6s ease-out forwards}'+
'@keyframes jwkEat{0%{opacity:0;transform:translateY(60%)}15%{opacity:1;transform:translateY(-12%)}30%{transform:translateY(0)}45%{transform:translateY(-8%)}60%{transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(40%)}}'+
'@keyframes jwkSad{0%{opacity:0;transform:translateY(60%)}15%{opacity:1;transform:none}35%{transform:rotate(-8deg)}55%{transform:rotate(6deg)}70%{transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(40%)}}';
function addCss(){if(!D.getElementById('jwStoryCss')){var s=D.createElement('style');s.id='jwStoryCss';s.textContent=css;D.head.appendChild(s)}}
var vo=true;
function say(t,en){try{var ss=W.speechSynthesis;if(!ss||!vo)return;ss.cancel();var u=new SpeechSynthesisUtterance(t.replace(/…/g,', '));u.lang=en?'en-US':'ko-KR';u.rate=en?.85:.95;ss.speak(u)}catch(e){}}
function hush(){try{W.speechSynthesis&&W.speechSynthesis.cancel()}catch(e){}}

/* ── 그림책 재생 ── */
var root=null,P=null,ix=0,busy=false,curId='',queue=[];
function src(p){return BASE+'story/'+p.img+'.webp?v=3'}
function draw(){var p=P[ix];wdEnd();
  root.querySelectorAll('.pg').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  root.querySelectorAll('.dots i').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  var tx=root.querySelector('.tx');tx.innerHTML=(p.w?'<b style="background:'+(WC[p.w]||'#5a8ae8')+'">'+p.w+'</b><br>':'')+p.t;tx.classList.toggle('up',!!p.up);tx.classList.remove('pop');void tx.offsetWidth;tx.classList.add('pop');
  var old=root.querySelector('.chp');if(old)old.remove();if(p.ch){var c=D.createElement('div');c.className='chp';c.textContent=p.ch;root.appendChild(c)}
  root.querySelector('.pv').style.visibility=ix?'visible':'hidden';
  var last=ix===P.length-1,nx=root.querySelector('.nx');nx.textContent=last?(curId==='intro'?'출발! ▶':'계속 ▶'):'▶';nx.classList.toggle('go',last);nx.style.visibility='';
  if(p.g)return wind(p);
  say(p.t)}
/* ── 바람에게 길 알려 주기: 영어 방향 낱말을 듣고 화살표를 누름. 틀려도 편지가 돌아오고, 기다리면 힌트가 나옴 ── */
var DIR={Up:['⬆','위로',0,-1],Down:['⬇','아래로',0,1],Left:['⬅','왼쪽으로',-1,0],Right:['➡','오른쪽으로',1,0]},wd=null;
function ding(f){try{var A=W.AudioContext||W.webkitAudioContext;if(!A||!vo)return;var a=wd.ac=wd.ac||new A(),n=a.currentTime;f.forEach(function(h,i){var o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=h;g.gain.setValueAtTime(.12,n+i*.09);g.gain.exponentialRampToValueAtTime(.001,n+i*.09+.35);o.connect(g);g.connect(a.destination);o.start(n+i*.09);o.stop(n+i*.09+.4)})}catch(e){}}
function wdEnd(){if(!wd)return;wd.T.forEach(clearTimeout);if(wd.ac)try{wd.ac.close()}catch(e){}wd.el.remove();wd=null}
function wind(p){var g='';try{g=grade}catch(e){}
  var el=D.createElement('div'),L=Object.keys(DIR);for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}
  el.className='wd';el.innerHTML='<div class="lt"><svg viewBox="0 0 120 84"><rect x="4" y="4" width="112" height="76" rx="9" fill="#fff6dc" stroke="#8a5a2a" stroke-width="5"/><path d="M8 10L60 48L112 10" fill="none" stroke="#8a5a2a" stroke-width="5" stroke-linejoin="round"/><path d="M60 62C40 48 46 34 60 43C74 34 80 48 60 62Z" fill="#e8506a" stroke="#8a2a3a" stroke-width="3"/></svg></div>'+
    Object.keys(DIR).map(function(k){return '<button class="db '+k+'" data-d="'+k+'"><i>'+DIR[k][0]+'</i>'+k+'</button>'}).join('');
  root.appendChild(el);root.querySelector('.nx').style.visibility='hidden';
  wd={el:el,L:L,i:0,T:[],lock:false,baby:g==='유치원'};ask()}
function after(f,ms){wd.T.push(setTimeout(function(){if(wd)f()},ms))}
function ask(){var k=wd.L[wd.i],q=DIR[k],tx=root.querySelector('.tx');wd.T.forEach(clearTimeout);wd.T=[];wd.lock=false;wd.el.classList.remove('ok');
  wd.el.querySelectorAll('.db').forEach(function(b){b.classList.remove('hint')});
  var lt=wd.el.querySelector('.lt');lt.style.transition='none';lt.style.transform='';lt.style.opacity=1;void lt.offsetWidth;lt.style.transition='';
  tx.innerHTML='<span class="en">'+k+'!</span><span class="ko"></span>';say(k+'!',true);
  function ko(){var e=tx.querySelector('.ko');if(!e||e.textContent)return;e.textContent=q[1]+' 보내 주세요!';say(q[1]+' 보내 주세요!')}
  function hint(){ko();var b=wd.el.querySelector('.'+k);if(b)b.classList.add('hint')}
  wd.ko=ko;wd.hint=hint;after(ko,wd.baby?900:3000);after(hint,wd.baby?3200:6500)}
function press(d){if(!wd||wd.lock)return;var k=wd.L[wd.i],q=DIR[d],lt=wd.el.querySelector('.lt'),tx=root.querySelector('.tx');wd.lock=true;
  if(d===k){wd.T.forEach(clearTimeout);wd.T=[];wd.el.classList.add('ok');lt.style.transform='translate(calc(-50% + '+q[2]*75+'vw),calc(-50% + '+q[3]*75+'vh)) scale(.6)';lt.style.opacity=0;ding([660,880,1100]);
    tx.innerHTML='<span class="en">'+k+'! 슝~ 💌</span><span class="ko">'+q[1]+' 잘 날아갔어요!</span>';wd.i++;
    after(function(){if(wd.i<wd.L.length)ask();else{wdEnd();busy=false;go(1)}},1150)}
  else{lt.style.transform='translate(calc(-50% + '+q[2]*9+'vh),calc(-50% + '+q[3]*9+'vh)) rotate(20deg)';ding([440,392]);tx.querySelector('.ko').textContent=d+(d==='Up'||d==='Down'?'은 ':'는 ')+q[1]+' 가는 거예요. 편지가 돌아왔어요, 다시 해 봐요!';
    after(function(){lt.style.transform='';tx.querySelector('.ko').textContent='';wd.lock=false;wd.hint()},1500)}}
function go(d){if(busy)return;if(wd&&d>0)return;var n=ix+d;if(n<0)return;if(n>=P.length){close();return}ix=n;busy=true;setTimeout(function(){busy=false},350);draw()}
function close(){hush();wdEnd();var s=st();if(s&&curId){s.seen[curId]=1;save(s)}
  if(root){root.style.transition='opacity .5s';root.style.opacity='0';var r=root;root=null;setTimeout(function(){r.remove()},520)}
  curId='';if(queue.length)setTimeout(function(){show(queue.shift())},700)}
function show(id){if(!BOOKS[id])return;if(root){if(queue.indexOf(id)<0&&curId!==id)queue.push(id);return}
  addCss();P=BOOKS[id];curId=id;ix=0;
  root=D.createElement('div');root.id='jwStory';
  var imgs=[];P.forEach(function(p){if(imgs.indexOf(p.img)<0)imgs.push(p.img)});
  root.innerHTML=P.map(function(p){return '<div class="pg" style="background-image:url(\''+src(p)+'\')"></div>'}).join('')+
   '<div class="dots">'+P.map(function(){return '<i></i>'}).join('')+'</div><div class="tx"></div>'+
   '<button class="vo" aria-label="목소리">'+(vo?'🔊':'🔇')+'</button><button class="sk">건너뛰기 ⏭</button><button class="pv" aria-label="앞으로">◀</button><button class="nx" aria-label="다음">▶</button>';
  D.body.appendChild(root);
  root.addEventListener('click',function(e){var b=e.target.closest('button');e.stopPropagation();
    if(!b){go(1);return}
    if(b.dataset.d){press(b.dataset.d);return}
    if(b.classList.contains('nx'))go(1);else if(b.classList.contains('pv'))go(-1);else if(b.classList.contains('sk'))close();
    else if(b.classList.contains('vo')){vo=!vo;b.textContent=vo?'🔊':'🔇';if(vo){if(wd)say(wd.L[wd.i]+'!',true);else say(P[ix].t)}else hush()}});
  draw()}

/* ── 꼬미: 정답이면 냠, 틀리면 뿌… ── */
var kT=0;
function komi(ok,puff){addCss();var k=D.getElementById('jwKomi');if(!k){k=D.createElement('div');k.id='jwKomi';k.innerHTML='<img alt=""><b></b>';D.body.appendChild(k)}
  var fly=puff==='fly';k.querySelector('img').src=BASE+'story/'+(fly?'c3/k_fly':puff?'c2/k_puff':ok?'c1/k_eat':'c1/k_sad')+'.webp';k.querySelector('b').textContent=fly?'슝~!':puff?'퐁!':ok?'냠!':'뿌…';
  k.className='';void k.offsetWidth;k.className=fly?'fly':ok?'eat':'sad';clearTimeout(kT);kT=setTimeout(function(){k.className=''},1700)}

/* ── 1장 진행: 문제를 푼 직후에만 확인 ── */
/* 장마다: 지역 r에 들어서고(앞 장을 다 본 뒤) 시작. b=시작할 때 정답 수, rd/w=그 지역 보스 도전 표시와 그때 승리 수 */
var CH=[{p:'c1',r:0,b:'base',rd:'raid0',w:'winsAt'},{p:'c2',r:1,b:'base2',rd:'raid1',w:'winsAt1',need:'c1s5'},{p:'c3',r:2,b:'base3',rd:'raid2',w:'winsAt2',need:'c2s5'}];
var last=null;
function tick(){var k=pk();if(!k){last=null;return}
  var s=st();if(!s||!s.seen.intro)return;
  var g=growth(),b=battle();
  if(!last||last.k!==k){last={k:k,n:g.n,c:g.c};if(s.base==null){s.base=g.c;s.reg0=Number(b.region)||0;save(s)}return}
  if(g.n<=last.n){last.n=g.n;last.c=g.c;return}
  var ok=g.c>last.c;last.n=g.n;last.c=g.c;
  var raid=b.raid&&typeof b.raid==='object'?b.raid:null,wins=Number(b.wins)||0,region=Number(b.region)||0,want=[];
  var lu=Math.random();if(s.seen.c1s3)komi(ok,ok&&(s.seen.c3s3&&lu<.3?'fly':!!s.seen.c2s3&&lu<(s.seen.c3s3?.6:.4)));
  CH.forEach(function(h){
    if(h.need&&!s.seen[h.need])return;if(region<h.r)return;
    if(s[h.b]==null)s[h.b]=g.c-(ok?1:0);
    var n=g.c-s[h.b],P=h.p+'s';
    if(raid&&raid.region===h.r&&!s[h.rd]){s[h.rd]=1;s[h.w]=wins}
    var beat=s[h.rd]&&!raid&&wins>(s[h.w]||0);
    if(!s.seen[P+1])want.push(P+1);
    if(n>=5&&!s.seen[P+2])want.push(P+2);
    if(n>=10&&!s.seen[P+3])want.push(P+3);
    if((s[h.rd]||n>=30)&&!s.seen[P+4])want.push(P+4);
    if((beat||(region>h.r&&n>=40))&&s.seen[P+3]&&!s.seen[P+5]){if(!s.seen[P+4]&&want.indexOf(P+4)<0)want.push(P+4);want.push(P+5)}
  });
  save(s);
  if(want.length)setTimeout(function(){want.forEach(function(id){show(id)})},s.seen.c1s3?1700:1300)}
setInterval(function(){try{if(!root)tick()}catch(e){}},700);

/* ── 첫 그림책: 탐험가로 들어갈 때 ── */
function maybe(){if(root)return;var s=st();if(FORCE||(s&&!s.seen.intro))setTimeout(function(){show('intro')},600)}
W.JWStory={show:show,close:close,komi:komi,state:st,reset:function(){var k=pk();if(k)try{localStorage.removeItem('jw_story_v1_'+k);localStorage.removeItem('jw_story_intro_v1_'+k)}catch(e){}}};
W.JWStoryIntro={show:function(){show('intro')},close:close,reset:W.JWStory.reset};
var orig=W.enterExplorer;
if(typeof orig==='function'){W.enterExplorer=function(){var r=orig.apply(this,arguments);try{last=null;maybe()}catch(e){}return r};}
function boot(){try{if(player)maybe()}catch(e){}}
if(D.readyState==='complete')setTimeout(boot,1200);else W.addEventListener('load',function(){setTimeout(boot,1200)});
})();
