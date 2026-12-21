/* V236.58 이야기 《새벽별 등불과 여덟 번째 노래》 (독립 스크립트, 게임 규칙은 건드리지 않음)
   - 첫 시작 그림책 5장: 탐험가로 들어올 때 탐험가마다 한 번.
   - 2장 달빛 호수: 1장을 다 보고 달빛 호수(지역 1)에 들어서면 같은 방식(정답 5·10, 호수 보스). 2장 정답 10 뒤 꼬미가 가끔 "퐁!" 불꽃.
   - 3장 바람의 협곡: 2장을 다 보고 협곡(지역 2)에 들어서면 같은 방식. s5 앞쪽에 '바람에게 길 알려 주기' 놀이(Left·Up·Right·Down, 틀려도 벌 없음). 3장 정답 10 뒤 꼬미가 가끔 활공.
   - 4~10장(4 수정 동굴 · 5 별빛 설원 · 6 빛의 고성 · 7 태양의 고지 · 8 여덟 번째 노래=1부 끝 · 9 솜사탕 구름마을 · 10 거꾸로 빗방울섬=2부): 앞 장을 다 보고 그 지역에 들어서면 시작. 8장부터는 보스와 상관없이 정답 수로. 장마다 s5(8장은 s3)에 참여 놀이(GAMES).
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
/* 4~10장: 원고는 work/story/chapters.py */
var MORE2,MORE={
c4s1:[{"img":"c4/1","ch":"4장 · 수정 동굴","w":"토리","t":"쉿, 작은 목소리로 인사해 보자. 안녕…"},{"img":"c4/1","w":"메아리","t":"안녕… 안녕… 안녕…"},{"img":"c4/1","w":"꼬미","t":"뿌! …뿌뿌?"},{"img":"c4/1","w":"토리","t":"하하! 다른 아기 용이 아니야. 네 목소리가 벽에 부딪혀 돌아온 거야. 메아리란다!"},{"img":"c4/1","t":"정답을 맞히면 잠든 수정이 하나씩 다시 빛나요."}],
c4s2:[{"img":"c4/2","w":"자수정 골렘","t":"동그라미, 세모, 동그라미, 세모… 다음은 뭐였지?"},{"img":"c4/2","w":"토리","t":"내 지도에도 안 나와 있는데… 흠."},{"img":"c4/2","w":"수정 박쥐","t":"지도가 거꾸로잖아! 거꾸로 매달린 나는 잘 보이는데? 히히."},{"img":"c4/2","w":"토리","t":"우아, 너랑 나랑 짝꿍 하자!"}],
c4s3:[{"img":"c4/3","t":"꼬미가 숨을 크게 들이쉬고… 후우~ 따뜻한 빛숨결을 불었어요!"},{"img":"c4/3","w":"토리","t":"꼬미야, 네 덕분에 벽에 그림이 보여!"},{"img":"c4/3","t":"해님과 일곱 수호자가 노래하고 있었어요. 그 옆에서 별무늬 담요를 안은 작은 친구도 웃고 있었지요."},{"img":"c4/3","w":"토리","t":"어? 이 작은 친구만 이름이 없네. 누굴까?"},{"img":"c4/3","t":"그때 가방 속 하얀 깃털 편지가 살랑살랑 흔들렸어요."}],
c4s4:[{"img":"c4/4","w":"수정 거신","t":"둥… 동… 딩… 그다음 소리가… 생각이 안 나."},{"img":"c4/4","w":"수정 거신","t":"내 노래의 마지막 소리를 잊어버렸어. 앞부분만 자꾸 부르게 되는구나."},{"img":"c4/4","w":"토리","t":"그럼 우리가 같이 다음 소리를 찾아 줄게!"}],
c4s5:[{"img":"c4/4","w":"수정 거신","t":"내 노래를 잘 듣고 다음 소리를 찾아 줄래?"},{"img":"c4/4","g":"pick","k":"crystal"},{"img":"c4/5","w":"수정 거신","t":"둥, 동, 딩, 띵! 기억났다! 같이 부르니 훨씬 신나는구나!"},{"img":"c4/6","t":"새벽별 등불에 네 번째 수정빛이 켜졌어요!"},{"img":"c4/6","w":"수정 거신","t":"그런데 동굴 바닥 깊은 곳에서 가끔 똑딱똑딱 소리가 난단다. 참 이상하지?"},{"img":"c4/7","w":"꼬미","t":"뿌르르… 에취!"},{"img":"c4/7","w":"토리","t":"춥지? 내 꼬리 목도리를 감아 줄게. 저 밖은… 온통 눈이야!"}],
c5s1:[{"img":"c5/1","ch":"5장 · 별빛 설원","w":"토리","t":"우아, 온 세상이 하얀 이불이야! …으, 발 시려!"},{"img":"c5/1","w":"눈송이 정령","t":"어서 와! 여긴 눈이 멈추지 않아서 봄이 아직 쿨쿨 자고 있어."},{"img":"c5/1","t":"정답을 맞히면 눈 아래 꽃씨가 하나씩 꼼지락거려요."}],
c5s2:[{"img":"c5/2","w":"서리 여우","t":"준비~ 출발! 눈썰매 경주다!"},{"img":"c5/2","w":"꼬미","t":"뿌우우~!"},{"img":"c5/2","w":"토리","t":"꼬미야! 배를 썰매처럼 타고 왔어? 하하, 일등이다!"},{"img":"c5/2","w":"서리 여우","t":"하하! 그런데 눈 아래 꽃씨들은 오래오래 봄을 기다리고 있어."}],
c5s3:[{"img":"c5/3","t":"꼬미가 눈사람에게 뽀뽀하려다 따뜻한 숨을 후~ 불고 말았어요."},{"img":"c5/3","w":"토리","t":"앗! 눈사람이 모자만 남았어!"},{"img":"c5/3","w":"눈덩이 골렘","t":"괜찮아, 괜찮아! 눈은 또 뭉치면 돼. 하하하!"},{"img":"c5/4","w":"토리","t":"꼬미야, 그새 이렇게 컸어? 나를 태우고 큰 눈덩이도 굴리네!"},{"img":"c5/4","w":"꼬미","t":"뿌!"},{"img":"c5/4","t":"꼬미가 미안해서 눈을 듬뿍 모아 왔어요. 새 눈사람은 훨씬 더 컸답니다."}],
c5s4:[{"img":"c5/5","w":"빙결 예티","t":"봄이 오면 눈 친구들이 떠날 텐데… 너무너무 보고 싶을 거야."},{"img":"c5/5","w":"토리","t":"그래서 겨울을 꼭 붙잡고 있었구나…"},{"img":"c5/5","w":"눈송이 정령","t":"예티 아저씨, 우리는 꼭 다시 만나요!"}],
c5s5:[{"img":"c5/5","w":"눈송이 정령","t":"계절이 어떻게 돌아오는지 아저씨에게 보여 주세요!"},{"img":"c5/5","g":"pick","k":"season"},{"img":"c5/6","w":"눈송이 정령","t":"우린 물이 되고, 구름도 되어 여행해요. 겨울에는 또 눈이 내릴 거예요!"},{"img":"c5/6","w":"빙결 예티","t":"돌고 돌아서 다시 만나는 거구나. 그럼… 봄아, 어서 오렴!"},{"img":"c5/7","t":"눈 사이로 첫 꽃이 피고, 등불에 다섯 번째 별빛이 켜졌어요!"},{"img":"c5/7","w":"빙결 예티","t":"봄이 되면 소원나무 꽃잎이 바다 쪽으로 날아간단다. 어디로 가는 걸까?"},{"img":"c5/7","w":"토리","t":"앗, 눈부셔! 저 산 위의 성은 왜 저렇게 번쩍거리지?"}],
c6s1:[{"img":"c6/1","ch":"6장 · 빛의 고성","w":"황금 기사","t":"어서 오십시오! …어, 손님이 아니라 기둥이었군요."},{"img":"c6/1","w":"토리","t":"푸하하! 기사님들이 모두 선글라스를 썼어!"},{"img":"c6/1","w":"황금 기사","t":"등불이 천 개나 켜져 있어서 눈을 뜰 수가 없답니다."},{"img":"c6/1","t":"정답을 맞히면 너무 센 빛이 하나씩 부드러워져요."}],
c6s2:[{"img":"c6/2","w":"빛의 구체","t":"하아암… 밤이 없어서 한숨도 못 잤어."},{"img":"c6/2","w":"성벽 가고일","t":"나도… 하아암."},{"img":"c6/2","w":"토리","t":"하아암… 어? 하품이 옮았다!"},{"img":"c6/2","w":"꼬미","t":"뿌아아암~"}],
c6s3:[{"img":"c6/3","t":"꼬미가 힘차게 날아올라 높은 탑 꼭대기에서 무언가를 찾았어요!"},{"img":"c6/3","w":"꼬미","t":"뿌! 뿌!"},{"img":"c6/3","w":"옛 편지","t":"「밤을 덮어 주는 작은 친구, 모루야. 고마워. 덕분에 푹 잤어.」"},{"img":"c6/3","w":"토리","t":"편지에 별무늬 담요 그림이 있어! 동굴 벽에 있던 그 친구, 이름이 모루구나!"},{"img":"c6/3","w":"옛 편지","t":"「하늘 친구들에게도, 땅속 친구들에게도 포근한 밤이 오기를.」"}],
c6s4:[{"img":"c6/4","w":"태양 기사왕","t":"어둠만 없애면 모두 행복할 것이다. 등을 더 켜라!"},{"img":"c6/4","w":"토리","t":"임금님, 모두 졸려서 쓰러질 것 같아요!"},{"img":"c6/4","w":"태양 기사왕","t":"하지만… 어두우면 누군가 무서워하지 않겠느냐?"}],
c6s5:[{"img":"c6/4","w":"토리","t":"등을 조금만 줄이면 재미있는 걸 볼 수 있어요. 그림자놀이!"},{"img":"c6/4","g":"pick","k":"shadow"},{"img":"c6/5","w":"태양 기사왕","t":"허허! 그림자는 무서운 게 아니라 재미있는 친구였구나."},{"img":"c6/5","t":"빛이 부드러워지자 벽에 숨은 글이 보였어요. 「밤이 있어야 아침이 온다.」"},{"img":"c6/6","w":"황금 기사","t":"와아! 별이다! 선글라스를 벗으니 별이 보여!"},{"img":"c6/6","t":"새벽별 등불에 여섯 번째 금빛이 켜지고, 모두 오랜만에 푹 잤어요."},{"img":"c6/7","w":"토리","t":"좋은 아침! …어? 이상해. 해가 왜 저렇게 작지?"}],
c7s1:[{"img":"c7/1","ch":"7장 · 태양의 고지","w":"불꽃 정령","t":"조심조심! 이건 세상에 남은 마지막 해씨앗이야!"},{"img":"c7/1","w":"토리","t":"우아, 멀리 있어도 따뜻해! 손은 대지 말고 눈으로만 보자."},{"img":"c7/1","t":"정답을 맞히면 해씨앗이 조금씩 밝아져요."}],
c7s2:[{"img":"c7/2","w":"용암 골렘","t":"유리병 손잡이를 꼭 잡고, 천천히 옆으로! 하나, 둘…"},{"img":"c7/2","w":"꼬미","t":"뿌… 냠?"},{"img":"c7/2","w":"토리","t":"안 돼, 꼬미야! 그건 귤이 아니야! 뜨거우니까 먹으면 안 돼!"},{"img":"c7/2","w":"화염 와이번","t":"하하! 용왕님이 작아진 해를 안고 잠드셨어. 이 빛으로 깨워 드리자!"}],
c7s3:[{"img":"c7/3","t":"해씨앗이 깜빡깜빡 약해졌어요. 꼬미가 멀찍이 서서 숨을 모았어요."},{"img":"c7/3","t":"후우우~ 반짝이는 금빛 마법 숨결이 퍼졌어요!"},{"img":"c7/3","w":"화염 와이번","t":"그 금빛은… 용왕님 집안의 빛이야!"},{"img":"c7/3","w":"꼬미","t":"뿌?"},{"img":"c7/3","w":"토리","t":"꼬미야, 여기가 네 고향일지도 몰라!"}],
c7s4:[{"img":"c7/4","w":"태양 용왕","t":"쿠우… 해가 꺼지면 안 돼… 내가 꼭 지켜야지… 쿠우…"},{"img":"c7/4","w":"토리","t":"혼자서 해를 지키느라 너무 지치셨나 봐."},{"img":"c7/4","t":"지금까지 모은 노래를 들려 드리면 깨어나실 거예요!"}],
c7s5:[{"img":"c7/4","w":"토리","t":"다녀온 고장을 차례로 찾으면 그곳의 노래가 들릴 거야!"},{"img":"c7/4","g":"pick","k":"road"},{"img":"c7/5","w":"태양 용왕","t":"아, 따뜻한 노래로구나. …너는… 잃어버린 알에서 태어난 우리 아기구나!"},{"img":"c7/5","w":"꼬미","t":"뿌우~!"},{"img":"c7/5","w":"태양 용왕","t":"날개가 많이 컸구나. 다 크면 천천히 나는 법도 배워 보렴. 그게 제일 어렵단다."},{"img":"c7/6","t":"새벽별 등불에 일곱 번째 주홍빛이 켜졌어요! 일곱 빛이 모두 모였어요."},{"img":"c7/6","w":"태양 용왕","t":"하지만 아침의 노래에는 우리가 잊은 친구가 한 명 더 있단다."},{"img":"c7/7","t":"그때, 등불 뒤에서 작은 소리가 들렸어요. 훌쩍…"},{"img":"c7/7","w":"꼬미","t":"뿌…?"}],
c8s1:[{"img":"c8/1","ch":"8장 · 여덟 번째 노래","t":"일곱 수호자가 노래했지만, 해는 반쯤만 떠올랐어요."},{"img":"c8/1","w":"모루","t":"…안녕. 내 이름은 모루야."},{"img":"c8/1","w":"모루","t":"나는 밤마다 세상에 포근한 이불을 덮어 줬어."},{"img":"c8/1","w":"모루","t":"그런데 언제부턴가 아무도 내 이름을 안 불러서 안개 속에 숨었어. 미안해…"}],
c8s2:[{"img":"c8/2","w":"고목 수호자","t":"모루야, 우리가 미안하구나. 네가 잠재워 준 새싹들이 이렇게 자랐단다."},{"img":"c8/2","w":"달빛 해룡","t":"네가 밤을 덮어 주면 달빛이 더 잘 보였단다."},{"img":"c8/2","w":"토리","t":"자, 여기! 옛날 친구들이 너한테 쓴 편지야."},{"img":"c8/2","w":"모루","t":"「고마워, 모루야」… 정말 나한테 쓴 거야?"}],
c8s3:[{"img":"c8/3","w":"토리","t":"모루가 밤 이불을 덮어 주면 무엇이 반짝일까?"},{"img":"c8/3","g":"pick","k":"night"},{"img":"c8/4","t":"네가 알아낸 답만큼 별이 {n}개 피어났어요!"},{"img":"c8/4","w":"모루","t":"와아… 이렇게 예쁜 밤은 처음이야."}],
c8s4:[{"img":"c8/5","w":"토리","t":"모루야, 우리랑 같이 노래하자!"},{"img":"c8/5","w":"모루","t":"…나도 같이 해도 돼?"},{"img":"c8/5","w":"꼬미","t":"뿌뿌!"},{"img":"c8/6","t":"모루가 자장가를 부르자, 별빛 이불 너머로 커다란 해가 둥실 떠올랐어요."},{"img":"c8/6","t":"잊혔던 여덟 번째 노래는 바로 편안한 밤의 노래였답니다."}],
c8s5:[{"img":"c8/7","w":"다온 할머니","t":"네가 알아낸 답들이 이렇게 큰 지도가 되었구나. 정말 장하다!"},{"img":"c8/7","t":"아침별 마을 소원나무에도 꽃이 활짝 피었어요."},{"img":"c8/8","w":"토리","t":"꼬미야! 너 언제 이렇게 컸어?"},{"img":"c8/8","w":"꼬미","t":"뿌우우우~!"},{"img":"c8/8","t":"아침엔 해에게 인사하고, 잠들 땐 모루에게 고맙다고 말해요."},{"img":"c8/9","t":"그날 밤, 하얀 깃털 편지가 반짝이며 저절로 열렸어요."},{"img":"c8/9","w":"깃털 편지","t":"「너희 노래가 여기까지 들렸어요. 우리 하늘에도 놀러 오세요!」"},{"img":"c8/9","w":"토리","t":"내일은 하늘로 떠나자! …1부 끝!"}],
c9s1:[{"img":"c9/1","ch":"2부 · 9장 · 솜사탕 구름마을","w":"토리","t":"우아! 구름 위에 마을이 있어! 냄새도 달콤해!"},{"img":"c9/1","t":"꼬미가 신나게 날개를 펄럭이자… 휘이잉! 양들이 데굴데굴 굴러갔어요."},{"img":"c9/1","w":"구름 양","t":"메에에~! 내 집이 날아간다!"},{"img":"c9/1","w":"토리","t":"미안해요! 꼬미가 아직 자기가 큰 줄 몰라요!"},{"img":"c9/1","t":"정답을 맞히면 흩어진 구름이 하나씩 제자리로 돌아와요."}],
c9s2:[{"img":"c9/2","w":"삐유","t":"안녕! 나는 하늘 우체부 삐유… 에… 에… 에취!"},{"img":"c9/2","t":"펑! 가방 속 편지가 몽땅 날아올랐어요."},{"img":"c9/2","w":"토리","t":"내 꼬리에 편지가 열 통이나 붙었어!"},{"img":"c9/2","w":"삐유","t":"그런데 이 편지들, 누구한테 가야 하는지 이름이 하나도 없어."}],
c9s3:[{"img":"c9/3","t":"꼬미가 용왕님의 말씀을 떠올렸어요. 천천히, 아주 천천히…"},{"img":"c9/3","w":"꼬미","t":"뿌우… 살금."},{"img":"c9/3","w":"구름 양","t":"음냐… 흔들흔들 아기 침대 같아. 쿨…"},{"img":"c9/3","w":"토리","t":"꼬미야, 이제 진짜 멋진 큰 용이야!"}],
c9s4:[{"img":"c9/4","w":"뭉게 할머니","t":"이름을 불러 주면 글자가 나타나는 마법 편지란다. 그런데 아무도 이름을 몰라."},{"img":"c9/4","w":"구름 양","t":"우린 부끄러워서 털 속에 쏙 숨거든. 그래서 인사를 못 했어."},{"img":"c9/4","w":"토리","t":"그럼 누가 먼저 인사하면 되겠네! 우리가 해 볼까?"}],
c9s5:[{"img":"c9/4","w":"삐유","t":"이럴 땐 어떤 말을 하면 좋을까?"},{"img":"c9/4","g":"pick","k":"hello"},{"img":"c9/5","w":"구름 양","t":"안녕! 나는 솜이야! 네 이름은 뭐야?"},{"img":"c9/5","w":"뭉게 할머니","t":"옳지! 이름을 부르니 편지가 주인을 찾아가는구나."},{"img":"c9/6","w":"삐유","t":"이건 너한테 온 편지야! 보낸 사람은… 모루!"},{"img":"c9/6","w":"모루의 편지","t":"「안녕, 나 모루야. 내 이름을 처음 써 봤어. 어때? 멋지지?」"},{"img":"c9/6","t":"첫 번째 하늘 우표를 받았어요!"},{"img":"c9/7","w":"토리","t":"어? 저기 좀 봐! 비가… 하늘로 올라가고 있어!"}],
c10s1:[{"img":"c10/1","ch":"10장 · 거꾸로 빗방울섬","w":"토리","t":"비가 거꾸로 온다! 그럼 내 지도는… 어? 딱 맞잖아!"},{"img":"c10/1","t":"거꾸로 섬에서는 토리의 거꾸로 지도가 처음으로 맞았답니다."},{"img":"c10/1","w":"토리","t":"에헴! 다들 나만 따라와!"},{"img":"c10/1","t":"정답을 맞히면 빗방울이 하나씩 길을 찾아요."}],
c10s2:[{"img":"c10/2","w":"빗방울 아이","t":"우리 마법 우산은 거꾸로 펴야 둥둥 떠다녀!"},{"img":"c10/2","w":"삐유","t":"재미있겠… 에… 에취!"},{"img":"c10/2","t":"휘잉~ 모두 폭신한 구름에 폭! 안겨서 웃음이 터졌어요."},{"img":"c10/2","w":"빗방울 아이","t":"그런데 우리… 땅으로 가는 길을 잊어버렸어."}],
c10s3:[{"img":"c10/3","t":"위로 올라간 빗방울들이 추워서 오들오들 떨고 있었어요."},{"img":"c10/3","w":"꼬미","t":"뿌!"},{"img":"c10/3","w":"토리","t":"꼬미 날개가 커다란 지붕이 됐어!"},{"img":"c10/3","w":"빗방울 아이","t":"따뜻해… 고마워. 그런데 구름 고래님이 요즘 자꾸 한숨을 쉬셔. 왜 그러실까?"}],
c10s4:[{"img":"c10/4","w":"구름 고래 푸르","t":"땅 친구들이 그랬어. 「비 오는 날은 싫어!」"},{"img":"c10/4","w":"구름 고래 푸르","t":"다들 비를 안 좋아하는 줄 알고, 하늘로 모두 데려왔단다."},{"img":"c10/4","w":"토리","t":"아니에요! 비를 기다리는 친구들도 정말 많아요!"}],
c10s5:[{"img":"c10/4","w":"토리","t":"빗방울이 어디서 와서 어디로 가는지 고래님과 함께 찾아보자!"},{"img":"c10/4","g":"pick","k":"water"},{"img":"c10/5","w":"삐유","t":"땅에서 온 편지예요! 「비야, 보고 싶어. 빨리 와!」"},{"img":"c10/5","w":"구름 고래 푸르","t":"내 비를… 기다리고 있었다고? 그럼 얼른 보내 줘야지!"},{"img":"c10/6","t":"쏴아아~ 비가 땅으로 내려가고, 커다란 무지개가 떴어요!"},{"img":"c10/6","t":"두 번째 하늘 우표를 받았어요!"},{"img":"c10/7","w":"토리","t":"무지개 끝에… 줄무늬 양말이 백 켤레나 걸려 있어!"},{"img":"c10/7","t":"다음 이야기는 무지개 빨래터에서!"}]};
/* 11~14장(2부 끝): 원고는 work/story/chapters2.py */
MORE2={
c11s1:[{"img":"c11/1","ch":"11장 · 무지개 빨래터","w":"토리","t":"양말이 백 짝이나! 그런데… 어? 짝꿍이 하나도 없어!"},{"img":"c11/1","t":"바람이 불 때마다 짝 잃은 양말들이 훌쩍훌쩍 울었어요."},{"img":"c11/1","w":"양말 친구","t":"내 짝꿍 어디 갔어? 줄무늬가 나랑 똑같은 애야!"},{"img":"c11/1","t":"정답을 맞히면 양말이 하나씩 짝꿍을 찾아요."}],
c11s2:[{"img":"c11/2","w":"삐유","t":"킁킁… 양말 냄새가… 에… 에… 에취!"},{"img":"c11/2","t":"펑! 양말들이 날아올라 토리 머리 위에 탑처럼 쌓였어요."},{"img":"c11/2","w":"토리","t":"에헴! 어때? 양말 왕관이야!"},{"img":"c11/2","w":"양말 친구","t":"우리 좀 내려 줘~ 어지러워~"}],
c11s3:[{"img":"c11/3","t":"빨래가 축축해서 양말들이 오들오들 떨고 있었어요."},{"img":"c11/3","w":"꼬미","t":"후우… 살살."},{"img":"c11/3","t":"꼬미가 아주 살살 따뜻한 숨을 불자, 양말들이 보송보송해졌어요."},{"img":"c11/3","w":"토리","t":"어? 빨랫줄 끝에 하얀 깃털이 걸려 있어. 우리 편지 깃털이랑 똑같이 생겼네?"}],
c11s4:[{"img":"c11/4","w":"무지개 문어 오로","t":"무지개를 빨다가… 일곱 색깔 순서를 몽땅 잊어버렸어."},{"img":"c11/4","w":"무지개 문어 오로","t":"나는 다리가 여덟 개나 있으니까 혼자서도 할 수 있어. 할 수… 있는데…"},{"img":"c11/4","w":"토리","t":"오로 아주머니, 힘들 땐 「도와줘!」 하고 말해도 돼요!"},{"img":"c11/4","w":"무지개 문어 오로","t":"…그럼, 도와줄래?"}],
c11s5:[{"img":"c11/4","w":"토리","t":"무지개 색깔 순서를 같이 찾아보자!"},{"img":"c11/4","g":"pick","k":"rainbow"},{"img":"c11/5","w":"무지개 문어 오로","t":"빨, 주, 노, 초, 파, 남, 보! 이제 기억났다!"},{"img":"c11/5","t":"무지개가 다시 일곱 빛깔로 하늘에 걸렸어요."},{"img":"c11/6","t":"양말들도 모두 짝꿍을 찾아 손을 잡고 춤췄어요."},{"img":"c11/6","w":"무지개 문어 오로","t":"「도와줘」 한마디가 이렇게 따뜻한 말이었구나. 고마워!"},{"img":"c11/6","t":"세 번째 하늘 우표를 받았어요!"},{"img":"c11/6","t":"그런데 삐유가 하얀 깃털을 보더니, 왠지 얼굴이 빨개졌어요."},{"img":"c11/7","w":"토리","t":"하아아암… 어디서 커다란 하품 소리가 들려."},{"img":"c11/7","t":"다음 이야기는 하품 바람골에서!"}],
c12s1:[{"img":"c12/1","ch":"12장 · 하품 바람골","w":"토리","t":"하아아암~ 여기 오니까 자꾸 하품이 나와."},{"img":"c12/1","w":"꼬미","t":"뿌아아아암~"},{"img":"c12/1","t":"하품 바람이 불 때마다 모두 따라서 하품을 했어요. 풍차들도 꾸벅꾸벅 멈춰 있었지요."},{"img":"c12/1","t":"정답을 맞히면 졸린 풍차가 하나씩 다시 돌아요."}],
c12s2:[{"img":"c12/2","w":"솔솔이","t":"안녕! 우리는 바람 아이 솔솔이들이야. 같이 놀자!"},{"img":"c12/2","w":"삐유","t":"반가워… 하아아… 에취!"},{"img":"c12/2","t":"하품이랑 재채기가 한꺼번에 나와서 「하에취!」 하는 이상한 소리가 났어요."},{"img":"c12/2","w":"토리","t":"하에취래! 하하하!"},{"img":"c12/2","w":"솔솔이","t":"그런데 후후 형이 며칠째 잠을 한 번도 못 잤대."}],
c12s3:[{"img":"c12/3","t":"작은 솔솔이들이 꼬미를 따라오다가 자꾸 뒤로 멀어졌어요."},{"img":"c12/3","t":"꼬미는 날개를 살짝 접고, 솔솔이들 빠르기에 맞춰 천천히 날았어요."},{"img":"c12/3","w":"솔솔이","t":"꼬미 형이 우리랑 나란히 날아 줘! 신난다!"},{"img":"c12/3","w":"토리","t":"꼬미야, 친구 옆에서 천천히 나는 게 진짜 멋진 거야!"}],
c12s4:[{"img":"c12/4","w":"바람 거인 후후","t":"하아아암… 내가 잠들면 풍차가 멈추잖아. 다들 속상해할 거야."},{"img":"c12/4","w":"바람 거인 후후","t":"그래서 꾹 참고 안 잤어. 그랬더니 하품이 자꾸 바람이 돼."},{"img":"c12/4","w":"토리","t":"후후야, 쉬어도 괜찮아. 푹 자야 내일 또 힘이 나는걸!"}],
c12s5:[{"img":"c12/4","w":"삐유","t":"마침 모루한테서 편지가 왔어! 자장가가 들어 있대."},{"img":"c12/4","w":"토리","t":"자장가를 듣기 전에, 잠잘 준비부터 도와주자!"},{"img":"c12/4","g":"pick","k":"bedtime"},{"img":"c12/5","t":"후후가 이를 닦고 잠옷을 입었어요. 토리는 그림책을 읽어 주었지요."},{"img":"c12/5","w":"모루의 편지","t":"「잘 자, 후후. 밤은 내가 포근하게 덮어 줄게.」"},{"img":"c12/6","w":"바람 거인 후후","t":"쿠우울… 쿠우울…"},{"img":"c12/6","w":"솔솔이","t":"와! 후후 형이 코 고는 숨이 산들바람이 돼서 풍차를 돌려!"},{"img":"c12/6","t":"네 번째 하늘 우표를 받았어요!"},{"img":"c12/7","w":"토리","t":"킁킁… 어디서 달콤한 냄새가 나. 우리 깃털 편지 냄새랑 똑같아!"},{"img":"c12/7","t":"다음 이야기는 별사탕 온실에서!"}],
c13s1:[{"img":"c13/1","ch":"13장 · 별사탕 온실","w":"토리","t":"달콤한 냄새! 깃털 편지 냄새가 바로 여기서 났어!"},{"img":"c13/1","t":"그런데 유리 온실 안 별사탕 꽃봉오리들이 모두 고개를 푹 숙이고 있었어요."},{"img":"c13/1","t":"정답을 맞히면 꽃봉오리가 하나씩 고개를 들어요."}],
c13s2:[{"img":"c13/2","t":"별사탕 나무가 「하나 먹어 봐!」 하고 토리 손에 별사탕을 톡 떨어뜨려 주었어요."},{"img":"c13/2","w":"토리","t":"고마워! 냠!"},{"img":"c13/2","t":"그러자 토리 꼬리가 밤하늘처럼 반짝반짝 빛나기 시작했어요."},{"img":"c13/2","w":"토리","t":"우아! 내 꼬리에 별이 떴어!"},{"img":"c13/2","w":"삐유","t":"반짝이 가루가… 에… 에취!"},{"img":"c13/2","t":"펑! 별사탕 꽃가루가 폭죽처럼 터져서, 모두 반짝이 가루를 뒤집어썼어요. 삐유 부리 끝도 반짝반짝!"}],
c13s3:[{"img":"c13/3","t":"유리창이 하얗게 얼어붙어서 햇빛이 못 들어왔어요."},{"img":"c13/3","w":"꼬미","t":"후우… 살살."},{"img":"c13/3","t":"꼬미가 아주 살살 따뜻한 숨을 불자 서리가 스르르 녹고 햇살이 들어왔어요."},{"img":"c13/3","w":"토리","t":"우리 꼬미, 이제 따뜻한 숨 조절 박사네!"}],
c13s4:[{"img":"c13/4","w":"정원사 거북 느릿","t":"작은 새싹들이 추울까 봐, 담요로 꼭꼭 덮어 줬단다."},{"img":"c13/4","w":"정원사 거북 느릿","t":"그런데 덮어 줄수록 자꾸 시들어. 왜 그럴까…"},{"img":"c13/4","w":"토리","t":"할아버지, 새싹들도 해님이랑 인사해야 해요!"}],
c13s5:[{"img":"c13/4","w":"토리","t":"새싹이 쑥쑥 자라려면 무엇이 필요할까?"},{"img":"c13/4","g":"pick","k":"plant"},{"img":"c13/5","t":"담요를 걷고 햇빛과 물을 주자, 별사탕 꽃이 팡팡 피어났어요!"},{"img":"c13/5","w":"정원사 거북 느릿","t":"꼭꼭 숨겨 주는 것보다, 햇빛 보며 크도록 기다려 주는 게 진짜 사랑이구나."},{"img":"c13/6","t":"다섯 번째 하늘 우표를 받았어요!"},{"img":"c13/6","w":"정원사 거북 느릿","t":"참, 이 별사탕은 하늘 우체국 우체부가 늘 사 가는 거란다."},{"img":"c13/6","w":"토리","t":"하늘 우체국 우체부라면… 삐유?!"},{"img":"c13/6","w":"삐유","t":"에… 에… 에취! 나, 나 먼저 가 있을게!"},{"img":"c13/7","w":"토리","t":"지도를 보니 우체국은 땅 밑에… 어? 지도가 거꾸로네! 바로 저기, 코앞이잖아!"},{"img":"c13/7","t":"다음 이야기는 하늘 우체국에서!"}],
c14s1:[{"img":"c14/1","ch":"14장 · 하늘 우체국 (2부 끝)","w":"토리","t":"삐유! 어디 있어? 왜 숨었어?"},{"img":"c14/1","t":"하늘 우체국에는 편지가 산더미처럼 쌓여 있었어요. 커다란 우체통 뒤로 삐유의 꼬리만 쏙 보였지요."},{"img":"c14/1","t":"정답을 맞히면 편지가 하나씩 주인에게 날아가요."}],
c14s2:[{"img":"c14/2","t":"편지를 나누는 기계 척척이가 신이 나서 편지를 마구마구 던졌어요."},{"img":"c14/2","t":"쾅! 커다란 우표가 토리 이마에 딱 붙었어요."},{"img":"c14/2","w":"토리","t":"어? 나도 어디로 배달되는 거야?!"},{"img":"c14/2","t":"척척이가 토리를 배달 바구니에 쏙 담으려 하자, 꼬미가 토리 꼬리를 꼭 붙잡았어요."},{"img":"c14/2","t":"모두 배를 잡고 깔깔 웃었어요. 우체통 뒤의 삐유도 쿡쿡 웃었지요."}],
c14s3:[{"img":"c14/3","t":"꼬미가 편지 가방을 메고 아기 새들과 함께 배달을 나갔어요."},{"img":"c14/3","t":"작은 아기 새들 빠르기에 맞춰, 천천히 아주 천천히."},{"img":"c14/3","w":"토리","t":"처음엔 구름 양들을 굴려 버렸는데… 꼬미야, 너 정말 다정한 용이 됐구나!"},{"img":"c14/3","w":"꼬미","t":"뿌우~!"}],
c14s4:[{"img":"c14/4","w":"삐유","t":"저기… 하얀 깃털 편지 말이야. 사실 내가 보냈어."},{"img":"c14/4","w":"삐유","t":"너희 노래가 하늘까지 들려서 정말 만나고 싶었어. 그런데 내 이름을 쓰려니까 부끄러워서…"},{"img":"c14/4","w":"삐유","t":"우체부는 늘 남의 편지만 날라. 나한테 온 편지는 한 번도 없었거든."},{"img":"c14/4","w":"토리","t":"그럼 우리가 삐유한테 편지를 쓰자! 지금 당장!"}],
c14s5:[{"img":"c14/4","w":"삐유","t":"먼저 밀린 편지들을 배달해 줄래? 받는 친구가 사는 곳을 찾아 줘!"},{"img":"c14/4","g":"pick","k":"post"},{"img":"c14/5","t":"배달을 하면서, 우리도 삐유에게 몰래 편지를 써서 하늘로 띄웠어요."},{"img":"c14/5","t":"그때 하늘 가득 알록달록한 편지가 날아왔어요. 모두 삐유에게 온 편지였지요!"},{"img":"c14/5","t":"모루, 구름 양, 구름 고래, 오로 아주머니, 후후, 느릿 할아버지… 그리고 네가 쓴 편지까지!"},{"img":"c14/5","w":"삐유","t":"이거… 전부 나한테 온 거야? 에… 에… 이번엔 기뻐서 나오는 에취야!"},{"img":"c14/6","t":"여섯 번째 하늘 우표를 받았어요! 우표 여섯 장이 빛나며 무지개 다리가 되었어요."},{"img":"c14/6","w":"삐유의 편지","t":"「고마워, 나의 첫 친구들. 이제는 편지에 내 이름도 꼭 적을게. 나는 삐유야!」"},{"img":"c14/7","t":"그날 밤, 구름 아래 아주 깊은 땅속에서 소리가 들렸어요. 똑딱… 똑딱…"},{"img":"c14/7","w":"토리","t":"수정 거신님이 말한 그 소리야! 다음엔 땅속으로 가 보자!"},{"img":"c14/7","t":"…2부 끝! 다음 이야기를 기다려 줘요."}]};
for(var mk in MORE2)MORE[mk]=MORE2[mk];
for(var mk in MORE)BOOKS[mk]=MORE[mk];
var GAMES={
rainbow:{"o":[["<b style=\"color:#e0403a\">●</b>","빨강","#e0403a"],["<b style=\"color:#f08a2a\">●</b>","주황","#f08a2a"],["<b style=\"color:#e8c020\">●</b>","노랑","#e8c020"],["<b style=\"color:#3aa04a\">●</b>","초록","#3aa04a"],["<b style=\"color:#3a7ae0\">●</b>","파랑","#3a7ae0"],["<b style=\"color:#2a3a90\">●</b>","남색","#2a3a90"],["<b style=\"color:#8a4ac0\">●</b>","보라","#8a4ac0"]],"r":[{"q":"빨강, 주황… 다음은 무슨 색일까요?","s":[0,1],"p":[2,4,6],"a":2,"no":"해바라기 꽃잎 같은 색이에요!"},{"q":"노랑, 초록… 다음은 무슨 색일까요?","s":[2,3],"p":[0,4,5],"a":4,"no":"맑은 하늘 같은 색이에요!"},{"q":"파랑, 남색… 무지개 마지막 색은?","s":[4,5],"p":[1,6,3],"a":6,"no":"포도 같은 색이에요!"}]},
bedtime:{"o":[["🪥","양치","#3a9ac0"],["👕","잠옷","#9a6ad0"],["📖","그림책","#5a8a4a"],["🍭","사탕","#e0669a"],["🥁","북 치기","#c0702a"]],"r":[{"q":"자기 전에 이를 깨끗하게 하려면 무엇을 할까요?","p":[3,0,4],"a":0,"no":"칫솔로 치카치카 해요!"},{"q":"잘 때 입는 포근한 옷은 무엇일까요?","p":[4,3,1],"a":1,"no":"잠잘 때 입는 옷이에요!"},{"q":"자기 전에 읽으면 마음이 포근해지는 것은 무엇일까요?","p":[4,2,3],"a":2,"no":"조용히 이야기를 들려주는 거예요!"}]},
plant:{"o":[["☀️","햇빛","#e8a020"],["💧","물","#3a8ad8"],["🪨","돌멩이","#8a8a8a"],["🧸","인형","#b07a4a"],["🌰","씨앗","#8a5a2a"],["🌱","새싹","#4a9a3a"],["🌷","꽃","#e05a8a"]],"r":[{"q":"담요 속 어두운 새싹에게 꼭 필요한 것은 무엇일까요?","p":[2,0,3],"a":0,"no":"해님이 보내 주는 거예요!"},{"q":"목마른 새싹에게 무엇을 줄까요?","p":[3,2,1],"a":1,"no":"물뿌리개에 담긴 거예요!"},{"q":"씨앗, 새싹… 그다음은 무엇이 될까요?","s":[4,5],"p":[6,2,4],"a":6,"no":"알록달록 예쁘게 피어나는 거예요!"}]},
post:{"o":[["🌊","바다","#2a7ad0"],["🌳","숲","#3a9a4a"],["☁️","하늘 구름","#7a9ab8"],["❄️","눈 나라","#4a9ad8"]],"r":[{"q":"물고기에게 가는 편지는 어디로 보낼까요?","p":[1,0,3],"a":0,"no":"물고기는 물속에 살아요!"},{"q":"다람쥐에게 가는 편지는 어디로 보낼까요?","p":[0,3,1],"a":1,"no":"도토리 나무가 많은 곳이에요!"},{"q":"펭귄에게 가는 편지는 어디로 보낼까요?","p":[1,3,2],"a":3,"no":"하얗고 추운 곳이에요!"}]},
crystal:{"say":"다음 소리는?","o":[["●","둥","#e0566a",262,1],["▲","동","#e8a52a",330,0.82],["■","딩","#3a8ad8",392,0.64],["★","띵","#9a5ae0",523,0.46]],"r":[{"q":"다음 소리는 무엇일까요?","s":[0,1,0,1],"a":0,"no":"둘이 번갈아 나와요. 다시 들어 봐요!"},{"q":"이번에는 다음 소리가 뭘까요?","s":[2,2,3,2,2],"a":3,"no":"딩, 딩, 띵! 세 개씩 묶어서 들어 봐요!"},{"q":"둥, 동, 딩, 띵! 다시 둥, 동, 딩… 다음은?","s":[0,1,2,3,0,1,2],"a":3,"no":"낮은 소리부터 한 칸씩 올라가요!"}]},
season:{"o":[["🌸","봄","#f08ab0"],["🌻","여름","#f0b02a"],["🍁","가을","#d8702a"],["⛄","겨울","#4a9ad8"]],"r":[{"q":"겨울 다음에는 무엇이 올까요?","s":[3],"a":0,"no":"눈이 녹으면 꽃이 피어요!"},{"q":"봄, 여름… 그다음은?","s":[0,1],"a":2,"no":"나뭇잎이 빨갛게 물드는 때예요!"},{"q":"가을이 지나면 눈 친구들을 만나는 계절은?","s":[2],"a":3,"no":"하얀 눈이 내리는 때예요!"}]},
shadow:{"o":[["@c1/k_eat","꼬미","#ef8a2a"],["@../guide/tori_yay","토리","#5a8ae8"],["@c6/lamp","등불","#c9963a"]],"r":[{"q":"이 그림자는 누구일까요?","sh":0,"n":3,"a":0,"no":"작은 날개와 뾰족한 꼬리를 잘 봐요!"},{"q":"이번 그림자는 누구일까요?","sh":1,"n":3,"a":1,"no":"꼬리가 구름처럼 커다래요!"},{"q":"이건 무엇의 그림자일까요?","sh":2,"n":3,"a":2,"no":"위에 손잡이가 달려 있어요!"}]},
road:{"o":[["🌳","초록빛 숲","#4f9a4a"],["🌙","달빛 호수","#6a6ad0"],["🍃","바람의 협곡","#2f9a8a"],["💎","수정 동굴","#9a5ae0"],["❄️","별빛 설원","#4a9ad8"],["🏰","빛의 고성","#c9963a"]],"r":[{"q":"초록빛 숲 다음에는 어디로 갔을까요?","s":[0],"p":[1,3,5],"a":1,"no":"거북들이 물속의 달을 건지던 곳이에요!"},{"q":"바람의 협곡 다음에는 어디였을까요?","s":[2],"p":[4,3,0],"a":3,"no":"메아리가 안녕, 안녕 하던 곳이에요!"},{"q":"별빛 설원 다음에는 어디였을까요?","s":[4],"p":[2,1,5],"a":5,"no":"기사님들이 선글라스를 쓴 곳이에요!"}]},
night:{"stars":1,"o":[["☀️","해","#f0902a"],["🌈","무지개","#e0669a"],["⭐","별","#5a5ac0"]],"r":[{"q":"밤이 되어야 잘 보이는 것은 무엇일까요?","a":2,"no":"깜깜한 밤하늘을 떠올려 봐요!"}]},
hello:{"o":[["👋","안녕! 나는 솜이야","#3a9ac0"],["💛","고마워!","#e0a02a"],["🙏","미안해!","#9a6ad0"]],"r":[{"q":"처음 만난 친구에게 내 이름을 알려 주려면 뭐라고 할까요?","a":0,"no":"먼저 이름을 알려 주면 좋아요!"},{"q":"친구가 나를 도와주었어요. 뭐라고 할까요?","a":1,"no":"기쁜 마음을 전하는 말이에요!"},{"q":"실수로 친구 발을 밟았어요. 뭐라고 할까요?","a":2,"no":"친구가 아팠을 거예요. 어떤 말이 좋을까요?"}]},
water:{"o":[["🌊","바다","#2a7ad0"],["☁️","구름","#7a9ab8"],["🌧️","비","#4a6ad0"],["🏞️","강","#2f9a8a"]],"r":[{"q":"햇볕에 따뜻해진 바닷물이 하늘로 올라가 모이면 무엇이 될까요?","s":[0],"p":[1,2,3],"a":1,"no":"하늘에 떠 있는 폭신한 거예요!"},{"q":"따뜻한 날, 구름 속 물방울이 커지면 무엇이 내릴까요?","s":[0,1],"p":[3,2,0],"a":2,"no":"우산이 필요해지는 거예요!"},{"q":"빗물이 강을 따라 흘러 흘러 가는 곳은 어디일까요?","s":[1,2,3],"p":[1,0,2],"a":0,"no":"물고기가 사는 아주아주 넓은 물이에요!"}]}};
var WC={'토리':'#5a8ae8','꼬미':'#ef8a2a','아기 용':'#ef8a2a','다온 할머니':'#c0567a','가시 늑대':'#4f9a4a','고목 수호자':'#8a6a3a','새싹들':'#6ab04a','호수 거북':'#2f9a8a','물방울 정령':'#3a8ad8','달빛 가오리':'#4a5ab8','달빛 해룡':'#6a6ad0','협곡 골렘':'#8a7358','바람 매':'#4c8f2f','폭풍 그리핀':'#2f7d55',"양말 친구":"#c05a7a","무지개 문어 오로":"#c0508a","솔솔이":"#2f9a8a","바람 거인 후후":"#4a80c0","정원사 거북 느릿":"#4a8a3a","삐유의 편지":"#3a9ac0","메아리":"#7a6ab0","자수정 골렘":"#8a5ac0","수정 박쥐":"#6a5ab8","수정 거신":"#4a7ac8","눈송이 정령":"#4a9ad8","서리 여우":"#3a8ab0","눈덩이 골렘":"#5a8ab8","빙결 예티":"#3a6ab0","황금 기사":"#b8862a","빛의 구체":"#c0962a","성벽 가고일":"#6a7078","옛 편지":"#8a6a3a","태양 기사왕":"#c07020","불꽃 정령":"#e0662a","용암 골렘":"#a8502a","화염 와이번":"#c84a3a","태양 용왕":"#c8602a","모루":"#6a5ab8","깃털 편지":"#5a9ac0","구름 양":"#b07a9a","삐유":"#3a9ac0","뭉게 할머니":"#a0609a","모루의 편지":"#6a5ab8","빗방울 아이":"#3a8ad8","구름 고래 푸르":"#4a70c0"};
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
'#jwStory .wd .db i{font-style:normal;font-size:1.5em}#jwStory .wd .db.hint{background:#ffe46a;border-color:#ef8a2a;animation:jwsHint .7s ease-in-out infinite alternate}@keyframes jwsHint{to{box-shadow:0 5px 0 #22607a,0 0 0 12px #ffe46a88}}'+
'#jwStory .wd .Up{top:11vh;left:calc(50% - clamp(52px,9.5vh,90px))}#jwStory .wd .Down{top:53vh;left:calc(50% - clamp(52px,9.5vh,90px))}#jwStory .wd .Left{top:32vh;left:max(3vw,calc(50% - 46vh))}#jwStory .wd .Right{top:32vh;right:max(3vw,calc(50% - 46vh))}'+
'#jwStory .wd .lt{position:absolute;left:50%;top:39.5vh;width:clamp(90px,17vh,150px);transform:translate(-50%,-50%);transition:transform .55s ease-in,opacity .5s;filter:drop-shadow(0 6px 5px #0005)}#jwStory .wd .lt svg{display:block;width:100%;animation:jwsFl 1.4s ease-in-out infinite alternate}@keyframes jwsFl{from{transform:translateY(-6px) rotate(-4deg)}to{transform:translateY(6px) rotate(4deg)}}'+
'#jwStory .pk{position:absolute;inset:0;z-index:1;pointer-events:none}#jwStory .pk .sh{position:absolute;left:50%;top:10vh;transform:translateX(-50%);display:flex;gap:1vh;align-items:center;padding:1vh 1.6vh;border-radius:22px;background:#fffaf0e6;border:3px solid #c9963a;max-width:94vw;box-sizing:border-box}'+
'#jwStory .pk .sh i{font-style:normal;width:min(8.5vh,9.5vw);height:min(8.5vh,9.5vw);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:min(5.2vh,6vw);color:#fff;background:var(--c,#fff);box-shadow:inset 0 0 0 3px #0002;transition:transform .15s}#jwStory .pk .sh i.lit,#jwStory .pk .op.lit{transform:translateY(-1.6vh) scale(1.08);filter:brightness(1.18)}#jwStory .pk .sh i.q{background:#fff;color:#c9963a;border:3px dashed #c9963a;box-sizing:border-box;font-weight:900}'+
'#jwStory .pk .sh b{font-size:3.4vh;color:#a07830}#jwStory .pk .sil{position:absolute;left:50%;top:9vh;transform:translateX(-50%);height:27vh;width:38vh;border-radius:26px;background:#fff6d8;border:4px solid #c9963a;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 40px #f0c86088}#jwStory .pk .sil img{max-width:82%;max-height:84%;filter:brightness(0) opacity(.82);transition:filter .5s}#jwStory .pk .sil.on img{filter:none}'+
'#jwStory .pk .os{position:absolute;left:50%;bottom:calc(100vh - 66vh);transform:translateX(-50%);display:flex;gap:2.4vh;align-items:flex-end;justify-content:center;width:96vw}#jwStory .pk .op{position:relative;pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(23vh,22vw);height:23vh;padding:.6vh;font-size:min(3.5vh,3.6vw);line-height:1.15;word-break:keep-all;background:#fffaf0;border:5px solid var(--c);box-shadow:0 6px 0 #0004;color:#3a2410;transition:transform .15s}'+
'#jwStory .pk .op i{font-style:normal;font-size:min(9.5vh,10vw);line-height:1.15}#jwStory .pk .op img{height:13vh;max-width:88%;object-fit:contain}#jwStory .pk .op.pl{height:calc(40vh*var(--h));min-height:17vh;width:min(15vh,17vw);border-radius:44% 44% 12px 12px/16% 16% 12px 12px;background:linear-gradient(100deg,#fff9,#fff0 35%),var(--c);border-color:#fff;color:#fff;text-shadow:0 2px 3px #0008;font-size:3.6vh}#jwStory .pk .op.pl i{font-size:min(7.5vh,9vw)}'+
'#jwStory .pk .op.hint{outline:8px solid #ffe04a;animation:jwsHint2 .7s ease-in-out infinite alternate}@keyframes jwsHint2{to{outline-color:#ff9a2a}}#jwStory .pk .op.no{animation:jwsNo .4s}@keyframes jwsNo{25%{transform:translateX(-9px)}50%{transform:translateX(9px)}75%{transform:translateX(-5px)}}#jwStory .pk .op.yes{transform:translateY(-2vh) scale(1.12)}'+
'#jwStory .pk .rp{pointer-events:auto;position:static;font-size:2.7vh;padding:.5em .8em;margin-left:.6vh;white-space:nowrap}#jwStory .st{position:absolute;pointer-events:none;color:#ffe98a;text-shadow:0 0 12px #fff6c0;opacity:0;animation:jwsSt 2.6s ease-out forwards}@keyframes jwsSt{0%{opacity:0;transform:scale(0)}40%{opacity:1;transform:scale(1.4)}60%,100%{opacity:1;transform:scale(1)}}'+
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
function txt(p){return (p.t||'').replace('{n}',growth().c.toLocaleString())}
function say(t,en){try{var ss=W.speechSynthesis;if(!ss||!vo)return;ss.cancel();var u=new SpeechSynthesisUtterance(t.replace(/…/g,', '));u.lang=en?'en-US':'ko-KR';u.rate=en?.85:.95;ss.speak(u)}catch(e){}}
function hush(){try{W.speechSynthesis&&W.speechSynthesis.cancel()}catch(e){}}

/* ── 그림책 재생 ── */
var root=null,P=null,ix=0,busy=false,curId='',queue=[];
function src(p){return BASE+'story/'+p.img+'.webp?v=3'}
function draw(){var p=P[ix];wdEnd();
  root.querySelectorAll('.pg').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  root.querySelectorAll('.dots i').forEach(function(e,i){e.classList.toggle('on',i===ix)});
  var tx=root.querySelector('.tx');tx.innerHTML=(p.w?'<b style="background:'+(WC[p.w]||'#5a8ae8')+'">'+p.w+'</b><br>':'')+txt(p);tx.classList.toggle('up',!!p.up);tx.classList.remove('pop');void tx.offsetWidth;tx.classList.add('pop');
  var old=root.querySelector('.chp');if(old)old.remove();if(p.ch){var c=D.createElement('div');c.className='chp';c.textContent=p.ch;root.appendChild(c)}
  root.querySelector('.pv').style.visibility=ix?'visible':'hidden';
  var last=ix===P.length-1,nx=root.querySelector('.nx');nx.textContent=last?(curId==='intro'?'출발! ▶':'계속 ▶'):'▶';nx.classList.toggle('go',last);nx.style.visibility='';
  if(p.g)return p.g==='pick'?pick(p):wind(p);
  say(txt(p))}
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
/* ── 골라 맞히기 놀이(규칙·계절·그림자·길·밤·인사·물): 틀려도 벌 없음, 두 번 틀리거나 오래 있으면 정답이 반짝 ── */
function ico(o){return o[0].charAt(0)==='@'?'<img alt="" src="'+BASE+'story/'+o[0].slice(1)+'.webp">':'<i>'+o[0]+'</i>'}
function pick(p){var K=GAMES[p.k],el=D.createElement('div');el.className='pk';root.appendChild(el);root.querySelector('.nx').style.visibility='hidden';wd={el:el,K:K,i:0,T:[],lock:false,miss:0};round()}
function round(){var K=wd.K,r=K.r[wd.i],snd=K.o[0].length>3,L=r.p||K.o.map(function(_,i){return i}).slice(0,r.n||9),h='';wd.T.forEach(clearTimeout);wd.T=[];wd.lock=false;wd.miss=0;
  if(r.sh!=null)h='<div class="sil"><img alt="" src="'+BASE+'story/'+K.o[r.sh][0].slice(1)+'.webp"></div>';
  else if(r.s)h='<div class="sh">'+r.s.map(function(x){return '<i style="--c:'+K.o[x][2]+'">'+K.o[x][0]+'</i>'}).join(snd?'':'<b>▶</b>')+(snd?'':'<b>▶</b>')+'<i class="q">?</i>'+(snd?'<button class="rp" data-rp="1">🔁 다시</button>':'')+'</div>';
  wd.el.innerHTML=h+'<div class="os">'+L.map(function(x){var o=K.o[x];return '<button class="op'+(snd?' pl':'')+'" data-o="'+x+'" style="--c:'+o[2]+(snd?';--h:'+o[4]:'')+'">'+ico(o)+'<span>'+o[1]+'</span></button>'}).join('')+'</div>';
  ask2(r.q);if(snd)after(seq,1500);after(function(){hint2()},snd?14000:11000)}
function ask2(t){var tx=root.querySelector('.tx');tx.textContent=t;say(t)}
function hint2(){if(!wd||!wd.K)return;var b=wd.el.querySelector('.op[data-o="'+wd.K.r[wd.i].a+'"]');if(b)b.classList.add('hint')}
function lit(e){if(!e)return;e.classList.add('lit');after(function(){e.classList.remove('lit')},330)}
function seq(){if(!wd||!wd.K||wd.lock)return;var r=wd.K.r[wd.i],at=wd.i,c=wd.el.querySelectorAll('.sh i');r.s.forEach(function(x,k){after(function(){if(wd.i!==at||wd.lock)return;ding([wd.K.o[x][3]]);lit(c[k]);lit(wd.el.querySelector('.op[data-o="'+x+'"]'))},k*460)})}
function choose(x){if(!wd||!wd.K||wd.lock)return;var K=wd.K,r=K.r[wd.i],o=K.o[x],b=wd.el.querySelector('.op[data-o="'+x+'"]'),snd=o.length>3;wd.lock=true;
  if(x===r.a){wd.T.forEach(clearTimeout);wd.T=[];b.classList.remove('hint');b.classList.add('yes');ding(snd?[o[3],o[3]*1.25,o[3]*1.5]:[660,880,1100]);var q=wd.el.querySelector('.sh .q'),z=wd.el.querySelector('.sil');if(q){q.className='';q.style.setProperty('--c',o[2]);q.innerHTML=o[0]}if(z)z.classList.add('on');
    ask2('딩동댕! '+o[1]+(/[.!?]$/.test(o[1])?'':'!'));if(K.stars)stars();wd.i++;after(function(){if(wd.i<K.r.length)round();else{wdEnd();busy=false;go(1)}},K.stars?2900:1700)}
  else{wd.miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');ding(snd?[o[3]]:[440,392]);ask2(r.no);after(function(){wd.lock=false;if(wd.miss>1)hint2();if(snd)seq()},1500)}}
function stars(){for(var i=0;i<70;i++){var e=D.createElement('div');e.className='st';e.textContent='★';e.style.cssText='left:'+(Math.random()*97)+'%;top:'+(Math.random()*62)+'%;font-size:'+(10+Math.random()*30)+'px;animation-delay:'+(Math.random()*1.3)+'s';wd.el.appendChild(e)}}
function go(d){if(busy)return;if(wd&&d>0)return;var n=ix+d;if(n<0)return;if(n>=P.length){close();return}ix=n;busy=true;setTimeout(function(){busy=false},350);draw()}
function close(){hush();wdEnd();var s=st();if(s&&curId){s.seen[curId]=1;save(s)}
  if(root){root.style.transition='opacity .5s';root.style.opacity='0';var r=root;root=null;setTimeout(function(){r.remove()},520)}
  curId='';if(queue.length)setTimeout(function(){show(queue.shift())},700)}
function show(id){if(!BOOKS[id])return;if(root){if(queue.indexOf(id)<0&&curId!==id)queue.push(id);return}
  addCss();P=BOOKS[id];curId=id;ix=0;
  root=D.createElement('div');root.id='jwStory';root.dataset.id=id;
  var imgs=[];P.forEach(function(p){if(imgs.indexOf(p.img)<0)imgs.push(p.img)});
  root.innerHTML=P.map(function(p){return '<div class="pg" style="background-image:url(\''+src(p)+'\')"></div>'}).join('')+
   '<div class="dots">'+P.map(function(){return '<i></i>'}).join('')+'</div><div class="tx"></div>'+
   '<button class="vo" aria-label="목소리">'+(vo?'🔊':'🔇')+'</button><button class="sk">건너뛰기 ⏭</button><button class="pv" aria-label="앞으로">◀</button><button class="nx" aria-label="다음">▶</button>';
  D.body.appendChild(root);
  root.addEventListener('click',function(e){var b=e.target.closest('button');e.stopPropagation();
    if(!b){go(1);return}
    if(b.dataset.d){press(b.dataset.d);return}
    if(b.dataset.rp){seq();return}
    if(b.dataset.o!=null){choose(+b.dataset.o);return}
    if(b.classList.contains('nx'))go(1);else if(b.classList.contains('pv'))go(-1);else if(b.classList.contains('sk'))close();
    else if(b.classList.contains('vo')){vo=!vo;b.textContent=vo?'🔊':'🔇';if(vo){if(wd&&wd.K)say(wd.K.r[wd.i].q);else if(wd)say(wd.L[wd.i]+'!',true);else say(txt(P[ix]))}else hush()}});
  draw()}

/* ── 꼬미: 정답이면 냠, 틀리면 뿌… ── */
var kT=0;
function komi(ok,puff){var ks=st()||{seen:{}},big=!!ks.seen.c8s5&&puff!=='fly'&&puff!==true;addCss();var k=D.getElementById('jwKomi');if(!k){k=D.createElement('div');k.id='jwKomi';k.innerHTML='<img alt=""><b></b>';D.body.appendChild(k)}
  var fly=puff==='fly';k.querySelector('img').src=BASE+'story/'+(big?(ok?'c8/k_big':'c8/k_bsad'):puff==='gold'?'c7/k_gold':fly?'c3/k_fly':puff?'c2/k_puff':ok?'c1/k_eat':'c1/k_sad')+'.webp';k.querySelector('b').textContent=puff==='gold'&&!big?'후~!':fly?'슝~!':puff?'퐁!':ok?'냠!':'뿌…';
  k.className='';void k.offsetWidth;k.className=fly?'fly':ok?'eat':'sad';clearTimeout(kT);kT=setTimeout(function(){k.className=''},1700)}

/* ── 1장 진행: 문제를 푼 직후에만 확인 ── */
/* 장마다: 지역 r에 들어서고(앞 장을 다 본 뒤) 시작. b=시작할 때 정답 수, rd/w=그 지역 보스 도전 표시와 그때 승리 수 */
var CH=[{p:'c1',r:0,b:'base',rd:'raid0',w:'winsAt'},{p:'c2',r:1,b:'base2',rd:'raid1',w:'winsAt1',need:'c1s5'},{p:'c3',r:2,b:'base3',rd:'raid2',w:'winsAt2',need:'c2s5'}];
/* 4~7장은 지역 3~6, 8장부터는 지역 6 안에서 정답 수로만(free) */
[[4,3],[5,4],[6,5],[7,6],[8,6,1],[9,6,1],[10,6,1],[11,6,1],[12,6,1],[13,6,1],[14,6,1]].forEach(function(a){CH.push({p:'c'+a[0],r:a[1],b:'base'+a[0],rd:'raidc'+a[0],w:'winsAtc'+a[0],need:'c'+(a[0]-1)+'s5',free:a[2]})});
var last=null;
function tick(){var k=pk();if(!k){last=null;return}
  var s=st();if(!s||!s.seen.intro)return;
  var g=growth(),b=battle();
  if(!last||last.k!==k){last={k:k,n:g.n,c:g.c};if(s.base==null){s.base=g.c;s.reg0=Number(b.region)||0;save(s)}return}
  if(g.n<=last.n){last.n=g.n;last.c=g.c;return}
  var ok=g.c>last.c;last.n=g.n;last.c=g.c;
  var raid=b.raid&&typeof b.raid==='object'?b.raid:null,wins=Number(b.wins)||0,region=Number(b.region)||0,want=[];
  var lu=Math.random();if(s.seen.c1s3)komi(ok,ok&&!s.seen.c8s5&&(s.seen.c7s3&&lu>.75?'gold':s.seen.c3s3&&lu<.3?'fly':!!s.seen.c2s3&&lu<(s.seen.c3s3?.6:.4)));
  CH.forEach(function(h){
    if(h.need&&!s.seen[h.need])return;if(region<h.r)return;
    if(s[h.b]==null)s[h.b]=g.c-(ok?1:0);
    var n=g.c-s[h.b],P=h.p+'s';
    if(!h.free&&raid&&raid.region===h.r&&!s[h.rd]){s[h.rd]=1;s[h.w]=wins}
    var beat=s[h.rd]&&!raid&&wins>(s[h.w]||0);
    if(!s.seen[P+1])want.push(P+1);
    if(n>=5&&!s.seen[P+2])want.push(P+2);
    if(n>=10&&!s.seen[P+3])want.push(P+3);
    if((s[h.rd]||n>=30)&&!s.seen[P+4])want.push(P+4);
    if((beat||((region>h.r||h.r===6)&&n>=40))&&s.seen[P+3]&&!s.seen[P+5]){if(!s.seen[P+4]&&want.indexOf(P+4)<0)want.push(P+4);want.push(P+5)}
  });
  save(s);
  if(want.length)setTimeout(function(){want.forEach(function(id){show(id)})},s.seen.c1s3?1700:1300)}
setInterval(function(){try{if(!root)tick()}catch(e){}},700);

/* ── 첫 그림책: 탐험가로 들어갈 때 ── */
function maybe(){if(root)return;var s=st();if(FORCE||(s&&!s.seen.intro))setTimeout(function(){show('intro')},600)}
W.JWStory={chapters:CH,region:function(){try{return Number(battle().region)||0}catch(e){return 0}},busy:function(){return !!root},book:function(id){return BOOKS[id]},games:GAMES,show:show,close:close,komi:komi,state:st,reset:function(){var k=pk();if(k)try{localStorage.removeItem('jw_story_v1_'+k);localStorage.removeItem('jw_story_intro_v1_'+k)}catch(e){}}};
W.JWStoryIntro={show:function(){show('intro')},close:close,reset:W.JWStory.reset};
var orig=W.enterExplorer;
if(typeof orig==='function'){W.enterExplorer=function(){var r=orig.apply(this,arguments);try{last=null;maybe()}catch(e){}return r};}
function boot(){try{if(player)maybe()}catch(e){}}
if(D.readyState==='complete')setTimeout(boot,1200);else W.addEventListener('load',function(){setTimeout(boot,1200)});
})();
