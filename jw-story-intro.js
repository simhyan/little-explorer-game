/* V236.58 이야기 《새벽별 등불과 여덟 번째 노래》 (독립 스크립트, 게임 규칙은 건드리지 않음)
   - 첫 시작 그림책 5장: 탐험가로 들어올 때 탐험가마다 한 번.
   - 2장 달빛 호수: 1장을 다 보고 달빛 호수(지역 1)에 들어서면 같은 방식(정답 5·10, 호수 보스). 2장 정답 10 뒤 꼬미가 가끔 "퐁!" 불꽃.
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
  {img:'c2/7',t:'다음 이야기는 바람의 협곡에서!'}]
};
var WC={'토리':'#5a8ae8','꼬미':'#ef8a2a','아기 용':'#ef8a2a','다온 할머니':'#c0567a','가시 늑대':'#4f9a4a','고목 수호자':'#8a6a3a','새싹들':'#6ab04a','호수 거북':'#2f9a8a','물방울 정령':'#3a8ad8','달빛 가오리':'#4a5ab8','달빛 해룡':'#6a6ad0'};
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
'#jwStory .dots{position:absolute;top:3.4vh;left:50%;transform:translateX(-50%);display:flex;gap:10px}'+
'#jwStory .dots i{width:14px;height:14px;border-radius:50%;background:#fff8;border:2px solid #7a5420}#jwStory .dots i.on{background:#ffd84a;transform:scale(1.25)}'+
'#jwKomi{position:fixed;left:1.5vw;bottom:2vh;width:clamp(90px,12vw,160px);z-index:2147483500;pointer-events:none;opacity:0}'+
'#jwKomi img{width:100%;display:block;filter:drop-shadow(0 6px 6px #0006)}'+
'#jwKomi b{position:absolute;left:70%;top:-8%;padding:.15em .6em;border-radius:16px;background:#fff;color:#7a3a0a;font:900 clamp(18px,2.4vw,30px) "Malgun Gothic",sans-serif;border:3px solid #ef8a2a;white-space:nowrap}'+
'#jwKomi.eat{animation:jwkEat 1.6s ease-out forwards}#jwKomi.sad{animation:jwkSad 1.6s ease-out forwards}'+
'@keyframes jwkEat{0%{opacity:0;transform:translateY(60%)}15%{opacity:1;transform:translateY(-12%)}30%{transform:translateY(0)}45%{transform:translateY(-8%)}60%{transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(40%)}}'+
'@keyframes jwkSad{0%{opacity:0;transform:translateY(60%)}15%{opacity:1;transform:none}35%{transform:rotate(-8deg)}55%{transform:rotate(6deg)}70%{transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(40%)}}';
function addCss(){if(!D.getElementById('jwStoryCss')){var s=D.createElement('style');s.id='jwStoryCss';s.textContent=css;D.head.appendChild(s)}}
var vo=true;
function say(t){try{var ss=W.speechSynthesis;if(!ss||!vo)return;ss.cancel();var u=new SpeechSynthesisUtterance(t.replace(/…/g,', '));u.lang='ko-KR';u.rate=.95;ss.speak(u)}catch(e){}}
function hush(){try{W.speechSynthesis&&W.speechSynthesis.cancel()}catch(e){}}

/* ── 그림책 재생 ── */
var root=null,P=null,ix=0,busy=false,curId='',queue=[];
function src(p){return BASE+'story/'+p.img+'.webp?v=3'}
function draw(){var p=P[ix];
  root.querySelectorAll('.pg').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  root.querySelectorAll('.dots i').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  var tx=root.querySelector('.tx');tx.innerHTML=(p.w?'<b style="background:'+(WC[p.w]||'#5a8ae8')+'">'+p.w+'</b><br>':'')+p.t;tx.classList.toggle('up',!!p.up);tx.classList.remove('pop');void tx.offsetWidth;tx.classList.add('pop');
  var old=root.querySelector('.chp');if(old)old.remove();if(p.ch){var c=D.createElement('div');c.className='chp';c.textContent=p.ch;root.appendChild(c)}
  root.querySelector('.pv').style.visibility=ix?'visible':'hidden';
  var last=ix===P.length-1,nx=root.querySelector('.nx');nx.textContent=last?(curId==='intro'?'출발! ▶':'계속 ▶'):'▶';nx.classList.toggle('go',last);
  say(p.t)}
function go(d){if(busy)return;var n=ix+d;if(n<0)return;if(n>=P.length){close();return}ix=n;busy=true;setTimeout(function(){busy=false},350);draw()}
function close(){hush();var s=st();if(s&&curId){s.seen[curId]=1;save(s)}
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
    if(b.classList.contains('nx'))go(1);else if(b.classList.contains('pv'))go(-1);else if(b.classList.contains('sk'))close();
    else if(b.classList.contains('vo')){vo=!vo;b.textContent=vo?'🔊':'🔇';if(vo)say(P[ix].t);else hush()}});
  draw()}

/* ── 꼬미: 정답이면 냠, 틀리면 뿌… ── */
var kT=0;
function komi(ok,puff){addCss();var k=D.getElementById('jwKomi');if(!k){k=D.createElement('div');k.id='jwKomi';k.innerHTML='<img alt=""><b></b>';D.body.appendChild(k)}
  k.querySelector('img').src=BASE+'story/'+(puff?'c2/k_puff':ok?'c1/k_eat':'c1/k_sad')+'.webp';k.querySelector('b').textContent=puff?'퐁!':ok?'냠!':'뿌…';
  k.className='';void k.offsetWidth;k.className=ok?'eat':'sad';clearTimeout(kT);kT=setTimeout(function(){k.className=''},1700)}

/* ── 1장 진행: 문제를 푼 직후에만 확인 ── */
/* 장마다: 지역 r에 들어서고(앞 장을 다 본 뒤) 시작. b=시작할 때 정답 수, rd/w=그 지역 보스 도전 표시와 그때 승리 수 */
var CH=[{p:'c1',r:0,b:'base',rd:'raid0',w:'winsAt'},{p:'c2',r:1,b:'base2',rd:'raid1',w:'winsAt1',need:'c1s5'}];
var last=null;
function tick(){var k=pk();if(!k){last=null;return}
  var s=st();if(!s||!s.seen.intro)return;
  var g=growth(),b=battle();
  if(!last||last.k!==k){last={k:k,n:g.n,c:g.c};if(s.base==null){s.base=g.c;s.reg0=Number(b.region)||0;save(s)}return}
  if(g.n<=last.n){last.n=g.n;last.c=g.c;return}
  var ok=g.c>last.c;last.n=g.n;last.c=g.c;
  var raid=b.raid&&typeof b.raid==='object'?b.raid:null,wins=Number(b.wins)||0,region=Number(b.region)||0,want=[];
  if(s.seen.c1s3)komi(ok,ok&&s.seen.c2s3&&Math.random()<.4);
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
