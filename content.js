/* 제이의 글자 우주 — 배울 내용
   낱말 줄:   낱말|그림|짧은 말
   장면 줄:   '배경 동작 누구[,누구] o=물건 …'  (scene.js 가 그림으로 바꾼다)
   한글 카드: | 로 카드를 나누고, ~ 로 묶인 카드는 늘 붙어 다닌다. 마지막 카드 묶음은 맨 뒤에 와야 한다
   조사:      {맞는 것/틀린 것} */
(function () {
'use strict';
const lines = (s) => s.trim().split('\n').map((x) => x.trim()).filter(Boolean);
const W = (s) => lines(s).map((l) => { const [w, pic, say] = l.split('|'); return { w, pic, say }; });
const PL = [['수성', 'Mercury', '#b9a48c'], ['금성', 'Venus', '#e9b45c'], ['지구', 'Earth', '#3f8fd0'], ['화성', 'Mars', '#d9653b'], ['목성', 'Jupiter', '#d8a878'], ['토성', 'Saturn', '#e3c37e'], ['천왕성', 'Uranus', '#7fd0d4'], ['해왕성', 'Neptune', '#4668d8']];

/* 인형: 한글 이름, 영어 이름 */
const NAME = { rabbit: '토끼', bear: '곰', cat: '고양이', dog: '강아지', pig: '돼지', monkey: '원숭이', lion: '사자', tiger: '호랑이', frog: '개구리', panda: '판다', fox: '여우', mouse: '생쥐', dino: '공룡', alien: '외계인', jay: '제이', jenny: '제니' };
const bat = (s) => { const c = s.charCodeAt(s.length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0; };
const iga = (s) => s + (bat(s) ? '이' : '가'), wa = (s) => s + (bat(s) ? '과' : '와');
const S = (...k) => k.map((v) => ({ v, t: iga(NAME[v]) }));
const C = (...a) => a.map((x) => { const [v, t] = x.split(':'); return { v, t }; });

const KO = [
/* ---------------- 수성 ---------------- */
{ th: '움직이는 말', sub: '받침 없는 낱말',
  words: W(`
나무|deciduous-tree|나무는 땅속에 뿌리가 있어요.
바나나|banana|바나나는 껍질을 벗겨 먹어요.
토끼|rabbit-face|토끼는 귀가 길어요.
포도|grapes|포도가 송이송이 열렸어요.
기차|locomotive|기차가 칙칙폭폭 달려요.
사자|lion|사자가 어흥 하고 울어요.
우유|glass-of-milk|우유는 하얗고 고소해요.
모자|billed-cap|모자가 햇볕을 가려 줘요.
구두|mans-shoe|구두를 신고 또각또각 걸어요.
거미|spider|거미는 다리가 여덟 개예요.
나비|butterfly|나비가 팔랑팔랑 날아요.
오리|duck|오리가 꽥꽥 노래해요.
여우|fox|여우는 꼬리가 복슬복슬해요.
고구마|roasted-sweet-potato|고구마는 땅속에서 자라요.
지구|globe-showing-asia-australia|지구는 우리가 사는 행성이에요.
아기|baby|아기가 방긋방긋 웃어요.`),
  play: { slots: [S('rabbit', 'bear', 'frog', 'lion', 'dino', 'jay'), C('jump:뛰어요', 'sleep:자요', 'dance:춤춰요', 'laugh:웃어요', 'cry:울어요', 'sing:노래해요')], ask: ['누가', '어떻게 해요'], sc: (a, v) => `meadow ${v} ${a}` },
  cards: lines(`
토끼가|깡충깡충|뛰어요 = meadow jump rabbit
곰이|쿨쿨|자요 = night sleep bear
오리가|뒤뚱뒤뚱|걸어요 = pond walk e:duck
개구리가|폴짝폴짝|뛰어요 = pond jump frog
나비가|팔랑팔랑|날아요 = garden fly e:butterfly
아기가|방긋방긋|웃어요 = room laugh e:baby
제이가|신나게|춤춰요 = stage dance jay
거북이|엉금엉금|기어가요 = beach walk e:turtle`),
  josa: lines(`
토끼{가/이} 춤춰요 = stage dance rabbit
곰{이/가} 자요 = night sleep bear
사자{가/이} 노래해요 = stage sing lion
공룡{이/가} 뛰어요 = meadow jump dino
오리{가/이} 헤엄쳐요 = pond swim e:duck
달팽이{가/이} 기어가요 = garden walk e:snail
제이{가/이} 웃어요 = meadow laugh jay
외계인{이/가} 손을 흔들어요 = moon wave alien`) },
/* ---------------- 금성 ---------------- */
{ th: '냠냠 음식', sub: '받침 있는 쉬운 낱말',
  words: W(`
사과|red-apple|사과를 아삭아삭 먹어요.
딸기|strawberry|딸기는 새콤달콤해요.
당근|carrot|당근은 땅속에서 자라요.
감자|potato|감자는 땅속에서 자라요.
귤|tangerine|귤껍질을 까면 새콤한 냄새가 나요.
빵|bread|갓 구운 빵은 말랑말랑해요.
만두|dumpling|만두에서 김이 모락모락 나요.
사탕|candy|사탕을 먹고 이를 꼭 닦아요.
수박|watermelon|수박은 속이 빨개요.
토마토|tomato|거꾸로 읽어도 토마토예요.
레몬|lemon|레몬은 아주아주 시어요.
피자|pizza|피자 치즈가 쭉 늘어나요.
치즈|cheese-wedge|치즈는 우유로 만들어요.
버섯|brown-mushroom|버섯은 우산처럼 생겼어요.
달걀|egg|달걀은 닭이 낳아요.
옥수수|ear-of-corn|옥수수알로 팝콘을 만들어요.`),
  play: { slots: [S('rabbit', 'pig', 'monkey', 'panda', 'dino'), C('red-apple:사과를', 'carrot:당근을', 'bread:빵을', 'pizza:피자를', 'watermelon:수박을'), C('eat:먹어요', 'seek:찾아요', 'hug:안아요', 'roll:굴려요')], ask: ['누가', '무엇을', '어떻게 해요'], sc: (a, o, v) => `${v === 'eat' ? 'kitchen' : 'meadow'} ${v} ${a} o=${o}` },
  cards: lines(`
돼지가|당근을|먹어요 = garden eat pig o=carrot
원숭이가|바나나를|먹어요 = forest eat monkey o=banana
제이가|우유를|마셔요 = kitchen drink jay o=glass-of-milk
곰이|꿀을|찾아요 = forest seek bear o=honey-pot
판다가|만두를|먹어요 = kitchen eat panda o=dumpling
생쥐가|치즈를|먹어요 = room eat mouse o=cheese-wedge
여우가|큰~수박을|굴려요 = garden roll fox o=watermelon k=1.5
토끼가|맛있는~딸기를|먹어요 = garden eat rabbit o=strawberry`),
  josa: lines(`
제이가 사과{를/을} 먹어요 = kitchen eat jay o=red-apple
곰이 빵{을/를} 먹어요 = kitchen eat bear o=bread
토끼가 당근{을/를} 안아요 = garden hug rabbit o=carrot
원숭이가 포도{를/을} 먹어요 = forest eat monkey o=grapes
돼지가 수박{을/를} 굴려요 = garden roll pig o=watermelon
판다가 우유{를/을} 마셔요 = room drink panda o=glass-of-milk
생쥐가 사탕{을/를} 밀어요 = kitchen push mouse o=candy
공룡이 피자{를/을} 먹어요 = kitchen eat dino o=pizza`) },
/* ---------------- 지구 ---------------- */
{ th: '신나는 놀이', sub: '한 글자 낱말과 받침 낱말',
  words: W(`
공|soccer-ball|공이 통통 튀어요.
북|drum|북을 둥둥 쳐요.
연|kite|연이 바람을 타고 날아요.
종|bell|종이 땡땡 울려요.
책|blue-book|책 속에는 이야기가 가득해요.
풍선|balloon|풍선이 둥실둥실 떠올라요.
로봇|robot|로봇이 삐릿삐릿 인사해요.
기타|guitar|기타 줄을 띵가띵가 튕겨요.
나팔|trumpet|나팔을 뿌우 하고 불어요.
가방|backpack|가방에 책을 쏙 넣어요.
연필|pencil|연필로 글씨를 써요.
가위|scissors|가위는 조심조심 써야 해요.
우산|umbrella|비가 오면 우산을 써요.
선물|wrapped-gift|선물 상자에 무엇이 들었을까요?
열쇠|old-key|열쇠로 찰칵 문을 열어요.
시계|alarm-clock|시계가 째깍째깍 가요.`),
  play: { slots: [S('cat', 'dog', 'lion', 'jay', 'jenny'), C('soccer-ball:공을', 'balloon:풍선을', 'drum:북을', 'robot:로봇을', 'wrapped-gift:선물을'), C('throw:던져요', 'lift:들어요', 'push:밀어요', 'hide:숨겨요')], ask: ['누가', '무엇을', '어떻게 해요'], sc: (a, o, v) => `park ${v} ${a} o=${o}` },
  cards: lines(`
곰이|북을|쳐요 = stage drum bear
강아지가|공을|차요 = park kick dog o=soccer-ball
고양이가|기타를|쳐요 = stage strum cat
사자가|나팔을|불어요 = stage trumpet lion
제니가|풍선을|들어요 = park hold jenny o=balloon
제이가|재미있는~책을|읽어요 = room read jay
돼지가|빨간~우산을|써요 = rain umbrella pig uc=red
토끼가|선물을|열어요 = room open rabbit`),
  josa: lines(`
곰{은/는} 북{을/를} 잘 쳐요 = stage drum bear
토끼{는/은} 기타{를/을} 잘 쳐요 = stage strum rabbit
제이{는/은} 책{을/를} 좋아해요 = room read jay
사자{는/은} 공{을/를} 잘 차요 = park kick lion o=soccer-ball
공룡{은/는} 나팔{을/를} 잘 불어요 = stage trumpet dino
제니{는/은} 풍선{을/를} 좋아해요 = park hold jenny o=balloon
돼지{는/은} 비{를/을} 좋아해요 = rain umbrella pig
강아지{는/은} 모자{를/을} 좋아해요 = room wear dog o=top-hat`) },
/* ---------------- 화성 ---------------- */
{ th: '부릉부릉 탈것', sub: '받침이 섞인 낱말',
  words: W(`
배|sailboat|배가 물 위에 둥둥 떠 있어요.
산|mountain|산에 오르면 멀리까지 보여요.
섬|desert-island|섬은 물로 둘러싸인 땅이에요.
집|house|집에 오면 마음이 편해요.
버스|bus|버스에는 여러 사람이 함께 타요.
택시|taxi|택시가 손님을 태우고 달려요.
트럭|delivery-truck|트럭은 무거운 짐을 날라요.
로켓|rocket|로켓이 우주로 슝 날아가요.
자동차|automobile|자동차에 타면 안전띠를 매요.
비행기|airplane|비행기가 구름 위를 날아요.
자전거|bicycle|자전거를 탈 때는 헬멧을 써요.
소방차|fire-engine|소방차가 불을 끄러 가요.
구급차|ambulance|구급차는 아픈 사람을 도와줘요.
경찰차|police-car|경찰차가 우리 마을을 지켜요.
학교|school|학교에서 친구를 만나요.
병원|hospital|아프면 병원에 가요.`),
  play: { slots: [S('bear', 'rabbit', 'pig', 'jay', 'alien'), C('bus:버스를 타고', 'sailboat:배를 타고', 'rocket:로켓을 타고', 'bicycle:자전거를 타고', 'airplane:비행기를 타고'), C('sea:바다에 가요', 'hills:산에 가요', 'school:학교에 가요', 'moon:달에 가요')], ask: ['누가', '무엇을 타고', '어디에 가요'], sc: (a, o, p) => `${p} ride ${a} o=${o}` },
  cards: lines(`
제이가|버스를~타고|학교에|가요 = school ride jay o=bus
토끼가|배를~타고|섬에|가요 = island ride rabbit o=sailboat
곰이|자전거를~타고|산에|가요 = hills ride bear o=bicycle
제니가|로켓을~타고|달에|가요 = moon ride jenny o=rocket
소방차가|불을|끄러~가요 = city goto e:fire-engine d=fire
비행기가|하늘로|날아가요 = sky goto e:airplane
기차가|긴~다리를|건너요 = bridge goto e:locomotive
구급차가|병원으로|달려가요 = hospital goto e:ambulance`),
  josa: lines(`
고양이가 배{를/을} 타요 = sea ride cat o=sailboat
강아지가 트럭{을/를} 타요 = city ride dog o=delivery-truck
곰이 산{으로/로} 가요 = hills walk bear
돼지가 바다{로/으로} 가요 = beach walk pig
여우가 섬{으로/로} 가요 = island ride fox o=sailboat
외계인이 지구{로/으로} 와요 = space ride alien o=flying-saucer d=globe-showing-asia-australia
제이가 버스{를/을} 타고 학교{에/가} 가요 = school ride jay o=bus
토끼가 로켓{을/를} 타고 달{에/이} 가요 = moon ride rabbit o=rocket`) },
/* ---------------- 목성 ---------------- */
{ th: '하늘과 우주', sub: '날씨와 우주 낱말',
  words: W(`
해|sun|해는 스스로 빛나는 별이에요.
달|crescent-moon|달은 지구 둘레를 돌아요.
별|star|별이 밤하늘에서 반짝여요.
비|cloud-with-rain|비가 주룩주룩 내려요.
눈|cloud-with-snow|눈이 펑펑 내려요.
구름|cloud|구름은 작은 물방울이 모여 생겨요.
번개|high-voltage|번개가 번쩍한 다음 천둥이 쳐요.
바람|wind-face|바람이 쌩쌩 불어요.
토성|ringed-planet|토성에는 커다란 고리가 있어요.
혜성|comet|혜성은 태양에 가까이 가면 꼬리가 길어져요.
무지개|rainbow|비가 그치면 무지개가 뜨기도 해요.
외계인|alien|외계인은 상상 속 친구예요.
우주인|astronaut|우주인은 우주복을 입고 일해요.
망원경|telescope|망원경으로 먼 별을 봐요.
은하수|milky-way|은하수에는 별이 아주아주 많아요.
인공위성|satellite|인공위성은 지구 둘레를 돌아요.`),
  play: { slots: [S('jay', 'jenny', 'alien', 'cat', 'dino'), C('moon:달에서', 'mars:화성에서', 'cabin:우주선에서', 'cloud:구름 위에서'), C('jump:뛰어요', 'dance:춤춰요', 'sleep:자요', 'sing:노래해요', 'wave:손을 흔들어요')], ask: ['누가', '어디에서', '어떻게 해요'], sc: (a, p, v) => `${p} ${v} ${a}` },
  cards: lines(`
제이가|달에서|높이|뛰어요 = moon jump jay
외계인이|화성에서|손을~흔들어요 = mars wave alien
제니가|망원경으로|별을|봐요 = nightx look jenny
로켓이|우주로|날아가요 = space goto e:rocket
고양이가|구름~위에서|자요 = cloud sleep cat
우주인이|달에|깃발을|꽂아요 = moon flag e:astronaut
제이가|무지개를|그려요 = room draw jay o=rainbow
토끼가|반짝이는~별을|안아요 = night hug rabbit o=star`),
  josa: lines(`
별이 하늘{에/에서} 있어요 = night twinkle e:star
제이가 달{에서/에} 뛰어요 = moon jump jay
제니가 화성{에서/에} 춤춰요 = mars dance jenny
외계인이 우주선{에서/에} 노래해요 = cabin sing alien
고양이가 구름 위{에서/에} 춤춰요 = cloud dance cat
곰이 별{을/를} 찾아요 = night seek bear o=star
공룡이 망원경{으로/로} 별을 봐요 = nightx look dino
제이가 로켓{을/를} 타고 우주{에/가} 가요 = space ride jay o=rocket`) },
/* ---------------- 토성 ---------------- */
{ th: '알록달록 동물', sub: '어려운 모음 낱말',
  words: W(`
기린|giraffe|기린은 목이 아주 길어요.
문어|octopus|문어는 다리가 여덟 개예요.
고래|spouting-whale|고래는 물 위로 올라와 숨을 쉬어요.
상어|shark|상어는 이빨이 빠지면 또 나요.
악어|crocodile|악어는 입이 아주 커요.
펭귄|penguin|펭귄은 헤엄을 아주 잘 쳐요.
꿀벌|honeybee|꿀벌이 꽃에서 꿀을 모아요.
박쥐|bat|박쥐는 거꾸로 매달려 자요.
코끼리|elephant|코끼리는 코로 물건을 집어요.
부엉이|owl|부엉이는 밤에 깨어 있어요.
병아리|front-facing-baby-chick|병아리가 자라면 닭이 돼요.
달팽이|snail|달팽이는 집을 등에 지고 다녀요.
다람쥐|chipmunk|다람쥐는 볼에 도토리를 담아요.
얼룩말|zebra|얼룩말마다 줄무늬가 서로 달라요.
앵무새|parrot|앵무새는 사람 말을 흉내 내요.
고슴도치|hedgehog|고슴도치는 몸을 동그랗게 말아요.`),
  play: { slots: [C('z=big:큰', 'z=small:작은', 'c=red:빨간', 'c=blue:파란', 'c=yellow:노란'), S('rabbit', 'bear', 'frog', 'fox', 'mouse'), C('jump:뛰어요', 'sleep:자요', 'dance:춤춰요', 'spin:빙글빙글 돌아요')], ask: ['어떤', '누가', '어떻게 해요'], sc: (m, a, v) => `garden ${v} ${a} ${m}` },
  cards: lines(`
작은~생쥐가|치즈를|들어요 = room lift mouse o=cheese-wedge z=small
큰~코끼리가|물을|뿜어요 = pond spray e:elephant
노란~병아리가|삐악삐악|노래해요 = garden sing e:front-facing-baby-chick
파란~고래가|바다에서|헤엄쳐요 = under swim e:whale
느린~달팽이가|잎을|먹어요 = garden munch e:snail o=herb
빨간~여우가|빙글빙글|돌아요 = forest spin fox c=red
배고픈~악어가|피자를|먹어요 = pond munch e:crocodile o=pizza
키가~큰~기린이|나뭇잎을|먹어요 = forest munch e:giraffe o=herb u=1`),
  josa: lines(`
큰 곰{이/가} 춤춰요 = forest dance bear z=big
작은 토끼{가/이} 자요 = night sleep rabbit z=small
빨간 공{이/가} 굴러가요 = park rolling e:red-circle
파란 개구리{가/이} 뛰어요 = pond jump frog c=blue
노란 나비{가/이} 날아요 = garden fly e:butterfly c=yellow
큰 고래{가/이} 헤엄쳐요 = under swim e:whale
하얀 눈{이/가} 내려요 = snow snowing
배고픈 악어{가/이} 빵{을/를} 먹어요 = pond munch e:crocodile o=bread`) },
/* ---------------- 천왕성 ---------------- */
{ th: '우리 집', sub: '집 안 물건 낱말',
  words: W(`
문|door|문을 똑똑 두드려요.
컵|cup-with-straw|컵에 빨대를 쏙 꽂아요.
침대|bed|침대에 누우면 잠이 솔솔 와요.
의자|chair|의자에 바르게 앉아요.
상자|package|상자 안에 무엇이 있을까요?
비누|soap|비누로 손을 뽀득뽀득 씻어요.
창문|window|창문을 열면 바람이 들어와요.
거울|mirror|거울 속에 내가 있어요.
칫솔|toothbrush|칫솔로 이를 치카치카 닦아요.
화분|potted-plant|화분에 물을 줘요.
욕조|bathtub|욕조에 거품이 가득해요.
숟가락|spoon|숟가락으로 밥을 떠먹어요.
젓가락|chopsticks|젓가락으로 반찬을 집어요.
빗자루|broom|빗자루로 바닥을 쓱쓱 쓸어요.
사다리|ladder|사다리를 타고 위로 올라가요.
전화기|telephone|전화기가 따르릉 울려요.`),
  play: { slots: [S('cat', 'dog', 'mouse', 'jenny', 'rabbit'), C('box:상자', 'tub:욕조', 'car:자동차', 'basket:바구니'), C('in:안에 있어요', 'on:위에 있어요', 'behind:뒤에 있어요', 'beside:옆에 있어요')], ask: ['누가', '어느 물건', '어디에 있어요'], sc: (a, o, p) => `${o === 'car' ? 'park' : 'room'} at ${a} o=${o} p=${p}` },
  cards: lines(`
고양이가|상자~안에|있어요 = room at cat o=box p=in
강아지가|침대~위에|있어요 = room at dog o=bed p=on
공이|의자~아래에|있어요 = room at e:soccer-ball o=chair p=under
제니가|문~뒤에|숨어요 = room at jenny o=door p=behind
제이가|칫솔로|이를|닦아요 = bath brush jay
곰이|욕조에서|비누로|몸을~씻어요 = bath wash bear
돼지가|화분에|물을|줘요 = room water pig
토끼가|빗자루로|바닥을|쓸어요 = room sweep rabbit`),
  josa: lines(`
고양이가 상자 안{에/을} 있어요 = room at cat o=box p=in
제니가 바구니 옆{에/이} 있어요 = room at jenny o=basket p=beside
의자 아래{에/가} 공{이/가} 있어요 = room at e:soccer-ball o=chair p=under
침대 위{에/를} 책{이/가} 있어요 = room at e:blue-book o=bed p=on
토끼가 문 뒤{에/를} 숨어요 = room at rabbit o=door p=behind
곰이 비누{로/으로} 몸을 씻어요 = bath wash bear
돼지가 화분{에/을} 물{을/를} 줘요 = room water pig
제이가 숟가락{으로/로} 밥을 먹어요 = kitchen eat jay o=cooked-rice`) },
/* ---------------- 해왕성 ---------------- */
{ th: '함께 하는 하루', sub: '받침 소리가 바뀌는 낱말',
  words: W(`
꽃|hibiscus|꽃이 활짝 피었어요.
닭|rooster|닭이 꼬끼오 하고 울어요.
옷|t-shirt|옷을 혼자서도 잘 입어요.
불|fire|불은 뜨거우니 만지면 안 돼요.
잎|maple-leaf|잎이 바람에 살랑살랑 흔들려요.
왕관|crown|임금님이 왕관을 써요.
얼음|ice|얼음은 물이 꽁꽁 언 거예요.
국수|steaming-bowl|국수를 후루룩 먹어요.
깃털|feather|깃털은 아주 가벼워요.
촛불|candle|촛불을 후 불어서 꺼요.
물고기|tropical-fish|물고기는 아가미로 숨을 쉬어요.
눈사람|snowman-without-snow|눈사람은 따뜻하면 녹아요.
독수리|eagle|독수리는 아주 높이 날아요.
발자국|footprints|모래 위에 발자국이 남았어요.
돋보기|magnifying-glass-tilted-left|돋보기로 보면 크게 보여요.
해바라기|sunflower|해바라기씨는 먹을 수 있어요.`),
  play: { slots: [['jay', 'bear', 'rabbit', 'dino'].map((v) => ({ v, t: wa(NAME[v]) })), S('jenny', 'lion', 'cat', 'tiger'), C('dance:함께 춤춰요', 'sing:함께 노래해요', 'run:함께 달려요', 'share:함께 케이크를 먹어요', 'sleep:함께 잠을 자요')], ask: ['누구와', '누가', '함께 무엇을 해요'], sc: (a, b, v) => `${{ dance: 'stage', sing: 'stage', run: 'meadow', share: 'party', sleep: 'night' }[v]} ${v} ${a},${b}` },
  cards: lines(`
제이와~제니가|함께|춤춰요 = stage dance jay,jenny
곰과~토끼가|케이크를|나눠~먹어요 = party share bear,rabbit
고양이와~강아지가|눈사람을|만들어요 = snow snowman cat,dog
사자와~호랑이가|공놀이를|해요 = park catch lion,tiger o=soccer-ball
돼지가|케이크~촛불을|후|불어요 = party candle pig
토끼가|곰에게|꽃을|줘요 = garden give rabbit,bear o=tulip
제이가|물고기에게|먹이를|줘요 = room feed jay
공룡이|왕관을~쓰고|춤춰요 = stage dance dino h=crown`),
  josa: lines(`
곰{과/와} 토끼가 함께 춤춰요 = stage dance bear,rabbit
제이{와/과} 제니가 노래해요 = stage sing jay,jenny
사자{와/과} 호랑이가 달려요 = meadow run lion,tiger
공룡{과/와} 외계인이 케이크를 먹어요 = party share dino,alien
고양이{와/과} 강아지가 함께 자요 = night sleep cat,dog
외계인{과/와} 곰이 눈사람을 만들어요 = snow snowman alien,bear
토끼가 곰{에게/를} 꽃을 줘요 = garden give rabbit,bear o=tulip
생쥐{와/과} 돼지가 함께 웃어요 = meadow laugh mouse,pig`) },
];

/* 영어: 사다리(문장 늘리기) — [고를 카드들, 틀, 장면] 을 차례로 밟는다 */
const L = (steps) => steps;
const EN = [
{ th: 'short a', sub: 'cat, hat, map', key: 'a',
  words: W(`
cat|cat|The cat has a long tail.
hat|top-hat|The hat is tall.
bat|bat|The bat has big wings.
map|world-map|It is a map of the world.
bag|backpack|My bag is red.
van|minibus|The van is fast.
jam|jam|I like jam on bread.
ant|ant|The ant is small.
rat|rat|The rat has a pink tail.
fan|folding-hand-fan|The fan is red.
pan|cooking|There is an egg in the pan.
cap|billed-cap|I have a blue cap.
can|canned-food|It is a can of tomatoes.
nap|sleeping-face|Shh! It is nap time.
sad|crying-face|He is sad.
dad|man|I love my dad.`),
  ladder: { steps: [{ o: ['cat', 'rat', 'bat', 'dog'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { o: ['sad', 'black', 'big'], t: 'a {2} {0}' }, { o: ['I see'], t: 'I see a {2} {0}.' }], sc: (n, a, d) => `${n === 'bat' ? 'night' : 'meadow'} stand ${n === 'bat' ? 'e:bat' : n} ${MOD[d] || ''}` },
  play: { slots: [C('cat:The cat', 'rat:The rat', 'jay:Jay', 'bear:The bear', 'fox:The fox'), C('in:is in', 'on:is on'), C('van:the van.', 'bag:the bag.', 'hatbox:the hat.', 'box:the box.')], ask: ['누가', '안? 위?', '어디'], sc: (a, p, o) => `park at ${a} o=${o} p=${p}` },
  cards: lines(`
The cat is napping. = night sleep cat
The rat has a hat. = room wear rat o=top-hat
The cat is on the van. = park at cat o=van p=on
The ant is on the map. = room at e:ant o=map p=on
Dad has a black cap. = park wear dad o=blackcap
The rat is in the bag. = room at rat o=bag p=in
I see a sad bat. = night stand e:bat m=sad
The cat and the rat are running. / The rat and the cat are running. = meadow run cat,rat`) },
{ th: 'short i', sub: 'pig, six, milk', key: 'i',
  words: W(`
pig|pig|The pig is pink.
kid|child|The kid is happy.
six|keycap-6|I can count to six.
pin|round-pushpin|The pin is pink.
lips|mouth|The lips are red.
ink|fountain-pen|There is ink in the pen.
mix|bowl-with-spoon|I mix it with a spoon.
win|trophy|We win!
hit|baseball|I hit the ball.
big|elephant|The elephant is big.
milk|glass-of-milk|I drink milk every day.
gift|wrapped-gift|The gift is for you.
pink|pink-heart|The heart is pink.
wind|wind-face|The wind is strong.
swim|person-swimming|I like to swim.
drink|beverage-box|I drink juice with a straw.`),
  ladder: { steps: [{ o: ['pig', 'kid', 'cat'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['big', 'pink', 'wet'], t: 'the {2} {0}' }, { o: ['is swimming', 'is spinning', 'is digging'], t: 'The {2} {0} {3}.' }], sc: (n, a, d, v) => `${v === 'is swimming' ? 'pond' : 'meadow'} ${v ? { 'is swimming': 'swim', 'is spinning': 'spin', 'is digging': 'dig' }[v] : 'stand'} ${pup(n)} ${MOD[d] || ''}` },
  play: { slots: [C('pig:The pig', 'jay:The kid', 'cat:The cat', 'monkey:The monkey', 'dino:Rex'), C('swim:is swimming.', 'dig:is digging.', 'spin:is spinning.', 'kick:is kicking the ball.', 'sit:is sitting.', 'drink:is drinking milk.')], ask: ['누가', '무엇을 하고 있어요'], sc: (a, v) => `${v === 'swim' ? 'pond' : 'park'} ${v} ${a} ${v === 'kick' ? 'o=soccer-ball' : v === 'drink' ? 'o=glass-of-milk' : ''}` },
  cards: lines(`
The pig is swimming. = pond swim pig
Jay is the winner. = park win jay
The kid is kicking the ball. = park kick jay o=soccer-ball
The pig is big and pink. = meadow stand pig z=big
I am drinking milk. = kitchen drink jay o=glass-of-milk
Six pigs are sitting. = meadow many pig n=6
The cat is in the gift box. = party at cat o=gift p=in
The pig is standing in the wind. = meadow windy pig`) },
{ th: 'short o', sub: 'dog, box, frog', key: 'o',
  words: W(`
dog|dog|The dog is my friend.
fox|fox|The fox is orange.
box|package|What is in the box?
log|wood|The log is from a tree.
pot|pot-of-food|The pot is hot.
hop|rabbit|Rabbits like to hop.
hot|hot-beverage|The cocoa is hot.
dot|red-circle|It is a red dot.
ox|ox|The ox is strong.
mom|woman|I love my mom.
pop|popcorn|Pop! Pop! Popcorn!
frog|frog|The frog is green.
rock|rock|The rock is hard.
socks|socks|I have two socks.
doll|nesting-dolls|The doll is cute.
cob|ear-of-corn|I like corn on the cob.`),
  ladder: { steps: [{ o: ['dog', 'fox', 'frog'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { o: ['on a log', 'on a rock', 'on a box'], t: 'a {0} {2}' }, { o: ['I see', 'I spot'], t: '{3} a {0} {2}.' }], sc: (n, a, p, i) => (p ? `forest at ${pup(n)} o=${p.slice(5)} p=on ${i ? 'f=spark' : ''}` : `forest stand ${pup(n)}`) },
  play: { slots: [C('z=big:The big', 'c=red:The red', 'z=small:The small', 'm=sad:The sad'), C('dog:dog', 'fox:fox', 'frog:frog', 'bear:bear'), C('hop:is hopping.', 'sleep:is napping.', 'run:is jogging.', 'sing:is singing.')], ask: ['어떤', '누가', '무엇을 하고 있어요'], sc: (m, a, v) => `forest ${v} ${a} ${m}` },
  cards: lines(`
The frog is hopping. = pond hop frog
The dog is on the box. = park at dog o=box p=on
The fox has a hot pot. = kitchen lift fox o=pot-of-food f=steam
The frog is on the log. = pond at frog o=log p=on
Mom has a red sock. = room lift mom o=redsock
The dog is napping on the rock. = forest at dog o=rock p=on v=sleep
The ox has a box. = garden ox e:ox o=package
The doll is in the box. = room at e:nesting-dolls o=box p=in`) },
{ th: 'short u', sub: 'sun, bus, duck', key: 'u',
  words: W(`
bug|lady-beetle|The bug is red.
sun|sun|The sun is hot.
cup|teacup-without-handle|There is hot tea in the cup.
bus|bus|We ride the bus to school.
tub|bathtub|The tub is full of bubbles.
nut|chestnut|The nut is brown.
hug|hugging-face|Give me a hug!
run|person-running|I like to run.
hut|hut|The hut is small.
cub|bear|A cub is a baby bear.
cut|scissors|I cut paper with scissors.
pup|dog-face|A pup is a baby dog.
duck|duck|The duck says quack.
drum|drum|I play the drum.
truck|delivery-truck|The truck is big.
plug|electric-plug|Do not touch the plug.`),
  ladder: { steps: [{ o: ['pup', 'cub', 'frog'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['is running', 'is jumping', 'is drumming'], t: 'the {0} {2}' }, { o: ['in the sun', 'in the mud'], t: 'The {0} {2} {3}.' }], sc: (n, a, v, p) => `${p === 'in the mud' ? 'mud' : 'sunny'} ${v ? { 'is running': 'run', 'is jumping': 'jump', 'is drumming': 'drum' }[v] : 'stand'} ${pup(n)}` },
  play: { slots: [C('dog:The pup', 'bear:The cub', 'rabbit:The bunny', 'jay:Jay'), C('sit:is sitting', 'jump:is jumping', 'sleep:is napping'), C('sunny:in the sun.', 'mud:in the mud.', 'truck:on the truck.', 'tub:in the tub.')], ask: ['누가', '무엇을 하고 있어요', '어디에서'], sc: (a, v, p) => (p === 'truck' ? `city at ${a} o=truck p=on v=${v}` : p === 'tub' ? `bath at ${a} o=tub p=in v=${v}` : `${p} ${v} ${a}`) },
  cards: lines(`
The sun is coming up. = hills sunrise
The pup is in the tub. = bath at dog o=tub p=in
The duck is running. = pond walk e:duck q=1
The bug is on the cup. = kitchen at e:lady-beetle o=cup p=on
The cub is hugging a teddy bear. = forest hug bear o=teddy-bear
The duck is on the bus. = city at e:duck o=bus p=on
We are jumping in the sun. = sunny jump jay,jenny
The truck is stuck in the mud. = mud stuck e:delivery-truck`) },
{ th: 'short e', sub: 'bed, hen, red', key: 'e',
  words: W(`
bed|bed|I sleep in my bed.
hen|chicken|A hen lays eggs.
pen|pen|I draw with a pen.
ten|keycap-10|I have ten fingers.
net|goal-net|This is a soccer net.
web|spider-web|A spider makes a web.
leg|leg|I can stand on one leg.
red|red-square|The square is red.
wet|umbrella-with-rain-drops|I get wet in the rain.
jet|airplane|The jet is fast.
egg|egg|The egg is brown.
gem|gem-stone|The gem is shiny.
bell|bell|The bell goes ding dong.
nest|nest-with-eggs|There are eggs in the nest.
tent|tent|I like to sleep in a tent.
sled|sled|I go down the hill on a sled.`),
  ladder: { steps: [{ o: ['hen', 'pig', 'frog'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['red', 'wet'], t: 'the {2} {0}' }, { o: ['is in bed', 'is in the tent', 'has ten eggs'], t: 'The {2} {0} {3}.' }], sc: (n, a, d, v) => `${v === 'is in the tent' ? 'forest' : 'room'} ${{ 'is in bed': 'inbed', 'is in the tent': 'at', 'has ten eggs': 'has' }[v] || 'stand'} ${pup(n)} ${MOD[d] || ''} ${v === 'is in the tent' ? 'o=tent p=in' : v === 'has ten eggs' ? 'o=egg n=10' : ''}` },
  play: { slots: [C('hen:The hen', 'pig:The pig', 'dog:The dog', 'frog:The frog'), C('6:has six', '7:has seven', '10:has ten'), C('egg:eggs.', 'pen:pens.', 'bell:bells.', 'gem-stone:gems.')], ask: ['누가', '몇 개', '무엇'], sc: (a, n, o) => `room has ${a} o=${o} n=${n}` },
  cards: lines(`
The hen is in the nest. = forest at hen o=nest p=in
The bell is red. = stage bell c=red
The pig has ten eggs. = garden has pig o=egg n=10
The dog is wet. = rain stand dog m=wet
I am in bed. = night inbed jay
The frog is in the net. = pond at frog o=net p=in
Jay is sleeping in the tent. = night at jay o=tent p=in v=sleep
The bear is on the sled. = snow sled bear`) },
{ th: 'sh, ch, th, ck, ng', sub: 'ship, chick, ring', key: 'sh ch th ck ng',
  words: W(`
ship|ship|The ship is on the sea.
shop|convenience-store|The shop is open.
fish|tropical-fish|The fish is blue.
shell|spiral-shell|I found a shell on the beach.
dish|fork-and-knife-with-plate|The dish is clean.
brush|paintbrush|I paint with a brush.
splash|sweat-droplets|Splash! The water is cold.
chick|hatching-chick|The chick says cheep.
chess|chess-pawn|We play chess.
lunch|bento-box|It is time for lunch.
bath|person-taking-bath|I take a warm bath.
clock|mantelpiece-clock|The clock goes tick tock.
ring|ring|The ring is shiny.
wing|wing|A bird has two wings.
king|person-with-crown|The king has a crown.
sing|musical-notes|I love to sing.`),
  ladder: { steps: [{ o: ['ship', 'fish', 'shell', 'ring'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { o: ['big', 'red', 'black'], t: 'a {2} {0}' }, { o: ['I wish I had'], t: 'I wish I had a {2} {0}.' }], sc: (n, a, d, w) => (w ? 'beach wish jay' : 'beach thing') + ` o=${{ ship: 'ship', fish: 'tropical-fish', shell: 'spiral-shell', ring: 'ring' }[n]} ${(MOD[d] || '').replace('c=', 'oc=')}` },
  play: { slots: [C('king:The king', 'chick:The chick', 'fox:The fox', 'cat:The cat'), C('ship:is on the ship', 'tub:is in the bath', 'shop:is in the shop'), C('tropical-fish:with a fish.', 'ring:with a ring.', 'spiral-shell:with a shell.')], ask: ['누가', '어디에', '무엇을 가지고'], sc: (a, p, o) => `${{ ship: 'sea', tub: 'bath', shop: 'shop' }[p]} with ${a} o=${o} p=${p}` },
  cards: lines(`
The king has a ring. = stage lift king o=ring
The pig is singing. = stage sing pig
The duck is in the bath. = bath at e:duck o=tub p=in
The king is on the ship. = sea with king p=ship
I am brushing my teeth. = bath brush jay
The cat is eating fish for lunch. = kitchen eat cat o=tropical-fish
The fish is splashing. = pond splash e:tropical-fish
The chick is in the shell. = garden hatch`) },
{ th: 'magic e', sub: 'cake, bike, bone', key: 'a_e i_e o_e u_e',
  words: W(`
cake|birthday-cake|The cake is for you.
bike|bicycle|I ride my bike every day.
bone|bone|The bone is for the dog.
nose|nose|I smell with my nose.
kite|kite|The kite is up high.
game|video-game|I like this game.
five|keycap-5|Give me five!
cube|ice|An ice cube is cold.
rose|rose|The rose smells nice.
cone|soft-ice-cream|I want an ice cream cone.
whale|spouting-whale|The whale is so big.
snake|snake|The snake is long.
smile|smiling-face-with-smiling-eyes|You have a nice smile.
plane|small-airplane|The plane flies high.
slide|playground-slide|I go down the slide.
globe|globe-showing-europe-africa|The globe is round.`),
  ladder: { steps: [{ o: ['bike', 'kite', 'cake', 'game'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { t: (p) => `${VB[p[0]]} a ${p[0]}`, o: (p) => [VB[p[0]]] }, { o: ['I like to', 'We like to', 'Jay likes to'], t: (p) => `${p[3]} ${VB[p[0]]} a ${p[0]}.` }], sc: (n, a, v, s) => (v ? `${{ bike: 'park', kite: 'hills', cake: 'kitchen', game: 'room' }[n]} ${{ bike: 'ride', kite: 'kite', cake: 'bake', game: 'game' }[n]} ${s === 'We like to' ? 'jay,jenny' : 'jay'} ${n === 'bike' ? 'o=bicycle' : ''}` : `park thing o=${{ bike: 'bicycle', kite: 'kite', cake: 'birthday-cake', game: 'video-game' }[n]}`) },
  play: { slots: [C('jay:Jay', 'monkey:The monkey', 'mouse:The mouse', 'dino:Rex', 'pig:The pig'), C('ride:likes to ride a bike.', 'kite:likes to fly a kite.', 'eat:likes to eat cake.', 'game:likes to play a game.', 'slide:likes to slide.')], ask: ['누가', '무엇을 좋아해요'], sc: (a, v) => `${{ ride: 'park', kite: 'hills', eat: 'party', game: 'room', slide: 'park' }[v]} ${v} ${a} ${v === 'ride' ? 'o=bicycle' : v === 'eat' ? 'o=shortcake' : ''}` },
  cards: lines(`
I am riding my bike home. = home ride jay o=bicycle
The snake is eating cake. = party munch e:snake o=shortcake
The whale is smiling. = under laugh e:whale
The dog has a big bone. = meadow lift dog o=bone k=1.5
Jay is flying a kite. = hills kite jay
The monkey is on the slide. = park slide monkey
The plane is in the sky. = sky goto e:small-airplane
Five mice like cheese. = room many mouse n=5 o=cheese-wedge`) },
{ th: 'ee, ea, ai, oa, oo', sub: 'tree, rain, boat, moon', key: 'ee ea ai oa oo',
  words: W(`
bee|honeybee|Bees make honey.
tree|deciduous-tree|The tree is green.
sheep|ewe|The sheep says baa.
leaf|maple-leaf|The leaf is red.
seal|seal|The seal lives by the sea.
peach|peach|The peach is sweet.
rain|cloud-with-rain|I like the rain.
train|locomotive|I like to ride the train.
snail|snail|The snail is slow.
boat|sailboat|The boat is on the lake.
goat|goat|Goats eat grass.
soap|soap|I wash with soap.
coat|coat|My coat is warm.
moon|crescent-moon|The moon is bright.
spoon|spoon|I eat with a spoon.
moose|moose|The moose is brown.`),
  ladder: { steps: [{ o: ['goat', 'sheep', 'seal'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { o: ['green', 'sleepy'], t: 'a {2} {0}' }, { o: ['in the rain', 'on the beach', 'on the moon'], t: 'I see a {2} {0} {3}.' }], sc: (n, a, d, p) => `${{ 'in the rain': 'rain', 'on the beach': 'beach', 'on the moon': 'moon' }[p] || 'meadow'} ${d === 'sleepy' ? 'doze' : 'stand'} e:${{ goat: 'goat', sheep: 'ewe', seal: 'seal' }[n]} ${d === 'green' ? 'c=green' : ''}` },
  play: { slots: [C('e:goat:The goat', 'e:ewe:The sheep', 'e:seal:The seal', 'e:moose:The moose', 'jay:Jay').map((x) => x), C('doze:is sleeping', 'munch:is eating a peach', 'sing:is singing'), C('boat:on the boat.', 'rain:in the rain.', 'tree:under the tree.', 'moon:on the moon.')], ask: ['누가', '무엇을 하고 있어요', '어디에서'], sc: (a, v, p) => `${{ boat: 'sea', rain: 'rain', tree: 'tree', moon: 'moon' }[p]} ${v === 'munch' && a === 'jay' ? 'eat' : v === 'doze' && a === 'jay' && p !== 'boat' ? 'sleep' : v} ${a} ${v === 'munch' ? 'o=peach' : ''} ${p === 'boat' ? 'b=1' : ''}` },
  cards: lines(`
I see the moon. = nightx look jay o=crescent-moon
The goat is eating leaves. = meadow munch e:goat o=herb
The sheep is sleeping on the boat. = sea doze e:ewe b=1
The train is going in the rain. = rain goto e:locomotive
The bee is flying by the tree. = tree fly e:honeybee
The seal is on the beach. = beach laugh e:seal
The moose has a green coat. = snow wearcoat e:moose
The snail is on the leaf. = garden onleaf e:snail`) },
];
function pup(n) { return { pup: 'dog', cub: 'bear', kid: 'jay' }[n] || n; }
const MOD = { sad: 'm=sad', black: 'c=black', big: 'z=big', pink: 'c=pink', wet: 'm=wet', red: 'c=red', green: 'c=green' };
const VB = { bike: 'ride', kite: 'fly', cake: 'make', game: 'play' };
/* 'e:goat:The goat' 처럼 그림 이름에 : 이 들어간 카드 */
EN[7].play.slots[0] = [['e:goat', 'The goat'], ['e:ewe', 'The sheep'], ['e:seal', 'The seal'], ['e:moose', 'The moose'], ['jay', 'Jay']].map(([v, t]) => ({ v, t }));

/* ---------- 두 번째 단계를 뒤에 붙인다 ---------- */
const X2 = window.DB2({ W, S, C, lines, NAME, bat }); PL.push(...X2.PL);
/* ---------- 쓰는 모양으로 풀기 ---------- */
const cut = (l) => { const i = l.lastIndexOf(' = '); return [l.slice(0, i), l.slice(i + 3)]; };
const perm = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perm(a.filter((_, j) => j !== i)).map((r) => [x].concat(r))));
for (const p of KO) {
  p.cards = p.cards.map((l) => { const [s, sc] = cut(l), G = s.split('|').map((g) => g.split('~')), last = G.pop(); return { c: G.flat().concat(last), sc, ok: perm(G).map((o) => o.flat().concat(last).join(' ')) }; });
  p.josa = p.josa.map((l) => { const [s, sc] = cut(l), b = []; const parts = s.split(/(\{[^}]+\})/).map((x) => { const m = /^\{(.+)\/(.+)\}$/.exec(x); if (!m) return x; b.push(m[1]); return { y: m[1], n: m[2] }; }); return { parts, sc, s: parts.map((x) => x.y || x).join('') }; });
}
for (const p of EN) {
  p.cards = p.cards.map((l) => { const [s, sc] = cut(l), ok = s.split(' / '); return { c: ok[0].split(' '), sc, ok }; });
}
/* 두 번째 단계 카드: _ 는 카드 안의 띄어쓰기 */
const sp = (t) => t.replace(/_/g, ' '), josa2 = (l) => { const [s, sc] = cut(l); const parts = s.split(/(\{[^}]+\})/).filter((x) => x).map((x) => { const m = /^\{([^:/]+)(?::(\w+))?\/(.+)\}$/.exec(x); return m ? { y: m[1], n: m[3], h: m[1] + (m[2] || '') } : x; }); return { parts, sc, s: parts.map((x) => x.y || x).join('') }; };
for (const p of X2.KO) {
  p.cards = p.cards.map((l) => { let [s, sc] = cut(l); const free = s[0] === '*'; if (free) s = s.slice(1); const [m, ...alt] = s.split(' / '), c = m.split('|').map(sp), last = c[c.length - 1]; return { c, sc, ok: free ? perm(c.slice(0, -1)).map((o) => o.concat(last).join(' ')) : [c.join(' '), ...alt] }; });
  p.josa = p.josa.map(josa2); KO.push(p);
}
for (const p of X2.EN) { p.cards = p.cards.map((l) => { const [s, sc] = cut(l), [m, ...alt] = s.split(' / '), c = m.split(' ').map(sp); return { c, sc, ok: [c.join(' '), ...alt] }; }); EN.push(p); }
/* 한글 문장 끝의 마침표: 물음표나 느낌표로 끝나면 붙이지 않는다 */
const dot = (s) => (/[.?!]$/.test(s) ? s : s + '.');
/* 극장 문장 */
const sentence = (P, p) => P.slots.map((s, i) => s.find((x) => x.v === p[i]).t).join(' ');
/* 사다리: p 는 지금까지 고른 카드 */
const lad = { opts: (D, p) => { const s = D.steps[p.length]; return typeof s.o === 'function' ? s.o(p) : s.o; }, text: (D, p) => { const s = D.steps[p.length - 1]; return typeof s.t === 'function' ? s.t(p) : s.t.replace(/\{(\d)\}/g, (_, i) => p[i]); } };

/* 제니의 말 */
const G = {
  hi: '안녕하세요, 제이! 글자 우주에 온 걸 환영해요!', again: '다시 만나서 반가워요, 제이!',
  pick: '어느 우주로 떠날까요?', koMap: '한글 우주예요. 반짝이는 행성을 눌러요!', enMap: '영어 우주예요. 반짝이는 행성을 눌러요!',
  word: '글자를 소리 내어 읽어 보세요!', ewords: '영어 낱말을 소리 내어 읽어 보세요!',
  play: '카드를 골라 문장을 만들어요. 문장대로 그림이 움직여요!', play2: '이번에는 제 말을 듣고, 똑같은 문장을 만들어 보세요!', read: '이제 소리 내어 읽어 보세요!',
  cards: '그림을 보고, 카드를 차례대로 기차에 태워 주세요!', josa: '빈칸에 어떤 글자가 들어갈까요?', ladder: '한 칸씩 올라가면 문장이 길어져요!', find: '낱말을 읽고, 알맞은 그림을 찾아보세요!',
  no: '음, 다시 한번 볼까요?', no2: '괜찮아요. 천천히 다시 해 봐요!', noListen: '조금 달라요. 다시 잘 들어 보세요!', noPic: '그림을 다시 보고, 카드를 바꿔 볼까요?',
  y1: '참 잘 읽었어요!', y2: '우아, 정말 멋져요!', y3: '또박또박 잘 읽었어요!', y4: '제이 최고예요!', y5: '삐릿! 완벽해요!', y6: '맞았어요!',
  hard: '괜찮아요. 같이 읽어 봐요!', done: '다 했어요! 스티커를 받아요!', planet: '이 행성을 모두 탐험했어요! 다음 행성이 열렸어요!', all: '글자 우주를 모두 여행했어요! 정말 자랑스러워요!',
  stick: '스티커를 끌어서 마음에 드는 곳에 붙여 보세요!', book: '제이가 만든 문장이 모두 여기에 있어요!', bookNo: '아직 비어 있어요. 문장을 만들면 여기에 모여요!', rev: '조금 어려웠던 낱말을 다시 만나 봐요!', revNo: '어려운 낱말이 하나도 없어요!', lock: '앞의 별을 먼저 채우면 열려요!',
  j이: '앞 글자에 받침이 있으면, 이!', j가: '앞 글자에 받침이 없으면, 가!', j을: '앞 글자에 받침이 있으면, 을!', j를: '앞 글자에 받침이 없으면, 를!', j은: '앞 글자에 받침이 있으면, 은!', j는: '앞 글자에 받침이 없으면, 는!',
  j으로: '앞 글자에 받침이 있으면, 으로! 리을 받침만 빼고요!', j로: '앞 글자에 받침이 없으면, 로!', j과: '앞 글자에 받침이 있으면, 과!', j와: '앞 글자에 받침이 없으면, 와!', j에: '가는 곳이나 있는 곳에는, 에!', j에서: '무엇을 하는 곳에는, 에서!', j에게: '누구에게 주는지 말할 때는, 에게!',
};
const GE = { e1: 'Great job!', e2: 'Well done!', e3: 'You did it!', e4: 'Super reading!', e5: 'Wow, amazing!' };

/* 지금 쓰는 문장 모두: 문장책에 남은 옛 문장을 고칠 때 본다 */
const sents = () => { const o = { ko: new Map(), en: new Map() }, put = (l, t, sc) => { if (!o[l].has(t)) o[l].set(t, sc.replace(/\s+/g, ' ').trim()); }; for (const [X, l] of [[KO, 'ko'], [EN, 'en']]) for (const p of X) { const e = l === 'ko' ? dot : (t) => t; p.cards.forEach((c) => c.ok.forEach((t) => put(l, e(t), c.sc))); (p.josa || []).forEach((j) => put(l, dot(j.s), j.sc)); DB.combos(p.play).forEach((c) => put(l, e(sentence(p.play, c)), p.play.sc(...c))); if (p.ladder) { const D = p.ladder, go = (q) => { if (q.length === D.steps.length) return put(l, lad.text(D, q), D.sc(...q)); for (const x of lad.opts(D, q)) go(q.concat(x)); }; go([]); } } return o; };
Object.assign(G, X2.G); G.koMap = '한글 우주예요. 반짝이는 곳을 눌러요!'; G.enMap = '영어 우주예요. 반짝이는 곳을 눌러요!';
window.DB = { dot, SPL: X2.SPL, sents, PL, KO, EN, NAME, G, GE, bat, sentence, lad, combos: (P) => P.slots.reduce((a, s) => a.flatMap((x) => s.map((o) => x.concat(o.v))), [[]]) };
})();
