/* V236.62 진급 선물 상자 (독립 스크립트, 게임 규칙·보상은 건드리지 않음)
   선물(천상+메카닉) 조건: ① 게임 안 진급(학습 기록의 "🎓 진급하기") 한 번 이상 ② 푼 문제 10,000개 이상 ③ 정답률 70% 이상.
     그냥 "학년 변경"만 한 경우는 ①이 되지 않음(진급 기록 studyProgressV5.earned는 진급하기에서만 쌓임).
   홈 오른쪽 아래 🎁 버튼(푼 문제 2,000개부터 보임) → 조건과 진행 막대. 세 조건을 다 채운 날을 기록해 둠(시상식은 천상·메카닉을 넣을 때 연결).
   읽는 곳: little_lab_growth_v1_(earned·correctCount), little_lab_extra_v2_<탐험가>_<학년>.studyProgressV5.earned — 읽기만 함.
   저장: jw_promo_v1_<탐험가>_<학년>(학년 변경 때 따라가지 않으므로 탐험가 이름 기준 jw_promo_v1_<탐험가>도 같이 씀). 끄기: ?promo=0 */
(function(){'use strict';
if(window.JWPromo||/[?&]promo=0\b/.test(location.search))return;
var D=document,W=window,GOAL=10000,RATE=.7,SHOW=2000;
var BASE=(function(){var s=D.currentScript&&D.currentScript.src;return s?s.replace(/[^\/]*$/,''):'./'})();
function who(){var p='',g='';try{p=player;g=grade}catch(e){}return {p:p,g:g}}
function jget(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function num(v){v=Number(v);return isFinite(v)&&v>0?Math.floor(v):0}
function info(){var w=who();if(!w.p)return null;var e=encodeURIComponent,gr=jget('little_lab_growth_v1_'+e(w.p)+'_'+e(w.g))||{},x=jget('little_lab_extra_v2_'+w.p+'_'+w.g)||{},sp=x.studyProgressV5||{};
  var n=num(gr.earned),c=num(gr.correctCount),earned=Array.isArray(sp.earned)?sp.earned:[];
  return {n:n,c:c,rate:n?c/n:0,promoted:earned.length>0,title:earned.length?earned[earned.length-1].title:''}}
function skey(){var w=who();return w.p?'jw_promo_v1_'+encodeURIComponent(w.p):''}
function st(){var k=skey();if(!k)return null;return jget(k)||{}}
function save(s){var k=skey();if(k)try{localStorage.setItem(k,JSON.stringify(s))}catch(e){}}
function roots(){var r=[D];D.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)r.push(e.shadowRoot)});return r}
function vis(el){if(!el||!el.getClientRects().length)return false;var r=el.getBoundingClientRect();return r.width>4&&r.height>4}
function find(sel){var rs=roots();for(var i=0;i<rs.length;i++){var l=rs[i].querySelectorAll(sel);for(var j=0;j<l.length;j++)if(vis(l[j]))return l[j]}return null}
function fmt(n){return n.toLocaleString('ko-KR')}

var CSS='#jwpBtn{position:fixed;right:max(18px,2vw);bottom:64px;z-index:2147482000;border:3px solid #b07ad8;border-radius:20px;background:linear-gradient(#f3e4ff,#c79bf0);color:#3a1c58;box-shadow:0 5px 0 #6a3d92,0 8px 18px #0006;font:900 clamp(15px,1.7vw,20px) "Malgun Gothic","Apple SD Gothic Neo",sans-serif;padding:.35em .8em;cursor:pointer;display:none;text-align:left;line-height:1.2}'+
'#jwpBtn:active{transform:translateY(3px);box-shadow:0 2px 0 #6a3d92}#jwpBtn small{display:block;font-size:.72em;margin-top:3px}#jwpBtn .jp-m{display:block;height:7px;border-radius:9px;background:#fff8;margin-top:4px;overflow:hidden}#jwpBtn .jp-m b{display:block;height:100%;background:linear-gradient(90deg,#ffd84a,#ff9f2a)}'+
'#jwpBtn.jp-ready{background:linear-gradient(#fff6c8,#ffc94a);border-color:#c9963a;animation:jpGlow 1s ease-in-out infinite alternate}@keyframes jpGlow{to{box-shadow:0 5px 0 #7a5420,0 0 26px 6px #ffd84a}}'+
'#jwpPanel{position:fixed;inset:0;z-index:2147483200;background:#0a0614b8;display:flex;align-items:center;justify-content:center;font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif}'+
'#jwpPanel .jp-card{position:relative;width:min(720px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;background:#fdf7ff;border:5px solid #b07ad8;border-radius:28px;box-shadow:0 8px 0 #6a3d92,0 20px 50px #000a;padding:20px 26px;color:#3a1c58;text-align:center}'+
'#jwpPanel h2{color:#3a1c58;background:none;text-shadow:none;margin:0 0 6px;font-size:clamp(24px,3vw,34px)}#jwpPanel .jp-x{position:absolute;right:12px;top:10px;border:3px solid #b07ad8;background:#f3e4ff;border-radius:14px;font:900 22px sans-serif;width:44px;height:44px;cursor:pointer;color:#3a1c58}'+
'#jwpPanel .jp-box{font-size:clamp(70px,10vw,110px);line-height:1;margin:4px 0;filter:drop-shadow(0 0 18px #d8a8ff);animation:jpBob 2s ease-in-out infinite}@keyframes jpBob{50%{transform:translateY(-6px) rotate(-3deg)}}'+
'#jwpPanel .jp-hint{font-weight:900;font-size:clamp(15px,1.8vw,20px);color:#6a3d92;margin-bottom:10px}'+
'#jwpPanel .jp-c{display:flex;align-items:center;gap:12px;margin:8px 0;padding:10px 14px;border-radius:16px;background:#fff;border:2px solid #e4d2f4;font-weight:900;font-size:clamp(16px,1.9vw,21px);text-align:left}#jwpPanel .jp-c.jp-ok{background:#e9fbe3;border-color:#7ccf6a}'+
'#jwpPanel .jp-c .jp-i{font-size:1.4em;width:1.6em;text-align:center}#jwpPanel .jp-c .jp-l{flex:1}#jwpPanel .jp-c .jp-l small{display:block;font-size:.72em;color:#7a6a8a;margin-top:2px}#jwpPanel .jp-bar{width:30%;height:16px;border-radius:999px;background:#ece0f6;overflow:hidden}#jwpPanel .jp-bar b{display:block;height:100%;background:linear-gradient(90deg,#c79bf0,#8a4fd0)}#jwpPanel .jp-ok .jp-bar b{background:#5cc05c}'+
'#jwpPanel .jp-n{min-width:5.5em;text-align:right;font-size:.85em}#jwpPanel .jp-msg{margin:12px 0 10px;font-weight:900;font-size:clamp(16px,1.9vw,21px);color:#3a1c58}#jwpPanel .jp-bt{border:3px solid #b07ad8;background:linear-gradient(#f3e4ff,#d9b8f6);border-radius:18px;box-shadow:0 4px 0 #6a3d92;font:900 clamp(16px,1.9vw,22px) "Malgun Gothic",sans-serif;padding:.35em 1.3em;cursor:pointer;color:#3a1c58}';
function addCss(){if(!D.getElementById('jwpCss')){var s=D.createElement('style');s.id='jwpCss';s.textContent=CSS;D.head.appendChild(s)}}
function say(t){try{var ss=W.speechSynthesis;if(!ss)return;ss.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.98;ss.speak(u)}catch(e){}}
function close(){var p=D.getElementById('jwpPanel');if(p)p.remove();try{W.speechSynthesis&&W.speechSynthesis.cancel()}catch(e){}}
function state(i){var a=i.promoted,b=i.n>=GOAL,c=i.rate>=RATE;return {a:a,b:b,c:c,all:a&&b&&c}}
function show(){var i=info();if(!i)return;var q=state(i),s=st()||{};close();addCss();
  function row(ok,ic,label,sub,pct,nt){return '<div class="jp-c'+(ok?' jp-ok':'')+'"><span class="jp-i">'+(ok?'✅':ic)+'</span><span class="jp-l">'+label+(sub?'<small>'+sub+'</small>':'')+'</span>'+(pct!=null?'<span class="jp-bar"><b style="width:'+pct+'%"></b></span>':'')+'<span class="jp-n">'+nt+'</span></div>'}
  var msg,voice;
  if(q.all){msg='🎉 모든 조건을 채웠어요! 진급 시상식이 곧 열려요.';voice='모든 조건을 채웠어요! 진급 시상식이 곧 열려요.'}
  else if(q.a&&!q.b){msg='🎓 진급 축하해요! 문제를 '+fmt(GOAL-i.n)+'개 더 풀면 선물 상자가 열려요.';voice='진급 축하해요! 문제를 '+(GOAL-i.n)+'개 더 풀면 선물 상자가 열려요.'}
  else if(!q.b){msg='문제를 '+fmt(GOAL-i.n)+'개 더 풀고, 진급하면 열려요!';voice='문제를 '+(GOAL-i.n)+'개 더 풀고, 진급하면 열려요!'}
  else if(!q.c){msg='거의 다 왔어요! 정답률을 70%까지 올리면 열려요. 천천히 꼼꼼하게!';voice=msg}
  else {msg='거의 다 왔어요! 학습 기록에서 진급 조건을 채우고 진급하면 열려요.';voice=msg}
  var p=D.createElement('div');p.id='jwpPanel';
  p.innerHTML='<div class="jp-card"><button class="jp-x" aria-label="닫기">✕</button><h2>🎁 진급 선물 상자</h2><div class="jp-box">'+(q.all?'🎁':'🎁')+'</div>'+
   '<div class="jp-hint">✨ 하늘빛 날개 장비와 🤖 로봇 장비가 들어 있어요!<br>열심히 공부해서 진급한 탐험가만 열 수 있어요.</div>'+
   row(q.b,'📚','문제 10,000개 풀기','',Math.min(100,Math.round(i.n/GOAL*100)),fmt(Math.min(i.n,GOAL))+' / '+fmt(GOAL))+
   row(q.c,'⭐','정답률 70% 이상','찍지 않고 꼼꼼하게!',null,i.n?Math.round(i.rate*100)+'%':'-')+
   row(q.a,'🎓','게임 안에서 진급하기','학습 기록에서 진급 조건을 채우고 「진급하기」',null,q.a?(i.title||'진급 완료'):'아직')+
   '<div class="jp-msg">'+msg+'</div><button class="jp-bt" data-close>좋아!</button></div>';
  p.addEventListener('click',function(e){e.stopPropagation();if(e.target===p||e.target.closest('.jp-x')||e.target.closest('[data-close]'))close()});
  D.body.appendChild(p);say('진급 선물 상자. '+voice)}
function btn(){var b=D.getElementById('jwpBtn');if(!b){addCss();b=D.createElement('button');b.id='jwpBtn';b.addEventListener('click',function(e){e.stopPropagation();show()});D.body.appendChild(b)}return b}
function tick(){var b=btn(),i=info(),home=i&&find('[data-action=explore].explore');
  if(!i||!home){b.style.display='none';return}
  var q=state(i);if(q.all){var s=st()||{};if(!s.readyAt){s.readyAt=Date.now();s.at={n:i.n,c:i.c,title:i.title};save(s)}}
  var show=i.n>=SHOW||q.a;b.style.display=show?'block':'none';if(!show)return;
  var h=q.all?'🎁 진급 선물 준비 완료!<small>시상식이 곧 열려요</small>':'🎁 진급 선물<small>'+fmt(Math.min(i.n,GOAL))+' / '+fmt(GOAL)+'</small><span class="jp-m"><b style="width:'+Math.min(100,i.n/GOAL*100).toFixed(1)+'%"></b></span>';
  if(b.innerHTML!==h)b.innerHTML=h;b.classList.toggle('jp-ready',q.all);
  var d=D.getElementById('jwdBtn'),dr=d&&d.style.display!=='none'&&d.getBoundingClientRect();b.style.right=dr&&dr.width?(innerWidth-dr.left+10)+'px':'';b.style.bottom=dr&&dr.width?(innerHeight-dr.bottom)+'px':''}
setInterval(function(){try{tick()}catch(e){}},700);
W.JWPromo={show:show,info:info,state:st};
})();
