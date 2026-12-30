/* 두 번째 단계: 해왕성보다 먼 여덟 곳(9~16). content.js 가 불러서 앞 단계 뒤에 붙인다
   한글 카드: | 로 나누고, _ 는 한 카드 안의 띄어쓰기, ' / ' 뒤는 카드 차례를 바꿔도 맞는 문장. 맨 앞 * 는 마지막 카드만 빼고 차례가 자유롭다
   영어 카드: 띄어쓰기로 나누고, _ 와 ' / ' 는 같다
   장면: 'A && B' 는 한 배경에 두 인물, 'A => B' 는 앞뒤 두 컷. 조사 {맞는 것:설명/틀린 것} */
'use strict';
window.DB2 = ({ W, S, C, lines, NAME, bat }) => {
const eun = (...k) => k.map((v) => ({ v, t: NAME[v] + (bat(NAME[v]) ? '은' : '는') })), T = (...a) => a.map(([v, t]) => ({ v, t }));
const PL = [['명왕성', 'Pluto', '#d8bf9f', '왜소행성'], ['하우메아', 'Haumea', '#dfe6ee', '왜소행성'], ['마케마케', 'Makemake', '#c9805c', '왜소행성'], ['에리스', 'Eris', '#e8edf3', '왜소행성'], ['시리우스', 'Sirius', '#cfe3ff', '밤하늘에서 가장 밝은 별'], ['직녀별', 'Vega', '#bcd3ff', '거문고자리의 별'], ['북극성', 'Polaris', '#fff1bd', '북쪽을 알려 주는 별'], ['안드로메다은하', 'Andromeda', '#8f86d8', '우리은하의 이웃 은하']];

const KO = [
/* ---------------- 명왕성: -고 ---------------- */
{ th: '두 가지 이야기', sub: '받침이 뒤로 넘어가는 낱말',
  words: W(`
할아버지|old-man|할아버지는 아빠나 엄마의 아버지예요.
어린이|child|오월 오일은 어린이날이에요.
놀이터|playground-slide|놀이터에서 미끄럼틀을 타요.
음악|musical-notes|음악이 나오면 몸이 들썩들썩해요.
거북이|turtle|거북이는 등딱지가 단단해요.
낙엽|fallen-leaf|가을이 되면 낙엽이 떨어져요.
목욕|person-taking-bath|따뜻한 물로 목욕을 해요.
웃음|grinning-squinting-face|너무 재미있어서 웃음이 터졌어요.
울음|loudly-crying-face|슬퍼서 울음이 나왔어요.
물음표|red-question-mark|물어보는 문장 끝에는 물음표를 써요.
졸업|graduation-cap|학교를 졸업할 때 이런 모자를 써요.
녹음|studio-microphone|마이크로 목소리를 녹음해요.
촬영|movie-camera|카메라로 영화를 촬영해요.
물안경|goggles|물안경을 쓰면 물속이 잘 보여요.
선인장|cactus|선인장은 줄기에 물을 담아 둬요.
산악자전거|person-mountain-biking|산악자전거를 타고 산길을 달려요.`),
  play: { slots: [eun('rabbit', 'bear', 'jay'), C('jump:뛰고', 'sing:노래하고', 'read:책을 읽고'), eun('cat', 'lion', 'jenny'), C('dance:춤춰요', 'sleep:잠을 자요')], ask: ['누가', '무엇을 하고', '누가', '무엇을 해요'], sc: (a, v, b, w) => `meadow ${v} ${a} && ${w} ${b}` },
  cards: lines(`
토끼는|뛰고|곰은|자요 = meadow jump rabbit && sleep bear
제이는|북을|치고|제니는|노래해요 = stage drum jay && sing jenny
사자는|웃고|생쥐는|울어요 = meadow laugh lion && cry mouse
고양이는|책을|읽고|강아지는|춤춰요 = room read cat && dance dog
돼지가|빵도|먹고|우유도|마셔요 = kitchen eat pig o=bread => kitchen drink pig o=glass-of-milk
하늘은|파랗고|구름은|하얘요 = sky calm
기린은|목이|길고|토끼는|귀가|길어요 / 토끼는 귀가 길고 기린은 목이 길어요 = meadow stand e:giraffe w=1.35 x=130 && stand rabbit
나비는|날아가고|달팽이는|기어가요 = garden fly e:butterfly && crawl e:snail w=0.62`),
  josa: lines(`
토끼{는/은} 자고 곰{은/는} 뛰어요 = meadow sleep rabbit && jump bear
제니{는/은} 춤추고 판다{는/은} 북{을/를} 쳐요 = stage dance jenny && drum panda
사자{는/은} 책{을/를} 읽고 여우{는/은} 웃어요 = room read lion && laugh fox
고양이{는/은} 빵{을/를} 먹고 생쥐{는/은} 치즈{를/을} 먹어요 = kitchen eat cat o=bread && eat mouse o=cheese-wedge
공룡{은/는} 울고 외계인{은/는} 손{을/를} 흔들어요 = moon cry dino && wave alien
원숭이{는/은} 나팔{을/를} 불고 돼지{는/은} 기타{를/을} 쳐요 = stage trumpet monkey && strum pig
제이{는/은} 풍선{을/를} 들고 제니{는/은} 꽃{을/를} 들어요 = park hold jay o=balloon && hold jenny o=tulip
닭{은/는} 잠{을/를} 자고 병아리{는/은} 노래{를/을} 불러요 = garden sleep hen && sing chick`) },
/* ---------------- 하우메아: 꾸미는 말 ---------------- */
{ th: '꾸며 주는 말', sub: '겹받침과 쌍받침 낱말',
  words: W(`
흙|soil|흙 속에는 지렁이가 살아요.
여덟|keycap-8|거미 다리는 모두 여덟 개예요.
낚시|fishing-pole|낚시로 물고기를 잡아요.
닭다리|poultry-leg|닭다리가 노릇노릇 익었어요.
읽다|open-book|책을 소리 내어 읽어요.
밝다|light-bulb|전구를 켜면 방이 밝아요.
넓다|stadium|축구 경기장은 아주 넓어요.
짧다|shorts|반바지는 길이가 짧아요.
굵다|wood|통나무가 아주 굵어요.
핥다|lollipop|막대 사탕을 할짝할짝 핥아요.
끓다|pot-of-food|국이 보글보글 끓어요.
깎다|person-getting-haircut|머리를 짧게 깎아요.
묶다|running-shoe|운동화 끈을 단단히 묶어요.
닦다|sponge|스펀지로 그릇을 닦아요.
섞다|artist-palette|물감을 섞으면 새로운 색이 돼요.
없다|empty-nest|둥지에 알이 하나도 없어요.`),
  play: { slots: [C('h=top-hat:모자를 쓴', 'z=big:몸집이 큰', 'm=wet:물에 젖은', 'gl=1:안경을 쓴'), S('bear', 'cat', 'dog', 'jay'), C('read:책을 읽어요', 'dance:춤을 춰요', 'strum:기타를 쳐요', 'eat:사과를 먹어요')], ask: ['어떤', '누가', '무엇을 해요'], sc: (m, a, v) => `${{ read: 'room', dance: 'stage', strum: 'stage', eat: 'garden' }[v]} ${v} ${a} ${m}${v === 'eat' ? ' o=red-apple' : ''}` },
  cards: lines(`
왕관을|쓴|사자가|낮잠을|자요 = meadow sleep lion h=crown
줄무늬가|있는|호랑이가|춤을|춰요 = forest dance tiger
귀가|긴|토끼가|당근을|먹어요 / 당근을 귀가 긴 토끼가 먹어요 = garden eat rabbit o=carrot
우산을|쓴|개구리가|노래를|불러요 = rain umbrella frog f=note
빨간_모자를|쓴|여우가|기타를|쳐요 = stage strum fox h=redcap
꿀을|좋아하는|곰이|꿀단지를|안아요 = forest hug bear o=honey-pot
제이가|든|풍선은|빨간색이에요 = park hold jay o=balloon
나무에|앉은|새가|노래해요 = forest perch e:bird f=note`),
  josa: lines(`
강아지{가/이} 흙{을/를} 파요 = meadow dig dog
닭{이/가} 옥수수{를/을} 먹어요 = garden eat hen o=ear-of-corn
모자{를/을} 쓴 곰{이/가} 북{을/를} 쳐요 = stage drum bear h=top-hat
왕관{을/를} 쓴 사자{가/이} 춤{을/를} 춰요 = stage dance lion h=crown
꽃{을/를} 든 제니{가/이} 웃어요 = garden hold jenny o=tulip
목이 긴 기린{이/가} 걸어가요 = meadow walk e:giraffe
생쥐 여섯 마리{가/이} 앉아 있어요 = meadow many mouse n=6
빨간 우산{을/를} 쓴 돼지{가/이} 노래해요 = rain umbrella pig uc=red f=note`) },
/* ---------------- 마케마케: 까닭 ---------------- */
{ th: '왜냐하면', sub: '소리가 세지는 낱말',
  words: W(`
축하|party-popper|생일을 축하해요!
백화점|department-store|백화점에서는 여러 가지 물건을 팔아요.
낙하산|parachute|낙하산이 펴지면 천천히 내려와요.
딱딱하다|coconut|코코넛 껍데기는 아주 딱딱해요.
따뜻하다|scarf|목도리를 두르면 목이 따뜻해요.
파랗다|blue-circle|이 동그라미는 파란색이에요.
좋다|thumbs-up|좋다는 뜻으로 엄지를 척 들어요.
쌓다|brick|벽돌을 하나씩 쌓아서 벽을 만들어요.
탁구|ping-pong|탁구채로 작은 공을 톡톡 쳐요.
접시|fork-and-knife-with-plate|접시에 음식을 담아요.
숙제|memo|연필로 숙제를 해요.
입술|mouth|입술을 모으고 휘파람을 불어요.
악수|handshake|반가워서 악수를 해요.
박수|clapping-hands|짝짝짝 박수를 쳐요.
꽃게|crab|꽃게는 옆으로 걸어요.
눈동자|eye|눈동자는 눈 한가운데에 있어요.`),
  play: { slots: [eun('jay', 'bear', 'rabbit', 'cat'), C('party:생일이라서', 'gift:선물을 받아서', 'snow:눈이 와서', 'sunny:날씨가 좋아서'), C('dance:춤을 춰요', 'sing:노래를 불러요', 'laugh:활짝 웃어요', 'jump:폴짝폴짝 뛰어요')], ask: ['누가', '왜', '무엇을 해요'], sc: (a, r, v) => `${r === 'gift' ? 'room' : r} ${v} ${a}${{ party: ' ex=birthday-cake@338@2.4', gift: ' ex=wrapped-gift@336@2', snow: ' ex=flakes' }[r] || ''}` },
  cards: lines(`
비가|와서|토끼가|우산을|써요 / 토끼가 비가 와서 우산을 써요 / 비가 와서 우산을 토끼가 써요 = rain umbrella rabbit
눈이|와서|눈사람을|만들어요 = snow snowman cat,dog
날이|더워서|곰이|부채질을|해요 / 곰이 날이 더워서 부채질을 해요 = sunny fan bear m=hot
날이|추워서|제이가|목도리를|둘러요 / 제이가 날이 추워서 목도리를 둘러요 / 날이 추워서 목도리를 제이가 둘러요 = snow scarf jay
밤이라|어두워서|제니가|손전등을|켜요 / 제니가 밤이라 어두워서 손전등을 켜요 / 밤이라 어두워서 손전등을 제니가 켜요 = night torch jenny
상자가|무거워서|둘이_함께|들어요 = park carry bear,lion o=package
길이|미끄러워서|펭귄이|넘어졌어요 / 펭귄이 길이 미끄러워서 넘어졌어요 = ice slip e:penguin
불이|나서|소방차가|달려와요 / 소방차가 불이 나서 달려와요 = city goto e:fire-engine d=fire`),
  josa: lines(`
비{가/이} 와서 개구리{가/이} 춤춰요 = rain dance frog
눈{이/가} 와서 강아지{가/이} 뛰어요 = snow jump dog ex=flakes
나팔 소리{가/이} 커서 제이{가/이} 귀{를/을} 막아요 = stage trumpet lion && ears jay
졸음{이/가} 와서 곰{이/가} 잠{을/를} 자요 = night sleep bear
바람{이/가} 불어서 모자{가/이} 날아가요 = meadow hatoff pig
선물{을/를} 받아서 제이{가/이} 웃어요 = party laugh jay ex=wrapped-gift@326@2
목{이/가} 말라서 사자{가/이} 물{을/를} 마셔요 = sunny drink lion o=water m=hot
손{이/가} 더러워서 비누{로/으로} 씻어요 = bath handwash monkey`) },
/* ---------------- 에리스: 견주기 ---------------- */
{ th: '누가 더 클까', sub: '콧소리로 바뀌는 낱말',
  words: W(`
박물관|classical-building|박물관에서 옛날 물건을 봐요.
빗물|umbrella-with-rain-drops|빗물이 우산 위로 톡톡 떨어져요.
콧물|sneezing-face|감기에 걸리면 콧물이 나요.
입맛|face-savoring-food|맛있는 냄새가 나서 입맛을 다셔요.
꽃잎|wilted-flower|꽃잎이 한 장씩 떨어져요.
나뭇잎|leaf-fluttering-in-wind|나뭇잎이 바람에 날려요.
막내|baby|막내는 형제 가운데 나이가 가장 적어요.
회전목마|carousel-horse|회전목마가 빙글빙글 돌아요.
첫눈|snowflake|겨울에 처음 내리는 눈이 첫눈이에요.
정류장|bus-stop|정류장에서 버스를 기다려요.
음료수|beverage-box|음료수를 빨대로 쪽쪽 마셔요.
승리|trophy|경기에서 이기는 것을 승리라고 해요.
바닷물|water-wave|바닷물은 짜요.
수돗물|potable-water|수도꼭지를 틀면 수돗물이 나와요.
톱니바퀴|gear|톱니바퀴는 서로 맞물려 돌아가요.
뱃놀이|person-rowing-boat|배를 타고 노는 것이 뱃놀이예요.`),
  play: { slots: [T(['e:giraffe', '기린은'], ['e:elephant', '코끼리는'], ['e:horse', '말은'], ['e:hippopotamus', '하마는']), C('rabbit:토끼보다', 'cat:고양이보다', 'mouse:생쥐보다', 'dog:강아지보다'), C('tall:키가 더 커요', 'seesaw:몸이 더 무거워요', 'tug:힘이 더 세요')], ask: ['누가', '누구보다', '어때요'], sc: (a, b, v) => `${v === 'tall' ? 'meadow' : 'park'} ${v} ${a},${b}` },
  cards: lines(`
토끼는|거북이보다|훨씬|빨라요 / 거북이보다 토끼는 훨씬 빨라요 = meadow race rabbit,e:turtle
수박은|귤보다|훨씬|무거워요 / 귤보다 수박은 훨씬 무거워요 = park seesaw e:watermelon,e:tangerine
생쥐는|고양이보다|몸집이|작아요 / 고양이보다 생쥐는 몸집이 작아요 / 생쥐는 몸집이 고양이보다 작아요 = room stand mouse w=0.5 && stand cat w=1.05
제이가|새처럼|두_팔을|흔들어요 / 새처럼 제이가 두 팔을 흔들어요 / 제이가 두 팔을 새처럼 흔들어요 = meadow flap jay o=bird
보름달은|공처럼|둥글어요 / 공처럼 보름달은 둥글어요 = nightx pair o=full-moon,soccer-ball k=2.6,1.7
세_마리|가운데|곰이|가장|커요 / 곰이 세 마리 가운데 가장 커요 = forest trio mouse,rabbit,bear
토끼가|곰보다|당근이|두_개|더_많아요 / 곰보다 토끼가 당근이 두 개 더 많아요 / 토끼가 당근이 곰보다 두 개 더 많아요 = garden cnt rabbit o=carrot n=5 && cnt bear o=carrot n=3
두|풍선은|크기가|똑같아요 = park pair o=balloon,balloon`),
  josa: lines(`
코끼리{가/이} 토끼{보다/에게} 커요 = meadow stand e:elephant w=1.3 && stand rabbit w=0.55
거북이{가/이} 토끼{보다/에서} 느려요 = meadow race rabbit,e:turtle
제이{가/이} 개구리{처럼/를} 폴짝 뛰어요 = pond jump jay && jump frog
아기{가/이} 꽃{처럼/을} 예뻐요 = garden laugh e:baby ex=tulip@110@1.8,hibiscus@300@1.8
사자{가/이} 생쥐{보다/를} 힘{이/가} 세요 = park tug lion,mouse
수박{이/가} 사과{보다/에게} 무거워요 = park seesaw e:watermelon,e:red-apple
기린{은/는} 목{이/가} 길고 하마{는/은} 입{이/가} 커요 = meadow stand e:giraffe w=1.35 x=120 && stand e:hippopotamus w=1.1 x=290
곰{이/가} 바위{처럼/를} 가만히 앉아 있어요 = forest sit bear ex=rock@318@2.2`) },
/* ---------------- 시리우스: 차례와 때 ---------------- */
{ th: '먼저, 그다음에', sub: '길고 재미있는 낱말',
  words: W(`
스파게티|spaghetti|스파게티를 포크로 돌돌 말아요.
샌드위치|sandwich|샌드위치는 빵 사이에 재료를 넣어 만들어요.
초콜릿|chocolate-bar|초콜릿은 카카오로 만들어요.
브로콜리|broccoli|브로콜리는 작은 나무처럼 생겼어요.
파인애플|pineapple|파인애플은 껍질이 까칠까칠해요.
엘리베이터|elevator|엘리베이터를 타고 위로 올라가요.
컴퓨터|laptop|컴퓨터로 글도 쓰고 그림도 그려요.
마이크|microphone|마이크를 잡고 노래해요.
크레용|crayon|크레용으로 알록달록 색칠해요.
스케이트|ice-skate|스케이트를 신고 얼음 위를 달려요.
스노보드|snowboarder|스노보드를 타고 눈 위를 내려와요.
배드민턴|badminton|배드민턴은 채로 셔틀콕을 치는 운동이에요.
색소폰|saxophone|색소폰은 입으로 불어서 소리를 내요.
아코디언|accordion|아코디언은 접었다 폈다 하면서 소리를 내요.
오토바이|motorcycle|오토바이를 탈 때는 헬멧을 써요.
헤드폰|headphone|헤드폰을 쓰고 음악을 들어요.`),
  play: { slots: [S('jay', 'pig', 'cat', 'monkey'), C('eat:밥을 먹고 나서', 'wash:손을 씻고 나서', 'dance:춤을 추고 나서'), C('read:책을 읽어요', 'strum:기타를 쳐요', 'sleep:낮잠을 자요', 'drink:우유를 마셔요')], ask: ['누가', '먼저', '그다음에'], sc: (a, v, w) => `${{ eat: `kitchen eat ${a} o=cooked-rice`, wash: `bath handwash ${a}`, dance: `stage dance ${a}` }[v]} => ${{ read: `room read ${a}`, strum: `stage strum ${a}`, sleep: `meadow sleep ${a}`, drink: `kitchen drink ${a} o=glass-of-milk` }[w]}` },
  cards: lines(`
손을|씻고|나서|밥을|먹어요 = bath handwash jay => kitchen eat jay o=cooked-rice
잠을|자기|전에|책을|읽어요 = night read bear => night sleep bear
비가|그친|뒤에|무지개가|떴어요 = rain calm => rbow calm
먼저|이를|닦고|그다음에|잠을|자요 = bath brush cat => night sleep cat
토끼가|노래하면서|춤을|춰요 / 노래하면서 토끼가 춤을 춰요 = stage singdance rabbit
제이가|음악을|들으면서|그림을|그려요 / 음악을 들으면서 제이가 그림을 그려요 = room draw jay o=rainbow f=note h=headphone
해가|지면|별이|떠요 = dusk sunset => night stars n=3 k=0.9 g=58
봄이|오면|꽃이|피어요 = snow snowing => garden bloom g=0.9`),
  josa: lines(`
제이가 하나{부터/에게} 열{까지/처럼} 세어요 = room has jay o=star n=10
제이{가/이} 집{에서:2/을} 학교{까지/를} 걸어가요 = meadow trip jay o=house,school
아침{에:2/을} 해{가/이} 떠요 = hills sunrise
밤{에:2/을} 별{이/가} 반짝여요 = night stars n=5
밥{을/를} 먹고 나서 이{를/을} 닦아요 = kitchen eat pig o=cooked-rice => bath brush pig
춤{을/를} 추고 나서 물{을/를} 마셔요 = stage dance monkey => room drink monkey o=water
겨울{이/가} 가고 봄{이/가} 왔어요 = snow snowing => garden bloom g=0.9
제이가 학교{에서:2/를} 집{으로/로} 돌아와요 = meadow trip jay o=school,house`) },
/* ---------------- 직녀별: 높임말 ---------------- */
{ th: '높임말', sub: '사람과 하는 일',
  words: W(`
할머니|old-woman|할머니는 아빠나 엄마의 어머니예요.
선생님|teacher|선생님께서 글을 가르쳐 주세요.
의사|health-worker|의사는 아픈 사람을 치료해요.
요리사|cook|요리사는 맛있는 음식을 만들어요.
소방관|firefighter|소방관은 불을 끄고 사람을 구해요.
경찰관|police-officer|경찰관은 우리를 안전하게 지켜 줘요.
과학자|scientist|과학자는 실험을 해서 궁금한 것을 알아내요.
화가|artist|화가는 그림을 그려요.
가수|singer|가수는 무대에서 노래해요.
농부|farmer|농부는 논과 밭에서 곡식과 채소를 길러요.
조종사|pilot|조종사는 비행기를 조종해요.
판사|judge|판사는 법에 따라 재판을 해요.
정비사|mechanic|정비사는 고장 난 자동차를 고쳐요.
탐정|detective|탐정은 돋보기로 단서를 찾아요.
공주|princess|공주는 임금님의 딸이에요.
회사원|office-worker|회사원은 회사에서 일해요.`),
  play: { slots: [C('gran:할머니께서', 'gramp:할아버지께서', 'teach:선생님께서', 'king:임금님께서'), C('room:방에서', 'garden:꽃밭에서', 'park:공원에서'), C('read:책을 읽으세요', 'sing:노래를 부르세요', 'dance:춤을 추세요', 'drink:차를 드세요')], ask: ['누가', '어디에서', '무엇을 하세요'], sc: (a, p, v) => `${p} ${v} ${a}${v === 'drink' ? ' o=teacup-without-handle' : ''}` },
  cards: lines(`
*할머니께서|방에서|주무세요 = room sleep gran
할아버지께서|안경을|쓰고|책을|읽으세요 / 안경을 쓰고 할아버지께서 책을 읽으세요 = room read gramp gl=1
*제이가|할머니께|꽃을|드려요 = garden give jay,gran o=tulip
*제니가|선생님께|공손하게|인사해요 = school bow jenny,teach
*의사_선생님께서|곰에게|반창고를|붙여_주세요 = hospital treat doc,bear
임금님께서|왕관을|쓰고|춤을|추세요 / 왕관을 쓰고 임금님께서 춤을 추세요 = stage dance king
*할아버지께서|화분에|물을|주세요 = room water gramp
*할머니께서|부엌에서|케이크를|만드세요 = kitchen bake gran`),
  josa: lines(`
할머니{께서/에게} 노래{를/을} 부르세요 = stage sing gran
제이{가/이} 할아버지{께/를} 선물{을/를} 드려요 = party give jay,gramp o=wrapped-gift
선생님{께서/에게} 책{을/를} 읽으세요 = room read teach
임금님{께서/을} 손{을/를} 흔드세요 = stage wave king
제니{가/이} 할머니{께/에서} 인사해요 = home bow jenny,gran
할아버지{께서/를} 차{를/을} 드세요 = room drink gramp o=teacup-without-handle
할머니{께서/에} 제이{에게/를} 사과{를/을} 주세요 = kitchen give gran,jay o=red-apple
의사 선생님{께서/으로} 곰{을/를} 치료하세요 = hospital treat doc,bear`) },
/* ---------------- 북극성: 묻고 대답하기 ---------------- */
{ th: '묻고 대답해요', sub: '두 낱말이 만난 낱말',
  words: W(`
비눗방울|bubbles|비눗방울이 둥둥 떠다녀요.
꿀단지|honey-pot|꿀단지에 달콤한 꿀이 가득해요.
모래시계|hourglass-not-done|모래시계를 뒤집으면 모래가 아래로 떨어져요.
신호등|vertical-traffic-light|차는 신호등을 보고 멈추거나 가요.
운동화|running-shoe|운동화를 신고 힘껏 달려요.
털장갑|gloves|털장갑을 끼면 손이 따뜻해요.
도시락|bento-box|소풍 갈 때 도시락을 싸 가요.
주먹밥|rice-ball|주먹밥에 까만 김을 붙였어요.
눈썰매|sled|눈썰매를 타고 언덕을 내려가요.
보름달|full-moon|보름달은 아주 둥글어요.
우체통|postbox|편지를 우체통에 넣어요.
손전등|flashlight|어두울 때 손전등을 켜요.
온도계|thermometer|온도계로 얼마나 더운지 재요.
손목시계|watch|손목시계는 손목에 차요.
나침반|compass|나침반 바늘은 북쪽을 가리켜요.
자물쇠|locked|자물쇠는 열쇠로 열어요.`),
  play: { slots: [C('box:상자 안에는', 'tent:텐트 안에는', 'basket:바구니 안에는', 'car:자동차 안에는'), C('a:누가 있을까요?', 'b:누가 숨었을까요?'), C('rabbit:바로 토끼예요', 'bear:바로 곰이에요', 'cat:바로 고양이예요', 'jenny:바로 제니예요')], ask: ['어디에는', '묻는 말', '대답'], sc: (o, q, a) => `${{ box: 'room', tent: 'forest', basket: 'room', car: 'park' }[o]} at ${a} o=${o} p=in` },
  cards: lines(`
밤하늘에서|반짝이는|것은|무엇일까요?|별이에요 = night stars n=5
누가|북을|치나요?|곰이|쳐요 / 북을 누가 치나요? 곰이 쳐요 = stage drum bear
고양이는|어디에|있나요?|상자_안에|있어요 = room at cat o=box p=in
제이는|무엇을|먹나요?|딸기를|먹어요 = garden eat jay o=strawberry
“공놀이|하자!”|하고|제이가|말해요 / 제이가 “공놀이 하자!” 하고 말해요 = park tell jay,rabbit o=soccer-ball
“생일|축하해!”|하고|곰이|노래해요 / 곰이 “생일 축하해!” 하고 노래해요 = party sing bear ex=birthday-cake@338@2.4
왜|우산을|쓰나요?|비가|오니까요 / 우산을 왜 쓰나요? 비가 오니까요 = rain umbrella cat
하늘에|풍선이|몇_개|있나요?|세_개|있어요 / 풍선이 하늘에 몇 개 있나요? 세 개 있어요 = blue stars n=3 o=balloon k=1.5`),
  josa: lines(`
이것은 사과{예요/이에요} = kitchen thing o=red-apple
저것은 로켓{이에요/예요} = space goto e:rocket
곰{아/야}, 이제 일어나! = dawn sleep bear && wave jay
제니{야/아}, 같이 춤추자! = stage dance jay,jenny
토끼{야/아}, 이 당근{을/를} 받아! = garden give jay,rabbit o=carrot
목이 긴 동물은 무엇일까요? 기린{이에요/예요} = meadow stand e:giraffe w=1.3
누가 재판을 하나요? 판사{예요/이에요} = room stand e:judge w=1.4
누가 문 옆{에/을} 있나요? 여우{예요/이에요} = room at fox o=door p=beside`) },
/* ---------------- 안드로메다은하: 짧은 이야기 ---------------- */
{ th: '짧은 이야기', sub: '과학과 자연 낱말',
  words: W(`
화산|volcano|화산에서 뜨거운 용암이 흘러나와요.
회오리바람|tornado|회오리바람은 빙글빙글 돌면서 불어요.
사막|desert|사막에는 비가 아주 조금만 와요.
자석|magnet|자석은 쇠못을 끌어당겨요.
건전지|battery|건전지를 넣으면 장난감이 움직여요.
원자|atom-symbol|세상의 물건은 아주 작은 원자로 이루어져 있어요.
세균|microbe|세균은 아주 작아서 현미경으로 봐요.
유전자|dna|유전자에는 몸을 만드는 정보가 들어 있어요.
두뇌|brain|두뇌는 생각하고 기억하는 일을 해요.
심장|anatomical-heart|심장은 쿵쿵 뛰면서 온몸으로 피를 보내요.
허파|lungs|숨을 들이마시면 허파가 부풀어요.
산호|coral|산호는 식물처럼 보이지만 동물이에요.
해파리|jellyfish|해파리 몸은 거의 다 물이에요.
애벌레|bug|나비 애벌레가 자라면 나비가 돼요.
무당벌레|lady-beetle|이 무당벌레는 등에 까만 점이 있어요.
귀뚜라미|cricket|귀뚜라미는 날개를 비벼서 소리를 내요.`),
  play: { slots: [C('rbow:비가 그쳤어요.', 'dawn:아침이 됐어요.', 'snow:눈이 왔어요.', 'garden:봄이 왔어요.'), C('jay:그래서 제이는', 'bear:그래서 곰은', 'rabbit:그래서 토끼는', 'dog:그래서 강아지는'), C('jump:밖에서 뛰어요', 'sing:신나게 노래해요', 'dance:즐겁게 춤춰요')], ask: ['무슨 일이', '그래서 누가', '무엇을 해요'], sc: (p, a, v) => `${{ rbow: 'rbow calm', dawn: 'hills sunrise x=272', snow: 'snow snowing', garden: 'garden bloom g=0.9' }[p]} => ${p} ${v} ${a}` },
  cards: lines(`
비가|와요.|그래서|개구리는|우산을|써요 = rain calm => rain umbrella frog
토끼는|빨라요.|하지만|거북이는|느려요 = meadow race rabbit,e:turtle
씨앗을|심었어요.|며칠_뒤에|싹이|돋았어요 = garden plant jay => garden sprout
곰은|배가|고파요.|그래서|꿀을|먹어요 = forest wish bear o=honey-pot w=0.62 => forest eat bear o=honey-pot
제이가|공을|던져요.|그러면|제니가|받아요 = park catch jay,jenny o=soccer-ball
외계인이|지구에|왔어요.|그리고|제이와|친구가|됐어요 = space land alien d=globe-showing-asia-australia => meadow dance alien,jay w=0.8
애벌레가|번데기가|됐어요.|그다음에|나비가|됐어요 = garden pupa => garden fly e:butterfly w=0.85
로켓이|날아올랐어요.|드디어|달에|도착했어요 = meadow launch => moon landed`),
  josa: lines(`
비가 와요. {그래서/하지만} 토끼{는/은} 우산{을/를} 써요 = rain umbrella rabbit
곰은 커요. {하지만/그래서} 생쥐{는/은} 작아요 = forest stand bear w=1.05 && stand mouse w=0.5
날이 더워요. {그래서/하지만} 돼지{가/이} 부채질{을/를} 해요 = sunny fan pig m=hot
사자는 웃어요. {하지만/왜냐하면} 고양이{는/은} 울어요 = meadow laugh lion && cry cat
제이가 웃어요. {왜냐하면/하지만} 선물{을/를} 받았기 때문이에요 = party laugh jay ex=wrapped-gift@326@2
이를 닦아요. {그리고/왜냐하면} 잠{을/를} 자요 = bath brush dog => night sleep dog
봄이 왔어요. {그래서/하지만} 꽃{이/가} 피었어요 = garden bloom
해가 졌어요. {그리고/왜냐하면} 별{이/가} 떴어요 = dusk sunset => night stars n=3 k=0.9 g=58`) },
];

/* ---------------- 영어 ---------------- */
const VG = { 'is clapping': 'clap', 'is sleeping': 'sleep', 'is jumping': 'jump', 'is dancing': 'dance', 'is singing': 'sing' };
const WHY = { 'is happy': ['because it has a toy', 'because it has a pie'], 'is wet': ['because it is raining'], 'is hot': ['because it is sunny'], 'is cold': ['because it is snowing'] };
const EN = [
/* Pluto: and */
{ th: 'bl, cl, fl, gl, pl, sl', sub: 'flag, clap, plant', key: 'bl cl fl gl pl sl',
  words: W(`
flag|triangular-flag|The flag is red.
clap|clapping-hands|Clap your hands!
clip|paperclip|The clip holds my papers.
plus|plus|Two plus two is four.
plant|potted-plant|The plant needs water.
black|black-circle|The circle is black.
blue|blue-circle|This circle is blue.
flute|flute|I can play the flute.
flame|fire|The flame is hot.
flash|camera-with-flash|The camera has a bright flash.
glove|gloves|The glove is purple.
glasses|glasses|I wear glasses to read.
sleep|person-in-bed|I sleep at night.
sloth|sloth|The sloth is very slow.
flip-flop|thong-sandal|I wear flip-flops at the beach.
flamingo|flamingo|The flamingo is pink.`),
  ladder: { steps: [{ o: ['dog', 'cat', 'pig'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['is clapping', 'is sleeping', 'is jumping'], t: 'the {0} {2}' }, { o: ['and the frog is singing', 'and the bear is dancing'], t: 'The {0} {2}, {3}.' }], sc: (n, a, v, w) => (w ? `meadow ${VG[v]} ${n} && ${w === 'and the frog is singing' ? 'sing frog' : 'dance bear'}` : `meadow ${v ? VG[v] : 'stand'} ${n}`) },
  play: { slots: [C('lion:The lion', 'frog:The frog', 'jay:Jay'), C('clap:is clapping,', 'sleep:is sleeping,', 'flute:is playing the flute,'), C('cat:and the cat', 'bear:and the bear', 'monkey:and the monkey'), C('dance:is dancing.', 'sing:is singing.')], ask: ['누가', '무엇을 하고 있어요', '그리고 누가', '무엇을 하고 있어요'], sc: (a, v, b, w) => `meadow ${v} ${a} && ${w} ${b}` },
  cards: lines(`
The_frog is clapping, and the_fox is dancing. = meadow clap frog && dance fox
Jay is playing the_flute, and the_dog is sleeping. = room flute jay && sleep dog
The_lion is laughing, and the_mouse is crying. = meadow laugh lion && cry mouse
The_cat has glasses and a hat. = room stand cat gl=1 h=top-hat
Jay is holding a red flag. = park hold jay o=triangular-flag
The_plane is flying above the clouds. = cloud goto e:small-airplane
The_sloth is hanging from the tree. = tree hang e:sloth
Mom and Dad are clapping. / Dad and Mom are clapping. = stage clap mom && clap dad`) },
/* Haumea: 꾸미는 말 둘 */
{ th: 'br, cr, dr, fr, gr, pr, tr', sub: 'crab, bread, dragon', key: 'br cr dr fr gr pr tr',
  words: W(`
crab|crab|The crab has two big claws.
brick|brick|The brick is hard.
dress|dress|The dress is blue.
grin|grinning-face|A grin is a big smile.
drop|droplet|It is a drop of water.
trash|wastebasket|Put the trash in here.
bread|bread|The bread smells good.
grapes|grapes|The grapes are sweet.
broom|broom|I sweep with a broom.
frame|framed-picture|The picture is in a frame.
bridge|bridge-at-night|The bridge is long.
tram|tram-car|The tram runs on tracks.
shrimp|shrimp|Shrimp live in water.
crayon|crayon|I draw with a crayon.
dragon|dragon|The dragon is green.
trumpet|trumpet|I can play the trumpet.`),
  ladder: { steps: [{ o: ['crab', 'dragon', 'frog'], t: '{0}' }, { o: ['a big', 'a tiny'], t: '{1} {0}' }, { o: ['red', 'blue'], t: '{1} {2} {0}' }, { o: ['I see', 'I am drawing'], t: '{3} {1} {2} {0}.' }], sc: (n, z, c, i) => (i === 'I am drawing' ? `room draw jay o=${n} oc=${c} z2=${z === 'a big' ? 'big' : 'small'}` : `${n === 'crab' ? 'beach' : 'hills'} stand ${n === 'frog' ? n : 'e:' + n} ${z ? (z === 'a big' ? 'z=big' : 'z=small') : ''} ${c ? 'c=' + c : ''}`) },
  play: { slots: [C('z=big:The big', 'z=small:The little'), C('c=green:green', 'c=blue:blue', 'c=red:red'), T(['frog', 'frog'], ['bear', 'bear'], ['e:dragon', 'dragon']), C('laugh:is grinning.', 'dance:is dancing.', 'jump:is jumping.')], ask: ['어떤 크기', '어떤 색', '누가', '무엇을 하고 있어요'], sc: (z, k, a, v) => `hills ${v} ${a} ${z} ${k}` },
  cards: lines(`
The big green dragon is grinning. = hills laugh e:dragon z=big
The little red crab is on the beach. = beach stand e:crab z=small
The_frog has a pretty green dress. = room lift frog o=greendress k=1.9
Mom has some fresh bread. = kitchen lift mom o=bread f=steam
The_pig is sweeping with a brown broom. = room sweep pig
The_tram is crossing the bridge. = bridge goto e:tram-car
The brown bear is eating grapes. = forest eat bear o=grapes
Jay is playing a shiny trumpet. = stage trumpet jay`) },
/* Makemake: but */
{ th: 'st, sw, sk, sp, nd, mp', sub: 'stop, swan, camp', key: 'st sw sk sp nd mp',
  words: W(`
stop|stop-sign|Stop at the red sign.
swan|swan|The swan is white.
skunk|skunk|The skunk is black and white.
squid|squid|The squid lives in the sea.
sponge|sponge|I clean with a sponge.
skate|ice-skate|I skate on the ice.
ski|skis|I ski in the snow.
scooter|kick-scooter|I ride my scooter in the park.
strong|flexed-biceps|I am strong!
stand|person-standing|Stand up, please.
mask|face-with-medical-mask|He has a mask on.
ghost|ghost|The ghost says boo!
camp|camping|We camp in the forest.
golf|flag-in-hole|My dad plays golf.
melt|melting-face|It is so hot I could melt!
vest|safety-vest|I wear a safety vest.`),
  ladder: { steps: [{ o: ['bear', 'tiger', 'fox'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['is jumping', 'is dancing', 'is singing'], t: 'the {0} {2}' }, { o: ['but the mouse is not', 'but the dog is not'], t: 'The {0} {2}, {3}.' }], sc: (n, a, v, w) => (w ? `park ${VG[v]} ${n} && sit ${w === 'but the mouse is not' ? 'mouse' : 'dog'}` : `park ${v ? VG[v] : 'stand'} ${n}`) },
  play: { slots: [C('lion:The lion', 'dog:The dog', 'jay:Jay'), C('jump:is jumping,', 'dance:is dancing,', 'read:is reading,'), C('frog:but the frog', 'cat:but the cat', 'panda:but the panda'), C('sleep:is sleeping.', 'cry:is crying.')], ask: ['누가', '무엇을 하고 있어요', '하지만 누가', '무엇을 하고 있어요'], sc: (a, v, b, w) => `park ${v} ${a} && ${w} ${b}` },
  cards: lines(`
The_dog is wet, but the_cat is dry. = rain stand dog m=wet && umbrella cat
Jay is skating, but Jenny is skiing. = snow skate jay && ski jenny
The tent is big, but the ant is small. = forest stand e:tent w=1.5 x=130 && stand e:ant w=0.4
The_bear is standing, but the_fox is sitting. = park stand bear && sit fox
The_skunk is standing behind the rock. = forest at e:skunk o=rock p=behind
We are camping in the forest. = forest camp jay,jenny
The_squid is swimming in the sea. = under swim e:squid
Dad is playing golf in the_park. = park golf dad`) },
/* Eris: 어디에 */
{ th: 'ar, or', sub: 'star, shark, horse', key: 'ar or',
  words: W(`
star|star|The star is bright.
car|automobile|The car is red.
jar|jar|The jar has a lid.
shark|shark|The shark has sharp teeth.
horn|postal-horn|I can blow the horn.
horse|horse|The horse is brown.
storm|cloud-with-lightning-and-rain|A storm is coming.
cart|shopping-cart|We push the cart at the store.
guitar|guitar|I play the guitar.
garlic|garlic|Garlic has a strong smell.
scarf|scarf|My scarf is soft.
yarn|yarn|Cats like to play with yarn.
shorts|shorts|I wear shorts in summer.
orange|tangerine|The orange is round.
corn|ear-of-corn|The corn is yellow.
alarm|alarm-clock|The alarm wakes me up.`),
  ladder: { steps: [{ o: ['horse', 'pig', 'dog'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['next to the car', 'behind the car', 'in front of the car'], t: 'the {0} {2}' }, { o: ['Look at', 'I like'], t: (p) => `${p[3]} the ${p[0]} ${p[2]}${p[3] === 'Look at' ? '!' : '.'}` }], sc: (n, a, p, i) => { const k = n === 'horse' ? 'e:horse' : n; return p ? `park at ${k} o=car p=${{ 'next to the car': 'beside', 'behind the car': 'behind', 'in front of the car': 'front' }[p]}${i === 'Look at' ? ' f=spark' : i ? ' lv=1' : ''}` : `park stand ${k}`; } },
  play: { slots: [T(['e:horse', 'The horse'], ['dog', 'The dog'], ['bear', 'The bear'], ['jay', 'Jay']), C('beside:is next to', 'behind:is behind', 'front:is in front of'), C('car:the car.', 'truck:the truck.', 'tent:the tent.', 'box:the box.')], ask: ['누가', '어디에 있어요', '무엇'], sc: (a, p, o) => `park at ${a} o=${o} p=${p}` },
  cards: lines(`
The star is over the car. = night at e:star o=car p=over
The dog is in_front_of the car. = park at dog o=car p=front
The horse is next_to the tent. = forest at e:horse o=tent p=beside
The cat is between the car and the box. = park between cat o=car,box
The shark is under the boat. = sea at e:shark o=sailboat p=under
Jay is playing the_guitar by the_tent. = forest strum jay ex=tent@92@3
The_cat is rolling a ball of yarn. = room roll cat o=yarn
The horse is out in the storm. = storm walk e:horse`) },
/* Sirius: -er than */
{ th: 'er, ir, ur', sub: 'bird, turtle, tiger', key: 'er ir ur',
  words: W(`
bird|bird|The bird can sing.
shirt|t-shirt|The shirt is green.
girl|girl|The girl is my friend.
nurse|health-worker|The nurse helps sick people.
purse|purse|The purse is pink.
surf|person-surfing|I want to surf on the waves.
turtle|turtle|The turtle has a hard shell.
hammer|hammer|I hit the nail with a hammer.
tiger|tiger|The tiger has stripes.
spider|spider|The spider has eight legs.
burger|hamburger|The burger is yummy.
butter|butter|I put butter on my bread.
ladder|ladder|I climb up the ladder.
letter|envelope|I got a letter!
finger|backhand-index-pointing-up|This is one finger.
hamster|hamster|The hamster has round ears.`),
  ladder: { steps: [{ o: ['tiger', 'horse', 'bear'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['is bigger', 'is taller', 'is faster'], t: 'the {0} {2}' }, { o: ['than the hamster', 'than the turtle'], t: 'The {0} {2} {3}.' }], sc: (n, a, v, w) => { const k = n === 'horse' ? 'e:horse' : n, b = w === 'than the turtle' ? 'e:turtle' : 'hamster'; return !v ? `meadow stand ${k}` : { 'is bigger': `meadow stand ${k} w=1.2 && stand ${b} w=0.45`, 'is taller': `meadow tall ${k},${b}`, 'is faster': `meadow race ${k},${b}` }[v]; } },
  play: { slots: [T(['e:elephant', 'The elephant'], ['e:horse', 'The horse'], ['tiger', 'The tiger'], ['lion', 'The lion']), C('big:is bigger than', 'tall:is taller than', 'tug:is stronger than', 'race:is faster than'), T(['e:turtle', 'the turtle.'], ['hamster', 'the hamster.'], ['mouse', 'the mouse.'])], ask: ['누가', '어때요', '누구보다'], sc: (a, v, b) => (v === 'big' ? `meadow stand ${a} w=1.2 && stand ${b} w=0.45` : `${v === 'tug' ? 'park' : 'meadow'} ${v} ${a},${b}`) },
  cards: lines(`
The tiger is bigger than the hamster. = forest stand tiger w=1.15 && stand hamster w=0.45
The turtle is slower than the rabbit. = meadow race rabbit,e:turtle
The ladder is taller than Jay. = garden stand e:ladder w=1.7 x=120 && stand jay w=0.8
The burger is bigger than the butter. = kitchen pair o=hamburger,butter k=3,1.1
The spider is smaller than the bird. = garden stand e:bird w=1.1 && stand e:spider w=0.32
The_bear has more letters than the_cat. = room cnt bear o=envelope n=5 && cnt cat o=envelope n=2
Dad is stronger than the monkey. = park tug dad,monkey
The watermelon is heavier than the orange. = park seesaw e:watermelon,e:tangerine`) },
/* Vega: 묻고 대답하기 */
{ th: 'ow, ou', sub: 'cow, house, cloud', key: 'ow ou',
  words: W(`
cow|cow|The cow gives us milk.
owl|owl|The owl can see at night.
crown|crown|The crown is gold.
clown|clown-face|The clown is funny.
cloud|cloud|The cloud is white.
house|house|The house has a red roof.
mouse|mouse|The mouse has a long tail.
mouth|mouth|I eat with my mouth.
window|window|I look out the window.
flower|hibiscus|The flower is pink.
shower|shower|I take a shower.
couch|couch-and-lamp|I sit on the couch.
tower|tokyo-tower|The tower is tall.
mountain|snow-capped-mountain|The mountain has snow on top.
snow|snowflake|Snow is cold.
arrow|right-arrow|The arrow points right.`),
  ladder: { steps: [{ o: ['mouse', 'cow', 'owl'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['Where is'], t: 'Where is the {0}?' }, { o: ['It is in the box.', 'It is on the bed.', 'It is behind the door.'], t: 'Where is the {0}? {3}' }], sc: (n, a, w, p) => { const k = n === 'mouse' ? n : 'e:' + n; return p ? `room at ${k} ${{ 'It is in the box.': 'o=box p=in', 'It is on the bed.': 'o=bed p=on', 'It is behind the door.': 'o=door p=behind' }[p]}` : w ? `room ponder jay o=${n}` : `room stand ${k}`; } },
  play: { slots: [T(['e:cow', 'Where is the cow?'], ['e:owl', 'Where is the owl?'], ['mouse', 'Where is the mouse?'], ['dog', 'Where is the dog?']), C('in:It is in', 'on:It is on', 'behind:It is behind'), C('box:the box.', 'car:the car.', 'basket:the basket.', 'tub:the tub.')], ask: ['묻는 말', '대답', '무엇'], sc: (a, p, o) => `${o === 'car' ? 'park' : o === 'tub' ? 'bath' : 'room'} at ${a} o=${o} p=${p}` },
  cards: lines(`
Where is the_owl? It is on the_house. = meadow at e:owl o=house p=on
What is the_cow eating? It is eating a_flower. = meadow munch e:cow o=tulip
Who has a_crown? The_mouse has a_crown. = room stand mouse h=crown
Is the_clown sad? No, the_clown is happy. = stage laugh e:clown-face
How_many clouds are_there? There_are three clouds. = blue stars n=3 o=cloud k=1.6
Where are_you going? I_am going_to the_mountain. = hills walk jay
What is in the_box? A_mouse is in the_box. = room at mouse o=box p=in
Can the owl fly? Yes, it can. = night fly e:owl`) },
/* Polaris: because, so */
{ th: 'igh, y, ie, oy, oi, ai', sub: 'night, fly, coin', key: 'igh y ie oy oi ai',
  words: W(`
night|night-with-stars|I see stars at night.
light|light-bulb|Turn on the light.
right|right-arrow|Turn right here.
fly|fly|The fly has wings.
cry|loudly-crying-face|Please do not cry.
boy|boy|The boy is kind.
toy|teddy-bear|This is my favorite toy.
coin|coin|I have one gold coin.
point|backhand-index-pointing-up|I point up at the sky.
pie|pie|The pie is round.
tie|necktie|He has a tie on.
fries|french-fries|The fries are hot.
mail|open-mailbox-with-raised-flag|You have mail!
paint|artist-palette|I paint with many colors.
oil|oil-drum|There is oil in the drum.
spy|detective|I spy with my little eye.`),
  ladder: { steps: [{ o: ['bear', 'cat', 'dog'], t: '{0}' }, { o: ['the'], t: 'the {0}' }, { o: ['is happy', 'is wet', 'is hot', 'is cold'], t: 'the {0} {2}' }, { o: (p) => WHY[p[2]], t: 'The {0} {2} {3}.' }], sc: (n, a, v, w) => (!v ? `meadow stand ${n}` : w === 'because it has a toy' ? `room hug ${n} o=teddy-bear` : w === 'because it has a pie' ? `kitchen lift ${n} o=pie` : w ? { 'is wet': `rain stand ${n} m=wet`, 'is hot': `sunny stand ${n} m=hot`, 'is cold': `snow shiver ${n} ex=flakes` }[v] : { 'is happy': `meadow laugh ${n}`, 'is wet': `meadow stand ${n} m=wet`, 'is hot': `meadow stand ${n} m=hot`, 'is cold': `snow shiver ${n}` }[v]) },
  play: { slots: [C('jay:Jay', 'frog:The frog', 'bear:The bear', 'dog:The dog'), C('laugh:is happy because', 'dance:is dancing because', 'sing:is singing because'), C('sunny:it is sunny.', 'snow:it is snowing.', 'rain:it is raining.', 'party:it is party time.')], ask: ['누가', '무엇을 하고 있어요', '왜'], sc: (a, v, r) => `${r} ${v} ${a}${r === 'snow' ? ' ex=flakes' : r === 'party' ? ' ex=birthday-cake@338@2.4' : ''}` },
  cards: lines(`
The_cat is crying because the_pie is gone. = kitchen cry cat ex=fork-and-knife-with-plate@318@1.9
It is night, so the_dog is sleeping. = night sleep dog
The_pig has a_scarf because it is cold. = snow scarf pig
It is raining, so I have an_umbrella. = rain umbrella jay
The_light is on, so the_room is bright. = room lamp
The_fly is flying by the fries. = kitchen fly e:fly ex=french-fries@200@2
We are playing with a_toy because it_is fun. = room toy jay,jenny o=teddy-bear
Mom is buying a pie at the shop. = shop hold mom o=pie`) },
/* Andromeda: was -> now */
{ th: 'big long words', sub: 'rainbow, dinosaur, volcano', key: 'long words',
  words: W(`
rainbow|rainbow|The rainbow has many colors.
sunflower|sunflower|The sunflower looks like the sun.
cupcake|cupcake|The cupcake is sweet.
basketball|basketball|We play basketball together.
butterfly|butterfly|A caterpillar turns into a butterfly.
snowman|snowman|The snowman is made of snow.
watermelon|watermelon|The watermelon is red inside.
pancakes|pancakes|I like pancakes for breakfast.
astronaut|astronaut|An astronaut goes to space.
dinosaur|sauropod|The dinosaur has a long neck.
penguin|penguin|A penguin cannot fly, but it can swim.
octopus|octopus|An octopus has eight arms.
umbrella|umbrella|I open my umbrella in the rain.
robot|robot|The robot can talk.
volcano|volcano|Hot lava comes out of the volcano.
helicopter|helicopter|A helicopter can fly straight up.`),
  ladder: { steps: [{ o: ['robot', 'penguin', 'dinosaur'], t: '{0}' }, { o: ['a'], t: 'a {0}' }, { o: ['and a snowman', 'and a butterfly'], t: 'a {0} {2}' }, { o: ['are dancing', 'are jumping'], t: 'A {0} {2} {3}.' }], sc: (n, a, b, v) => { const k = { robot: 'e:robot', penguin: 'e:penguin', dinosaur: 'e:sauropod' }[n], m = v ? { 'are dancing': 'dance', 'are jumping': 'jump' }[v] : 'stand', bg = v ? 'party' : 'meadow'; return b ? `${bg} ${m} ${k} && ${m} ${b === 'and a snowman' ? 'e:snowman-without-snow' : 'e:butterfly'}` : `${bg} ${m} ${k}`; } },
  play: { slots: [T(['e:robot', 'The robot was'], ['e:penguin', 'The penguin was'], ['dino', 'The dinosaur was'], ['bear', 'The bear was']), C('sad:sad.', 'wet:wet.', 'sleepy:sleepy.'), C('dance:Now it is dancing.', 'laugh:Now it is laughing.', 'sing:Now it is singing.', 'jump:Now it is jumping.')], ask: ['누가', '아까는', '지금은'], sc: (a, p, v) => `${{ sad: `room stand ${a} m=sad`, wet: `rain stand ${a} m=wet`, sleepy: `night doze ${a}` }[p]} => ${{ dance: 'stage', laugh: 'meadow', sing: 'stage', jump: 'park' }[v]} ${v} ${a}` },
  cards: lines(`
The_egg was small. Now it is a_big dinosaur. = forest egg => forest stand dino z=big
It was a_caterpillar. Now it is a_butterfly. = garden crawl e:bug w=0.7 => garden fly e:butterfly w=0.85
The astronaut is jumping on the moon. = moon jump e:astronaut
The_penguin and the_octopus are swimming together. = under swim e:penguin && swim e:octopus
The_robot has an_umbrella in the rain. = rain umbrella e:robot
The_helicopter is flying near the volcano. = volc goto e:helicopter
First, the_bear makes a_cake. Then it eats the_cake. = kitchen bake bear w=0.72 x=228 => party eat bear o=birthday-cake
After the rain, there is a rainbow. = rain calm => rbow calm`) },
];
const G = {
  far: '태양계 행성을 모두 탐험했어요! 이제 더 먼 우주로 떠나 봐요!', place: '이곳도 모두 탐험했어요! 다음 곳이 열렸어요!', mathHint2: '큰 수를 나누어서 차례대로 계산해 보세요!',
  j아: '이름을 부를 때 앞 글자에 받침이 있으면, 아!', j야: '이름을 부를 때 앞 글자에 받침이 없으면, 야!', j이에요: '앞 글자에 받침이 있으면, 이에요!', j예요: '앞 글자에 받침이 없으면, 예요!',
  j에2: '언제인지 말할 때는, 에!', j에서2: '떠나온 곳에는, 에서!', j부터: '시작을 말할 때는, 부터!', j까지: '끝을 말할 때는, 까지!', j보다: '둘을 견줄 때는, 보다!', j처럼: '비슷하다고 말할 때는, 처럼!', j께서: '어른이 하시는 일을 말할 때는, 께서!', j께: '어른께 드리거나 인사할 때는, 께!',
  j그래서: '앞일 때문에 생긴 일을 말할 때는, 그래서!', j하지만: '앞말과 다른 말을 할 때는, 하지만!', j왜냐하면: '까닭을 말할 때는, 왜냐하면!', j그리고: '이어서 말할 때는, 그리고!',
};
/* 글자 나눠 보기: 소리 덩어리(9~15), 음절(16). * 는 소리가 나지 않는 글자 */
const CUT = 'fl a g,cl a p,cl i p,pl u s,pl a n t,bl a ck,bl ue,fl u t e*,fl a m e*,fl a sh,gl o v e*,gl a ss e s,sl ee p,sl o th,fl i p - fl o p,fl a m i n g o,cr a b,br i ck,dr e ss,gr i n,dr o p,tr a sh,br ea d,gr a p e* s,br oo m,fr a m e*,br i dge,tr a m,shr i m p,cr ay o n,dr a g o n,tr u m p e t,st o p,sw a n,sk u n k,squ i d,sp o n ge,sk a t e*,sk i,sc oo t er,str o ng,st a n d,m a s k,gh o s t,c a m p,g o l f,m e l t,v e s t,st ar,c ar,j ar,sh ar k,h or n,h or s e*,st or m,c ar t,g u* i t ar,g ar l i c,sc ar f,y ar n,sh or t s,or a n ge,c or n,a l ar m,b ir d,sh ir t,g ir l,n ur s e*,p ur s e*,s ur f,t ur t le,h a mm er,t i g er,sp i d er,b ur g er,b u tt er,l a dd er,l e tt er,f i ng er,h a m s t er,c ow,ow l,cr ow n,cl ow n,cl ou d,h ou s e*,m ou s e*,m ou th,w i n d ow,fl ow er,sh ow er,c ou ch,t ow er,m ou n t ai n,sn ow,a rr ow,n igh t,l igh t,r igh t,fl y,cr y,b oy,t oy,c oi n,p oi n t,p ie,t ie,fr ie s,m ai l,p ai n t,oi l,sp y,rain bow,sun flow er,cup cake,bas ket ball,but ter fly,snow man,wa ter mel on,pan cakes,as tro naut,di no saur,pen guin,oc to pus,um brel la,ro bot,vol ca no,hel i cop ter';
const SPL = {}; for (const x of CUT.split(',')) { const p = x.split(' '); SPL[p.join('').replace(/\*/g, '')] = p; }
return { PL, KO, EN, G, SPL };
};
