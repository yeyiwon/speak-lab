import type { PartNo } from "@/lib/types";

/**
 * Example sentences written for SPEAK LAB (origin: "sample").
 * They are generic answer frames, not copied from any lecture or textbook.
 * Learners are expected to add their own 만능문장 from the materials they study.
 */
export const SEED_SENTENCES: { id: string; part: PartNo | "all"; en: string; ko: string; keywords: string[] }[] = [
  { id: "s-p2-1", part: 2, en: "This is a picture of a busy café.", ko: "이것은 붐비는 카페의 사진입니다.", keywords: ["picture", "busy"] },
  { id: "s-p2-2", part: 2, en: "The first thing I can see is a woman ordering a drink at the counter.", ko: "가장 먼저 보이는 것은 카운터에서 음료를 주문하는 여자입니다.", keywords: ["first thing", "ordering"] },
  { id: "s-p2-3", part: 2, en: "On the right side of the picture, two people are sitting at a table.", ko: "사진 오른쪽에는 두 사람이 테이블에 앉아 있습니다.", keywords: ["right side", "sitting"] },
  { id: "s-p2-4", part: 2, en: "In the background, I can see some tall buildings.", ko: "배경에는 높은 건물 몇 채가 보입니다.", keywords: ["background", "tall"] },
  { id: "s-p2-5", part: 2, en: "It seems like a peaceful afternoon.", ko: "평화로운 오후인 것 같습니다.", keywords: ["seems", "peaceful"] },
  { id: "s-p3-1", part: 3, en: "I usually do it about once a week, because it's convenient and saves me a lot of time.", ko: "보통 일주일에 한 번 정도 하는데, 편리하고 시간을 많이 아껴주기 때문입니다.", keywords: ["once a week", "convenient", "saves"] },
  { id: "s-p3-2", part: 3, en: "The main reason is that it helps me relieve stress.", ko: "주된 이유는 그것이 스트레스를 푸는 데 도움이 되기 때문입니다.", keywords: ["main reason", "relieve"] },
  { id: "s-p3-3", part: 3, en: "To be honest, I don't do that very often.", ko: "솔직히 말하면, 저는 그것을 자주 하지 않습니다.", keywords: ["honest", "often"] },
  { id: "s-p3-4", part: 3, en: "For example, last weekend, I went there with my friends and had a great time.", ko: "예를 들어, 지난 주말에 친구들과 거기에 갔는데 정말 즐거웠습니다.", keywords: ["For example", "last weekend"] },
  { id: "s-p4-1", part: 4, en: "I'm sorry, but there seems to be a mistake. That session has been canceled.", ko: "죄송하지만 착오가 있는 것 같습니다. 그 세션은 취소되었습니다.", keywords: ["mistake", "canceled"] },
  { id: "s-p4-2", part: 4, en: "There are two sessions you might be interested in.", ko: "관심 가지실 만한 세션이 두 개 있습니다.", keywords: ["two sessions", "interested"] },
  { id: "s-p4-3", part: 4, en: "First, from 1 to 2:30 p.m., there will be a workshop led by the IT team.", ko: "먼저, 오후 1시부터 2시 30분까지 IT팀이 진행하는 워크숍이 있습니다.", keywords: ["First", "led by"] },
  { id: "s-p4-4", part: 4, en: "Don't worry. You don't need to buy them separately.", ko: "걱정 마세요. 따로 구매하실 필요가 없습니다.", keywords: ["worry", "separately"] },
  { id: "s-p5-1", part: 5, en: "I agree with the statement for two reasons.", ko: "저는 두 가지 이유로 그 의견에 동의합니다.", keywords: ["agree", "two reasons"] },
  { id: "s-p5-2", part: 5, en: "First of all, it gives people more opportunities to develop their skills.", ko: "우선, 그것은 사람들에게 능력을 개발할 더 많은 기회를 줍니다.", keywords: ["First of all", "opportunities", "develop"] },
  { id: "s-p5-3", part: 5, en: "On top of that, it helps people save both time and money.", ko: "게다가, 그것은 사람들이 시간과 돈을 모두 아끼도록 도와줍니다.", keywords: ["On top of that", "save"] },
  { id: "s-p5-4", part: 5, en: "For these reasons, I believe it is the better choice.", ko: "이러한 이유로, 저는 그것이 더 나은 선택이라고 생각합니다.", keywords: ["For these reasons", "better choice"] },
  { id: "s-p1-1", part: 1, en: "Please make sure your mobile phones are switched to silent mode.", ko: "휴대폰을 무음 모드로 바꿔 주시기 바랍니다. (끊어 읽기·연음 연습)", keywords: ["make sure", "silent mode"] },
];

/** v2 — expanded bank, also original SPEAK LAB writing. */
export const SEED_SENTENCES_V2: typeof SEED_SENTENCES = [
  // Part 1 — read-aloud phrasing & linking practice
  { id: "s2-p1-1", part: 1, en: "Thank you for calling. Our office is currently closed.", ko: "전화 주셔서 감사합니다. 저희 사무실은 현재 영업이 종료되었습니다.", keywords: ["currently closed"] },
  { id: "s2-p1-2", part: 1, en: "If you need to schedule, change, or cancel an appointment, please press one.", ko: "예약을 잡거나, 변경하거나, 취소하시려면 1번을 눌러 주세요. (나열 억양: ↗ ↗ ↘)", keywords: ["schedule", "cancel"] },
  { id: "s2-p1-3", part: 1, en: "Later in the show, our guest will share some useful tips.", ko: "방송 후반에 게스트가 유용한 팁을 공유할 예정입니다.", keywords: ["Later in the show", "useful tips"] },
  { id: "s2-p1-4", part: 1, en: "For more information, please visit our website.", ko: "더 자세한 정보는 저희 웹사이트를 방문해 주세요.", keywords: ["more information", "visit"] },
  // Part 2 — describing pictures
  { id: "s2-p2-1", part: 2, en: "This picture was taken in a crowded street.", ko: "이 사진은 붐비는 거리에서 찍혔습니다.", keywords: ["was taken", "crowded"] },
  { id: "s2-p2-2", part: 2, en: "In the middle of the picture, a man is holding a cup of coffee.", ko: "사진 가운데에서 한 남자가 커피 한 잔을 들고 있습니다.", keywords: ["In the middle", "holding"] },
  { id: "s2-p2-3", part: 2, en: "Next to him, a woman with short hair is looking at her phone.", ko: "그 옆에는 짧은 머리의 여자가 휴대폰을 보고 있습니다.", keywords: ["Next to him", "looking at"] },
  { id: "s2-p2-4", part: 2, en: "In the foreground, there are some bicycles parked along the road.", ko: "앞쪽에는 길을 따라 자전거 몇 대가 세워져 있습니다.", keywords: ["foreground", "parked"] },
  { id: "s2-p2-5", part: 2, en: "He is wearing a white shirt and black pants.", ko: "그는 흰 셔츠와 검은 바지를 입고 있습니다.", keywords: ["wearing"] },
  { id: "s2-p2-6", part: 2, en: "They seem to be enjoying their time together.", ko: "그들은 함께하는 시간을 즐기고 있는 것 같습니다.", keywords: ["seem to be", "enjoying"] },
  { id: "s2-p2-7", part: 2, en: "Behind them, I can see a row of shops.", ko: "그들 뒤로 가게들이 줄지어 있는 것이 보입니다.", keywords: ["Behind them", "a row of"] },
  { id: "s2-p2-8", part: 2, en: "Some people are waiting in line to buy tickets.", ko: "몇몇 사람들이 표를 사기 위해 줄을 서서 기다리고 있습니다.", keywords: ["waiting in line"] },
  // Part 3 — personal answers
  { id: "s2-p3-1", part: 3, en: "I usually go there with my family on weekends.", ko: "저는 보통 주말에 가족과 함께 그곳에 갑니다.", keywords: ["usually", "on weekends"] },
  { id: "s2-p3-2", part: 3, en: "The last time I did it was about two weeks ago.", ko: "마지막으로 그것을 한 건 2주 전쯤이었습니다.", keywords: ["The last time", "ago"] },
  { id: "s2-p3-3", part: 3, en: "It's close to my house, so I can get there in ten minutes.", ko: "집에서 가까워서 10분 만에 갈 수 있습니다.", keywords: ["close to", "get there"] },
  { id: "s2-p3-4", part: 3, en: "These days, many people prefer to do it online.", ko: "요즘에는 많은 사람들이 그것을 온라인으로 하는 것을 선호합니다.", keywords: ["These days", "prefer"] },
  { id: "s2-p3-5", part: 3, en: "It's much cheaper, and I can compare prices easily.", ko: "훨씬 저렴하고 가격을 쉽게 비교할 수 있습니다.", keywords: ["cheaper", "compare"] },
  { id: "s2-p3-6", part: 3, en: "I would definitely recommend it to my friends.", ko: "저는 친구들에게 그것을 꼭 추천하고 싶습니다.", keywords: ["definitely", "recommend"] },
  { id: "s2-p3-7", part: 3, en: "When I have free time, I like to watch videos on my phone.", ko: "여가 시간이 있을 때 저는 휴대폰으로 영상 보는 것을 좋아합니다.", keywords: ["free time", "like to"] },
  { id: "s2-p3-8", part: 3, en: "It helps me stay healthy and feel refreshed.", ko: "그것은 제가 건강을 유지하고 기분 전환하는 데 도움이 됩니다.", keywords: ["stay healthy", "refreshed"] },
  { id: "s2-p3-9", part: 3, en: "I think the most important thing is the location.", ko: "가장 중요한 것은 위치라고 생각합니다.", keywords: ["most important", "location"] },
  { id: "s2-p3-10", part: 3, en: "That's why I always check reviews before I decide.", ko: "그래서 저는 결정하기 전에 항상 후기를 확인합니다.", keywords: ["That's why", "reviews"] },
  // Part 4 — information answers
  { id: "s2-p4-1", part: 4, en: "Let me check the schedule for you.", ko: "일정을 확인해 드리겠습니다.", keywords: ["check the schedule"] },
  { id: "s2-p4-2", part: 4, en: "The event will be held on Friday, May 3rd, in the main hall.", ko: "행사는 5월 3일 금요일에 메인 홀에서 열릴 예정입니다.", keywords: ["will be held", "main hall"] },
  { id: "s2-p4-3", part: 4, en: "It starts at 9 a.m. and ends at 5 p.m.", ko: "오전 9시에 시작해서 오후 5시에 끝납니다.", keywords: ["starts at", "ends at"] },
  { id: "s2-p4-4", part: 4, en: "Actually, that session has been moved to the afternoon.", ko: "사실 그 세션은 오후로 옮겨졌습니다.", keywords: ["Actually", "moved"] },
  { id: "s2-p4-5", part: 4, en: "You need to register by March 25th.", ko: "3월 25일까지 등록하셔야 합니다.", keywords: ["register by"] },
  { id: "s2-p4-6", part: 4, en: "After that, you will have a lunch break from noon to 1 p.m.", ko: "그다음, 정오부터 오후 1시까지 점심시간이 있습니다.", keywords: ["After that", "lunch break"] },
  { id: "s2-p4-7", part: 4, en: "Lastly, the day will end with a closing speech by the CEO.", ko: "마지막으로, 하루는 CEO의 폐회사로 마무리됩니다.", keywords: ["Lastly", "closing speech"] },
  { id: "s2-p4-8", part: 4, en: "The fee is 50 dollars, and it includes lunch.", ko: "참가비는 50달러이며 점심이 포함되어 있습니다.", keywords: ["fee", "includes"] },
  // Part 5 — opinion structure
  { id: "s2-p5-1", part: 5, en: "In my opinion, it is better to work in a team.", ko: "제 생각에는 팀으로 일하는 것이 더 낫습니다.", keywords: ["In my opinion", "better"] },
  { id: "s2-p5-2", part: 5, en: "I disagree with the statement for the following reasons.", ko: "저는 다음과 같은 이유로 그 의견에 반대합니다.", keywords: ["disagree", "following reasons"] },
  { id: "s2-p5-3", part: 5, en: "This is because people can share ideas and learn from each other.", ko: "왜냐하면 사람들이 아이디어를 공유하고 서로에게서 배울 수 있기 때문입니다.", keywords: ["This is because", "each other"] },
  { id: "s2-p5-4", part: 5, en: "As a result, they can finish their work more efficiently.", ko: "그 결과, 그들은 일을 더 효율적으로 끝낼 수 있습니다.", keywords: ["As a result", "efficiently"] },
  { id: "s2-p5-5", part: 5, en: "For example, when I was in college, I worked on a group project.", ko: "예를 들어, 대학생 때 저는 팀 프로젝트를 했습니다.", keywords: ["For example", "group project"] },
  { id: "s2-p5-6", part: 5, en: "Thanks to my teammates, we got a good grade.", ko: "팀원들 덕분에 우리는 좋은 점수를 받았습니다.", keywords: ["Thanks to", "good grade"] },
  { id: "s2-p5-7", part: 5, en: "On the other hand, it can be stressful at times.", ko: "반면에 때로는 스트레스를 받을 수도 있습니다.", keywords: ["On the other hand", "at times"] },
  { id: "s2-p5-8", part: 5, en: "It can save a lot of time and reduce costs.", ko: "그것은 많은 시간을 아끼고 비용을 줄일 수 있습니다.", keywords: ["save", "reduce costs"] },
  { id: "s2-p5-9", part: 5, en: "That's why I strongly believe that this is the right choice.", ko: "그래서 저는 이것이 옳은 선택이라고 강하게 믿습니다.", keywords: ["strongly believe", "right choice"] },
  { id: "s2-p5-10", part: 5, en: "Nowadays, technology plays an important role in our daily lives.", ko: "요즘 기술은 우리 일상생활에서 중요한 역할을 합니다.", keywords: ["Nowadays", "plays an important role"] },
  // Common fillers to buy time naturally
  { id: "s2-all-1", part: "all", en: "That's a good question. Let me think about it for a second.", ko: "좋은 질문이네요. 잠깐 생각해 볼게요. (시간 벌기)", keywords: ["good question", "for a second"] },
  { id: "s2-all-2", part: "all", en: "To be more specific, I mean that it's very convenient.", ko: "좀 더 구체적으로 말하면, 그게 아주 편리하다는 뜻입니다.", keywords: ["To be more specific"] },
  { id: "s2-all-3", part: "all", en: "Overall, I'm very satisfied with it.", ko: "전반적으로 저는 그것에 매우 만족합니다.", keywords: ["Overall", "satisfied"] },
];

/**
 * v3 — answer templates (slot in your own words: [ ]) + multi-purpose sentences.
 * Written for SPEAK LAB; not taken from any lecture or textbook.
 */
type Seed = (typeof SEED_SENTENCES)[number];
const T = (id: string, part: Seed["part"], en: string, ko: string, keywords: string[]): Seed => ({ id, part, en, ko, keywords });

export const SEED_SENTENCES_V3: Seed[] = [
  // ── Part 2 template: 장소 → 메인 인물 → 주변 → 배경 → 느낌
  T("s3-p2-t1", 2, "This picture was taken in [an office].", "[템플릿·장소] 이 사진은 [사무실]에서 찍혔습니다.", ["was taken in"]),
  T("s3-p2-t2", 2, "The first thing I can see is [a man] who is [talking on the phone].", "[템플릿·메인] 가장 먼저 보이는 것은 [통화 중인] [남자]입니다.", ["The first thing I can see", "who is"]),
  T("s3-p2-t3", 2, "He has [short dark hair] and he is wearing [a gray suit].", "[템플릿·외모] 그는 [짧은 검은 머리]이고 [회색 정장]을 입고 있습니다.", ["has", "is wearing"]),
  T("s3-p2-t4", 2, "To his right, [a woman] is [typing something on her laptop].", "[템플릿·주변] 그의 오른쪽에서 [여자]가 [노트북에 무언가 입력하고] 있습니다.", ["To his right"]),
  T("s3-p2-t5", 2, "On the table, there are [some documents and a cup of coffee].", "[템플릿·사물] 테이블 위에는 [서류 몇 장과 커피 한 잔]이 있습니다.", ["On the table", "there are"]),
  T("s3-p2-t6", 2, "In the background, I can see [a large window and some plants].", "[템플릿·배경] 배경에는 [큰 창문과 화분 몇 개]가 보입니다.", ["In the background", "I can see"]),
  T("s3-p2-t7", 2, "Overall, it seems like [a busy morning at work].", "[템플릿·마무리] 전반적으로 [바쁜 업무 아침]인 것 같습니다.", ["Overall", "it seems like"]),
  T("s3-p2-1", 2, "Both of them are looking at the same direction.", "두 사람 모두 같은 방향을 보고 있습니다.", ["Both of them", "direction"]),
  T("s3-p2-2", 2, "A few people are walking across the street.", "몇몇 사람들이 길을 건너고 있습니다.", ["walking across"]),
  T("s3-p2-3", 2, "Some items are displayed on the shelves.", "몇몇 물건들이 선반에 진열되어 있습니다.", ["displayed", "shelves"]),
  T("s3-p2-4", 2, "It looks like they are having a meeting.", "그들은 회의를 하고 있는 것 같아 보입니다.", ["It looks like", "having a meeting"]),
  T("s3-p2-5", 2, "The weather looks sunny and warm.", "날씨가 화창하고 따뜻해 보입니다.", ["looks", "sunny"]),

  // ── Part 3 template: 답 + 이유 (+ 예시)
  T("s3-p3-t1", 3, "I [go to the gym] [about twice a week], and I usually go [with my coworkers].", "[템플릿·빈도+동행] 저는 [주 2회 정도] [헬스장에 가고], 보통 [동료들과] 갑니다.", ["about twice a week", "usually go"]),
  T("s3-p3-t2", 3, "The last time I [went shopping] was [last Saturday], and I [bought a jacket].", "[템플릿·마지막 경험] 마지막으로 [쇼핑한] 건 [지난 토요일]이었고, [재킷을 샀습니다].", ["The last time", "was"]),
  T("s3-p3-t3", 3, "I prefer [A] to [B], because it is much more [convenient].", "[템플릿·선호] 저는 [B]보다 [A]를 선호하는데, 훨씬 더 [편리]하기 때문입니다.", ["I prefer", "because"]),
  T("s3-p3-t4", 3, "I think [the price] is the most important factor when choosing [a hotel].", "[템플릿·중요 요소] [호텔]을 고를 때 [가격]이 가장 중요한 요소라고 생각합니다.", ["most important factor", "when choosing"]),
  T("s3-p3-t5", 3, "If I had the chance, I would like to [try it again].", "[템플릿·의향] 기회가 된다면 [다시 해보고] 싶습니다.", ["If I had the chance", "would like to"]),
  T("s3-p3-1", 3, "It depends on the situation, but I usually choose the cheaper one.", "상황에 따라 다르지만, 보통은 더 저렴한 것을 고릅니다.", ["It depends on", "usually choose"]),
  T("s3-p3-2", 3, "Honestly, I'm not really interested in that.", "솔직히 저는 그것에 별로 관심이 없습니다.", ["Honestly", "interested in"]),
  T("s3-p3-3", 3, "There are several reasons, but the biggest one is time.", "여러 이유가 있지만 가장 큰 이유는 시간입니다.", ["several reasons", "the biggest one"]),
  T("s3-p3-4", 3, "It's a great way to spend time with my family.", "가족과 시간을 보내기에 아주 좋은 방법입니다.", ["great way to", "spend time"]),
  T("s3-p3-5", 3, "I can easily find what I want, and it saves me a lot of money.", "원하는 것을 쉽게 찾을 수 있고, 돈도 많이 아낄 수 있습니다.", ["easily find", "saves me"]),
  T("s3-p3-6", 3, "Since I'm very busy on weekdays, I usually do it on weekends.", "평일엔 너무 바빠서 보통 주말에 합니다.", ["Since", "on weekdays"]),
  T("s3-p3-7", 3, "It used to be difficult, but now it's much easier thanks to technology.", "예전엔 어려웠지만 지금은 기술 덕분에 훨씬 쉬워졌습니다.", ["used to be", "thanks to"]),
  T("s3-p3-8", 3, "I would say about thirty minutes, more or less.", "대략 30분 정도라고 할 수 있습니다.", ["I would say", "more or less"]),

  // ── Part 4 template: 정보 전달 · 정정 · 나열
  T("s3-p4-t1", 4, "According to the schedule, [the meeting] will be held on [Monday] at [10 a.m.] in [Room 302].", "[템플릿·기본 정보] 일정에 따르면 [회의]는 [월요일] [오전 10시]에 [302호]에서 열립니다.", ["According to the schedule", "will be held"]),
  T("s3-p4-t2", 4, "I'm afraid you have the wrong information. [The workshop] is actually scheduled for [Thursday].", "[템플릿·정정] 잘못 알고 계신 것 같아요. [워크숍]은 사실 [목요일]로 예정되어 있습니다.", ["wrong information", "scheduled for"]),
  T("s3-p4-t3", 4, "There are [two] sessions related to [marketing].", "[템플릿·개수] [마케팅]과 관련된 세션이 [두 개] 있습니다.", ["related to"]),
  T("s3-p4-t4", 4, "The first one is [Social Media Strategy], which will be led by [Ms. Park] at [11 a.m.].", "[템플릿·나열1] 첫 번째는 [소셜 미디어 전략]으로, [오전 11시]에 [박 씨]가 진행합니다.", ["The first one", "led by"]),
  T("s3-p4-t5", 4, "The second one is [Brand Design], and it starts at [3 p.m.].", "[템플릿·나열2] 두 번째는 [브랜드 디자인]이고, [오후 3시]에 시작합니다.", ["The second one", "starts at"]),
  T("s3-p4-1", 4, "Don't worry, it has been rescheduled to next Tuesday.", "걱정 마세요, 다음 주 화요일로 일정이 변경되었습니다.", ["rescheduled"]),
  T("s3-p4-2", 4, "The registration fee is 30 dollars per person.", "등록비는 1인당 30달러입니다.", ["registration fee", "per person"]),
  T("s3-p4-3", 4, "Lunch will be provided, so you don't need to bring anything.", "점심이 제공되니 아무것도 가져오실 필요 없습니다.", ["will be provided", "don't need to"]),
  T("s3-p4-4", 4, "You will be staying at the Grand Hotel for three nights.", "그랜드 호텔에서 3박 머무르실 예정입니다.", ["will be staying", "three nights"]),
  T("s3-p4-5", 4, "Your flight departs at 8:30 a.m. and arrives at 10:50 a.m.", "비행기는 오전 8시 30분에 출발해서 오전 10시 50분에 도착합니다.", ["departs", "arrives"]),
  T("s3-p4-6", 4, "Unfortunately, that session is no longer available.", "안타깝게도 그 세션은 더 이상 진행되지 않습니다.", ["Unfortunately", "no longer available"]),

  // ── Part 5 template: 입장 → 이유1(+결과) → 이유2 → 예시 → 결론
  T("s3-p5-t1", 5, "I [agree] that [it is better to work for a large company], for two main reasons.", "[템플릿·입장] 저는 두 가지 주된 이유로 [대기업에서 일하는 것이 낫다]는 데 [동의]합니다.", ["for two main reasons"]),
  T("s3-p5-t2", 5, "First of all, [large companies offer better benefits].", "[템플릿·이유1] 우선, [대기업은 더 나은 복지를 제공합니다].", ["First of all"]),
  T("s3-p5-t3", 5, "This means that [employees can feel more secure about their future].", "[템플릿·부연] 이는 [직원들이 미래에 대해 더 안정감을 느낄 수 있다]는 뜻입니다.", ["This means that"]),
  T("s3-p5-t4", 5, "In addition, [there are more opportunities to learn new skills].", "[템플릿·이유2] 게다가 [새로운 기술을 배울 기회가 더 많습니다].", ["In addition"]),
  T("s3-p5-t5", 5, "Let me give you an example. When I was [in college], I [did an internship at a big company].", "[템플릿·예시] 예를 들어볼게요. 제가 [대학생]일 때, [대기업에서 인턴을 했습니다].", ["Let me give you an example", "When I was"]),
  T("s3-p5-t6", 5, "Because of this experience, I [learned a lot about teamwork].", "[템플릿·예시 결과] 이 경험 덕분에 저는 [팀워크에 대해 많이 배웠습니다].", ["Because of this experience"]),
  T("s3-p5-t7", 5, "Therefore, I believe that [working for a large company is the better choice].", "[템플릿·결론] 그러므로 저는 [대기업에서 일하는 것이 더 나은 선택]이라고 믿습니다.", ["Therefore", "I believe that"]),
  T("s3-p5-1", 5, "It helps people become more independent and responsible.", "그것은 사람들이 더 독립적이고 책임감 있게 되도록 돕습니다.", ["independent", "responsible"]),
  T("s3-p5-2", 5, "People can communicate more effectively with each other.", "사람들이 서로 더 효과적으로 소통할 수 있습니다.", ["communicate", "effectively"]),
  T("s3-p5-3", 5, "It allows people to focus on what really matters.", "그것은 사람들이 정말 중요한 것에 집중하게 해줍니다.", ["allows people to", "what really matters"]),
  T("s3-p5-4", 5, "It is a good chance to gain practical experience.", "실무 경험을 쌓을 좋은 기회입니다.", ["good chance", "practical experience"]),
  T("s3-p5-5", 5, "In the long run, it can lead to better results.", "장기적으로 그것은 더 좋은 결과로 이어질 수 있습니다.", ["In the long run", "lead to"]),
  T("s3-p5-6", 5, "Of course, there are some disadvantages, but the advantages are much bigger.", "물론 단점도 있지만, 장점이 훨씬 큽니다.", ["disadvantages", "advantages"]),
  T("s3-p5-7", 5, "Not only does it save time, but it also reduces stress.", "그것은 시간을 아낄 뿐만 아니라 스트레스도 줄여줍니다.", ["Not only", "but it also"]),
  T("s3-p5-8", 5, "Young people these days are very familiar with technology.", "요즘 젊은 사람들은 기술에 매우 익숙합니다.", ["these days", "familiar with"]),

  // ── Common / any part
  T("s3-all-1", "all", "Let me put it this way.", "이렇게 말해볼게요. (말 다시 시작할 때)", ["put it this way"]),
  T("s3-all-2", "all", "What I mean is that it's really helpful.", "제 말은 그게 정말 도움이 된다는 거예요.", ["What I mean is"]),
  T("s3-all-3", "all", "I've never thought about it before, but I think it's a good idea.", "전에 생각해본 적은 없지만, 좋은 생각인 것 같아요.", ["never thought about it", "good idea"]),
  T("s3-all-4", "all", "As far as I know, it's very popular in Korea.", "제가 알기로는 한국에서 매우 인기가 많습니다.", ["As far as I know", "popular"]),
  T("s3-all-5", "all", "That's pretty much it.", "대략 그 정도입니다. (답변 마무리)", ["pretty much it"]),
];

/** v4 — topic-based expressions for frequent TOEIC Speaking themes (original SPEAK LAB writing). */
export const SEED_SENTENCES_V4: Seed[] = [
  // Shopping · 쇼핑
  T("s4-shop-1", 3, "I usually shop online because I can compare prices in just a few minutes.", "몇 분 만에 가격을 비교할 수 있어서 보통 온라인으로 쇼핑해요.", ["shop online", "compare prices"]),
  T("s4-shop-2", 3, "I prefer to buy clothes in person, so I can try them on first.", "먼저 입어볼 수 있어서 옷은 직접 가서 사는 걸 선호해요.", ["in person", "try them on"]),
  T("s4-shop-3", 3, "There is a big shopping mall near my office, so I go there after work.", "회사 근처에 큰 쇼핑몰이 있어서 퇴근 후에 가요.", ["near my office", "after work"]),
  T("s4-shop-4", 3, "I always read customer reviews before I make a purchase.", "구매하기 전에 항상 고객 후기를 읽어요.", ["customer reviews", "make a purchase"]),
  // Travel · 여행
  T("s4-trav-1", 3, "The last trip I took was to Jeju Island with my family last summer.", "마지막 여행은 작년 여름 가족과 간 제주도였어요.", ["The last trip", "last summer"]),
  T("s4-trav-2", 3, "When I travel, I usually book a hotel that is close to the main attractions.", "여행할 때는 보통 주요 관광지와 가까운 호텔을 예약해요.", ["book a hotel", "close to"]),
  T("s4-trav-3", 3, "I like to plan everything in advance so that I don't waste any time.", "시간을 낭비하지 않으려고 모든 걸 미리 계획하는 걸 좋아해요.", ["in advance", "waste any time"]),
  T("s4-trav-4", 5, "Traveling abroad helps people understand different cultures.", "해외여행은 사람들이 다른 문화를 이해하는 데 도움이 됩니다.", ["abroad", "different cultures"]),
  // Transportation · 교통
  T("s4-tran-1", 3, "I take the subway to work because it's fast and never gets stuck in traffic.", "빠르고 교통 체증이 없어서 지하철로 출근해요.", ["take the subway", "stuck in traffic"]),
  T("s4-tran-2", 3, "It takes about forty minutes to get to my office from my house.", "집에서 회사까지 약 40분 걸려요.", ["It takes about", "get to"]),
  T("s4-tran-3", 5, "If public transportation were cheaper, more people would leave their cars at home.", "대중교통이 더 저렴하다면 더 많은 사람들이 차를 두고 다닐 거예요.", ["public transportation", "leave their cars"]),
  // Work · 직장
  T("s4-work-1", 5, "Working in a team teaches people how to solve problems together.", "팀으로 일하면 함께 문제를 해결하는 법을 배워요.", ["Working in a team", "solve problems"]),
  T("s4-work-2", 5, "A flexible schedule allows employees to balance work and personal life.", "유연한 근무 일정은 직원들이 일과 개인 생활의 균형을 맞추게 해줍니다.", ["flexible schedule", "balance"]),
  T("s4-work-3", 5, "Regular feedback from a manager can help new employees improve quickly.", "관리자의 정기적인 피드백은 신입 직원이 빠르게 성장하도록 도울 수 있어요.", ["Regular feedback", "improve quickly"]),
  T("s4-work-4", 5, "Companies should provide training programs for their employees.", "회사는 직원들을 위한 교육 프로그램을 제공해야 합니다.", ["provide", "training programs"]),
  T("s4-work-5", 4, "The orientation will take place in the main conference room on the second floor.", "오리엔테이션은 2층 대회의실에서 진행될 예정입니다.", ["take place", "conference room"]),
  // Technology · 기술
  T("s4-tech-1", 3, "I use my smartphone for almost everything, from banking to shopping.", "은행 업무부터 쇼핑까지 거의 모든 걸 스마트폰으로 해요.", ["almost everything", "from banking to shopping"]),
  T("s4-tech-2", 5, "Technology has made our lives much more convenient than before.", "기술은 우리 삶을 예전보다 훨씬 편리하게 만들었어요.", ["has made", "convenient"]),
  T("s4-tech-3", 5, "However, spending too much time on screens can be bad for our health.", "하지만 화면 앞에서 너무 많은 시간을 보내는 건 건강에 나쁠 수 있어요.", ["However", "on screens"]),
  T("s4-tech-4", 5, "Online meetings save time because people don't have to travel.", "이동할 필요가 없어서 온라인 회의는 시간을 아껴줘요.", ["Online meetings", "don't have to travel"]),
  // Health · 건강
  T("s4-heal-1", 3, "I try to walk at least thirty minutes a day to stay in shape.", "건강을 유지하려고 하루에 최소 30분은 걸으려고 해요.", ["at least", "stay in shape"]),
  T("s4-heal-2", 3, "Getting enough sleep is the most important thing for my health.", "충분히 자는 것이 제 건강에 가장 중요해요.", ["enough sleep", "most important"]),
  T("s4-heal-3", 5, "People who exercise regularly tend to be more productive at work.", "규칙적으로 운동하는 사람들은 업무 생산성이 더 높은 경향이 있어요.", ["exercise regularly", "tend to be"]),
  // Free time · 여가
  T("s4-free-1", 3, "On weekends, I usually relax at home and watch movies.", "주말에는 보통 집에서 쉬면서 영화를 봐요.", ["On weekends", "relax at home"]),
  T("s4-free-2", 3, "I recently started learning how to cook, and it's a lot of fun.", "최근에 요리를 배우기 시작했는데 정말 재미있어요.", ["recently started", "a lot of fun"]),
  T("s4-free-3", 3, "Reading books is a great way to relieve stress after a long day.", "긴 하루 끝에 책 읽기는 스트레스를 풀기 좋은 방법이에요.", ["great way to", "after a long day"]),
  // Education · 교육
  T("s4-edu-1", 5, "Students can learn practical skills through internships.", "학생들은 인턴십을 통해 실무 능력을 배울 수 있어요.", ["practical skills", "through internships"]),
  T("s4-edu-2", 5, "Learning a foreign language opens up more job opportunities.", "외국어를 배우면 더 많은 취업 기회가 열려요.", ["foreign language", "job opportunities"]),
  T("s4-edu-3", 5, "Teachers play an important role in shaping students' future.", "선생님은 학생들의 미래를 만드는 데 중요한 역할을 해요.", ["play an important role", "shaping"]),
  // Picture extras · 사진 묘사
  T("s4-pic-1", 2, "A woman in a long coat is pushing a shopping cart.", "긴 코트를 입은 여자가 쇼핑 카트를 밀고 있어요.", ["in a long coat", "pushing"]),
  T("s4-pic-2", 2, "Two men are shaking hands in front of a building.", "두 남자가 건물 앞에서 악수하고 있어요.", ["shaking hands", "in front of"]),
  T("s4-pic-3", 2, "A man is reaching for a book on the top shelf.", "한 남자가 맨 위 선반의 책을 집으려고 손을 뻗고 있어요.", ["reaching for", "top shelf"]),
  T("s4-pic-4", 2, "Several cars are parked on the side of the road.", "여러 대의 차가 길가에 주차되어 있어요.", ["Several cars", "side of the road"]),
  T("s4-pic-5", 2, "A group of people are sitting around a table and having lunch.", "한 무리의 사람들이 테이블에 둘러앉아 점심을 먹고 있어요.", ["sitting around", "having lunch"]),
  T("s4-pic-6", 2, "The sky is clear, so it seems like a nice day to go outside.", "하늘이 맑아서 밖에 나가기 좋은 날 같아요.", ["The sky is clear", "nice day"]),
  // Info table extras · 정보 제공
  T("s4-info-1", 4, "The keynote speech will be given by Dr. Kim at 9:30 a.m.", "기조연설은 오전 9시 30분에 김 박사님이 하실 예정입니다.", ["keynote speech", "will be given by"]),
  T("s4-info-2", 4, "Participants can sign up on our website until Friday.", "참가자는 금요일까지 웹사이트에서 신청할 수 있습니다.", ["sign up", "until Friday"]),
  T("s4-info-3", 4, "Coffee and snacks will be served during the break.", "쉬는 시간에 커피와 간식이 제공됩니다.", ["will be served", "during the break"]),
  T("s4-info-4", 4, "Your interview is scheduled for 2 p.m. with the HR manager.", "면접은 오후 2시에 인사 담당자와 예정되어 있습니다.", ["is scheduled for", "HR manager"]),
  T("s4-info-5", 4, "Please note that the room has been changed to 305.", "회의실이 305호로 변경된 점 참고해 주세요.", ["Please note", "has been changed"]),
  // Opinion connectors · 의견 연결
  T("s4-op-1", 5, "To begin with, it gives people more freedom.", "우선, 그것은 사람들에게 더 많은 자유를 줘요.", ["To begin with", "freedom"]),
  T("s4-op-2", 5, "Another reason is that it helps people build good habits.", "또 다른 이유는 좋은 습관을 만드는 데 도움이 된다는 거예요.", ["Another reason is that", "good habits"]),
  T("s4-op-3", 5, "From my experience, it really makes a big difference.", "제 경험상 그것은 정말 큰 차이를 만들어요.", ["From my experience", "big difference"]),
  T("s4-op-4", 5, "That is why I strongly agree with this idea.", "그래서 저는 이 생각에 강하게 동의합니다.", ["That is why", "strongly agree"]),
  T("s4-op-5", 5, "Some people may disagree, but I still think it's worth it.", "반대하는 사람도 있겠지만 저는 여전히 그럴 가치가 있다고 생각해요.", ["may disagree", "worth it"]),
  T("s4-op-6", 5, "In conclusion, the benefits clearly outweigh the drawbacks.", "결론적으로 장점이 단점보다 확실히 더 큽니다.", ["In conclusion", "outweigh"]),
  T("s4-op-7", 5, "It not only saves money but also protects the environment.", "그것은 돈을 아낄 뿐 아니라 환경도 보호해요.", ["not only", "but also"]),
  T("s4-op-8", 5, "As a result, people can enjoy a better quality of life.", "그 결과, 사람들은 더 나은 삶의 질을 누릴 수 있어요.", ["As a result", "quality of life"]),
];

/**
 * v5 — easy all-purpose expressions: short frames that fit almost any question.
 * Original SPEAK LAB writing, grouped by the job they do in an answer.
 */
export const SEED_SENTENCES_V5: Seed[] = [
  // 시작·시간 벌기
  T("s5-start-1", "all", "Well, let me think.", "음, 생각해 볼게요.", ["let me think"]),
  T("s5-start-2", "all", "That's an interesting question.", "흥미로운 질문이네요.", ["interesting question"]),
  T("s5-start-3", "all", "Actually, I've never thought about it, but I would say yes.", "사실 생각해 본 적은 없지만, 그렇다고 할게요.", ["never thought about it", "I would say"]),
  T("s5-start-4", "all", "To answer your question,", "질문에 답하자면,", ["To answer your question"]),
  T("s5-start-5", "all", "Let me tell you about my experience.", "제 경험을 말씀드릴게요.", ["Let me tell you"]),
  // 의견 말하기
  T("s5-op-1", "all", "Personally, I think it's a great idea.", "개인적으로 좋은 생각이라고 봐요.", ["Personally", "great idea"]),
  T("s5-op-2", "all", "I'm not sure, but I think it depends on the person.", "확실하진 않지만 사람마다 다른 것 같아요.", ["I'm not sure", "depends on the person"]),
  T("s5-op-3", "all", "I totally agree with that.", "저는 그 말에 완전히 동의해요.", ["totally agree"]),
  T("s5-op-4", "all", "I don't think that's a good idea.", "그건 좋은 생각이 아닌 것 같아요.", ["I don't think"]),
  T("s5-op-5", "all", "It's better to do it step by step.", "단계적으로 하는 게 더 나아요.", ["It's better to", "step by step"]),
  // 이유 붙이기
  T("s5-why-1", "all", "It's because I don't have much free time.", "자유 시간이 많지 않기 때문이에요.", ["It's because", "free time"]),
  T("s5-why-2", "all", "The reason is simple. It saves time and money.", "이유는 간단해요. 시간과 돈을 아껴주거든요.", ["The reason is simple", "saves time and money"]),
  T("s5-why-3", "all", "It's easy to use, and it's not expensive.", "사용하기 쉽고 비싸지도 않아요.", ["easy to use", "not expensive"]),
  T("s5-why-4", "all", "It's good for my health.", "제 건강에 좋아요.", ["good for my health"]),
  T("s5-why-5", "all", "It helps me stay focused.", "집중을 유지하는 데 도움이 돼요.", ["helps me", "stay focused"]),
  T("s5-why-6", "all", "I can learn a lot from it.", "그것으로부터 많이 배울 수 있어요.", ["learn a lot"]),
  T("s5-why-7", "all", "It makes my life much easier.", "제 삶을 훨씬 편하게 만들어 줘요.", ["makes my life", "much easier"]),
  T("s5-why-8", "all", "I can do it anytime and anywhere.", "언제 어디서나 할 수 있어요.", ["anytime and anywhere"]),
  T("s5-why-9", "all", "It's a good way to meet new people.", "새로운 사람을 만나기 좋은 방법이에요.", ["a good way to", "meet new people"]),
  T("s5-why-10", "all", "Most people around me do the same.", "제 주변 사람들 대부분이 똑같이 해요.", ["Most people around me"]),
  // 예시·경험
  T("s5-ex-1", "all", "For example, when I was a student, I did the same thing.", "예를 들어 학생 때 저도 똑같이 했어요.", ["For example", "when I was a student"]),
  T("s5-ex-2", "all", "I remember one time when I was really busy.", "정말 바빴던 때가 기억나요.", ["I remember one time"]),
  T("s5-ex-3", "all", "A few weeks ago, I tried it for the first time.", "몇 주 전에 처음으로 해 봤어요.", ["A few weeks ago", "for the first time"]),
  T("s5-ex-4", "all", "In my case, I usually do it on weekends.", "제 경우에는 보통 주말에 해요.", ["In my case", "on weekends"]),
  T("s5-ex-5", "all", "One of my friends had the same experience.", "제 친구 중 한 명도 같은 경험을 했어요.", ["One of my friends", "same experience"]),
  T("s5-ex-6", "all", "It was one of the best experiences of my life.", "제 인생 최고의 경험 중 하나였어요.", ["one of the best", "of my life"]),
  // 비교·장단점
  T("s5-cmp-1", "all", "It's much better than before.", "예전보다 훨씬 나아요.", ["much better than before"]),
  T("s5-cmp-2", "all", "Compared to other options, it's cheaper and faster.", "다른 선택지에 비해 더 싸고 빨라요.", ["Compared to", "cheaper and faster"]),
  T("s5-cmp-3", "all", "There are pros and cons, but the pros are bigger.", "장단점이 있지만 장점이 더 커요.", ["pros and cons"]),
  T("s5-cmp-4", "all", "The only problem is that it takes a lot of time.", "유일한 문제는 시간이 많이 걸린다는 거예요.", ["The only problem is that", "takes a lot of time"]),
  T("s5-cmp-5", "all", "Both are good, but I prefer the first one.", "둘 다 좋지만 저는 첫 번째를 더 좋아해요.", ["Both are good", "I prefer"]),
  // 빈도·습관
  T("s5-freq-1", "all", "I do it almost every day.", "거의 매일 해요.", ["almost every day"]),
  T("s5-freq-2", "all", "I try to do it at least once a week.", "적어도 일주일에 한 번은 하려고 해요.", ["try to", "at least once a week"]),
  T("s5-freq-3", "all", "I used to do it a lot, but not anymore.", "예전엔 많이 했지만 지금은 안 해요.", ["used to", "not anymore"]),
  T("s5-freq-4", "all", "It depends on my schedule.", "제 일정에 따라 달라요.", ["depends on my schedule"]),
  T("s5-freq-5", "all", "It usually takes about thirty minutes.", "보통 30분 정도 걸려요.", ["usually takes about"]),
  // 느낌·평가
  T("s5-feel-1", "all", "It was really fun and relaxing.", "정말 재미있고 편안했어요.", ["fun and relaxing"]),
  T("s5-feel-2", "all", "I was a little nervous at first, but it was fine.", "처음엔 조금 긴장했지만 괜찮았어요.", ["a little nervous", "at first"]),
  T("s5-feel-3", "all", "I felt much better after that.", "그 뒤로 기분이 훨씬 좋아졌어요.", ["felt much better"]),
  T("s5-feel-4", "all", "I'm really satisfied with the result.", "결과에 정말 만족해요.", ["really satisfied"]),
  T("s5-feel-5", "all", "It was worth it.", "그럴 만한 가치가 있었어요.", ["worth it"]),
  // 바람·계획
  T("s5-plan-1", "all", "I'm planning to try it again next month.", "다음 달에 다시 해 볼 계획이에요.", ["planning to", "next month"]),
  T("s5-plan-2", "all", "If I have a chance, I'd like to go there again.", "기회가 되면 다시 가 보고 싶어요.", ["If I have a chance", "I'd like to"]),
  T("s5-plan-3", "all", "I hope more people can enjoy it.", "더 많은 사람들이 즐길 수 있으면 좋겠어요.", ["I hope", "enjoy it"]),
  // 추천·조언
  T("s5-rec-1", "all", "I highly recommend it to everyone.", "모두에게 강력 추천해요.", ["highly recommend"]),
  T("s5-rec-2", "all", "You should definitely try it.", "꼭 한번 해 보세요.", ["should definitely"]),
  T("s5-rec-3", "all", "It's a good idea to check it in advance.", "미리 확인하는 게 좋아요.", ["It's a good idea to", "in advance"]),
  // 정리·마무리
  T("s5-end-1", "all", "So, that's why I like it.", "그래서 저는 그게 좋아요.", ["that's why"]),
  T("s5-end-2", "all", "In short, it's very useful.", "요약하자면, 아주 유용해요.", ["In short", "very useful"]),
  T("s5-end-3", "all", "All in all, I'm happy with it.", "전반적으로 저는 만족해요.", ["All in all", "happy with it"]),
  T("s5-end-4", "all", "That's all I can say about it.", "제가 말할 수 있는 건 여기까지예요.", ["That's all"]),
  // 회사·일상 상황 (Part 3·5에 자주)
  T("s5-life-1", "all", "I usually check reviews online before I buy something.", "뭔가 사기 전에 보통 온라인 후기를 확인해요.", ["check reviews online", "before I buy"]),
  T("s5-life-2", "all", "It's located near my house, so it's easy to get there.", "집 근처에 있어서 가기 쉬워요.", ["located near", "easy to get there"]),
  T("s5-life-3", "all", "I prefer to spend my free time at home.", "여가 시간은 집에서 보내는 걸 좋아해요.", ["spend my free time"]),
  T("s5-life-4", "all", "Working with others can be stressful sometimes.", "다른 사람과 일하는 건 가끔 스트레스가 될 수 있어요.", ["can be stressful", "sometimes"]),
  T("s5-life-5", "all", "Technology helps us communicate faster.", "기술은 우리가 더 빨리 소통하게 도와줘요.", ["helps us", "communicate faster"]),
];

/** v6: phrases taught in the 배우기 units. */
export const SEED_SENTENCES_V6: typeof SEED_SENTENCES = [
  { id: "s6-1", part: 1, en: "The elevator on the north side is closed for repairs.", ko: "북쪽 엘리베이터는 수리 때문에 닫혀 있습니다.", keywords: ["closed for repairs"] },
  { id: "s6-2", part: 1, en: "Space is limited, so we recommend registering early.", ko: "자리가 한정되어 있으니 일찍 등록하시기를 권합니다.", keywords: ["Space is limited", "registering early"] },
  { id: "s6-3", part: 1, en: "Please leave your name and phone number after the tone.", ko: "신호음이 울린 뒤 이름과 전화번호를 남겨 주세요.", keywords: ["leave", "after the tone"] },
  { id: "s6-4", part: 1, en: "Drivers should expect delays near the airport.", ko: "운전자들은 공항 근처에서 지체를 예상해야 합니다.", keywords: ["expect delays"] },
  { id: "s6-5", part: 2, en: "Some chairs are stacked in the corner of the room.", ko: "방 구석에 의자 몇 개가 쌓여 있습니다.", keywords: ["are stacked"] },
  { id: "s6-6", part: 2, en: "The shelves are filled with books and boxes.", ko: "선반은 책과 상자로 가득 차 있습니다.", keywords: ["are filled with"] },
  { id: "s6-7", part: 2, en: "Several cars are parked along the street.", ko: "길을 따라 차 여러 대가 세워져 있습니다.", keywords: ["are parked"] },
  { id: "s6-8", part: 2, en: "He is leaning against the wall and drinking coffee.", ko: "그는 벽에 기대어 커피를 마시고 있습니다.", keywords: ["leaning against"] },
  { id: "s6-9", part: 2, en: "A woman is reaching for something on the top shelf.", ko: "한 여자가 맨 위 선반에 있는 무언가를 향해 손을 뻗고 있습니다.", keywords: ["reaching for"] },
  { id: "s6-10", part: 2, en: "Across from her, a man is taking notes.", ko: "그녀의 맞은편에서 한 남자가 메모를 하고 있습니다.", keywords: ["Across from", "taking notes"] },
  { id: "s6-11", part: 2, en: "One of them is raising his hand.", ko: "그들 중 한 명이 손을 들고 있습니다.", keywords: ["One of them", "raising"] },
  { id: "s6-12", part: 2, en: "I think they are coworkers because they are wearing the same uniform.", ko: "같은 유니폼을 입고 있어서 그들은 동료인 것 같습니다.", keywords: ["coworkers", "the same uniform"] },
  { id: "s6-13", part: 2, en: "He is using some kind of machine.", ko: "그는 어떤 기계를 사용하고 있습니다.", keywords: ["some kind of"] },
  { id: "s6-14", part: 3, en: "It's only a five-minute walk from my home.", ko: "우리 집에서 걸어서 5분밖에 안 걸립니다.", keywords: ["five-minute walk"] },
  { id: "s6-15", part: 3, en: "I have lived in my current home for about five years.", ko: "저는 지금 집에서 5년 정도 살았습니다.", keywords: ["have lived", "for about"] },
  { id: "s6-16", part: 3, en: "I do it every other day after work.", ko: "저는 퇴근 후 이틀에 한 번 그것을 합니다.", keywords: ["every other day"] },
  { id: "s6-17", part: 3, en: "It's usually less crowded in the morning.", ko: "아침에는 보통 덜 붐빕니다.", keywords: ["less crowded"] },
  { id: "s6-18", part: 3, en: "I would rather stay home than go out on weekends.", ko: "저는 주말에 외출하는 것보다 집에 있는 편이 좋습니다.", keywords: ["would rather", "than"] },
  { id: "s6-19", part: 3, en: "I found out about it through a friend.", ko: "저는 친구를 통해 그것을 알게 되었습니다.", keywords: ["found out", "through"] },
  { id: "s6-20", part: 3, en: "I think there should be more parking spaces in my area.", ko: "우리 동네에 주차 공간이 더 많아야 한다고 생각합니다.", keywords: ["there should be more"] },
  { id: "s6-21", part: 3, en: "It depends on the weather, but I usually go there on Saturdays.", ko: "날씨에 따라 다르지만 보통 토요일에 그곳에 갑니다.", keywords: ["depends on"] },
  { id: "s6-22", part: 3, en: "The best way is to read online reviews first.", ko: "가장 좋은 방법은 먼저 온라인 후기를 읽는 것입니다.", keywords: ["best way", "online reviews"] },
  { id: "s6-23", part: 4, en: "According to the schedule, the workshop begins at two o'clock.", ko: "일정표에 따르면 워크숍은 2시에 시작합니다.", keywords: ["According to"] },
  { id: "s6-24", part: 4, en: "Unfortunately, the afternoon lecture has been canceled.", ko: "안타깝게도 오후 강의는 취소되었습니다.", keywords: ["Unfortunately", "has been canceled"] },
  { id: "s6-25", part: 4, en: "Actually, you have only two meetings in the morning.", ko: "사실 오전에는 회의가 두 개뿐입니다.", keywords: ["Actually", "only two"] },
  { id: "s6-26", part: 4, en: "She has worked there as a manager since 2019.", ko: "그녀는 2019년부터 그곳에서 매니저로 일하고 있습니다.", keywords: ["has worked", "since"] },
  { id: "s6-27", part: 4, en: "He graduated from Lakeview University with a degree in business.", ko: "그는 레이크뷰 대학교에서 경영학 학위를 받고 졸업했습니다.", keywords: ["graduated from", "degree in"] },
  { id: "s6-28", part: 4, en: "The first one is on Monday, and the other one is on Friday.", ko: "첫 번째는 월요일이고 다른 하나는 금요일입니다.", keywords: ["The first one", "the other one"] },
  { id: "s6-29", part: 4, en: "You will depart at eight and arrive at nine ten.", ko: "8시에 출발해서 9시 10분에 도착하실 것입니다.", keywords: ["depart", "arrive"] },
  { id: "s6-30", part: 4, en: "The class is taught by Rosa Kim, and it costs 60 dollars.", ko: "그 수업은 로사 김이 가르치고 비용은 60달러입니다.", keywords: ["is taught by", "costs"] },
  { id: "s6-31", part: 5, en: "This means people can focus on more important things.", ko: "이는 사람들이 더 중요한 일에 집중할 수 있다는 뜻입니다.", keywords: ["This means", "focus on"] },
  { id: "s6-32", part: 5, en: "Another advantage is that it helps people relieve stress.", ko: "또 다른 장점은 사람들이 스트레스를 푸는 데 도움이 된다는 것입니다.", keywords: ["Another advantage", "relieve stress"] },
  { id: "s6-33", part: 5, en: "Skills can be taught, but it is hard to change someone's attitude.", ko: "기술은 가르칠 수 있지만 사람의 태도를 바꾸기는 어렵습니다.", keywords: ["can be taught", "attitude"] },
  { id: "s6-34", part: 5, en: "I used to spend two hours a day driving to work.", ko: "저는 예전에 출근 운전에 하루 두 시간을 쓰곤 했습니다.", keywords: ["used to", "driving"] },
  { id: "s6-35", part: 5, en: "Thanks to that experience, I became more confident.", ko: "그 경험 덕분에 저는 더 자신감이 생겼습니다.", keywords: ["Thanks to", "confident"] },
  { id: "s6-36", part: 5, en: "If they don't do this, they may have problems later.", ko: "이렇게 하지 않으면 나중에 문제가 생길 수 있습니다.", keywords: ["If they don't", "later"] },
  { id: "s6-37", part: 5, en: "There are several advantages of living in a small town.", ko: "작은 도시에 사는 데는 여러 장점이 있습니다.", keywords: ["several advantages"] },
  { id: "s6-38", part: 5, en: "What I mean is that it's more practical.", ko: "제 말은 그것이 더 실용적이라는 것입니다.", keywords: ["What I mean", "practical"] },
  { id: "s6-39", part: "all", en: "Let me say that again.", ko: "다시 말씀드리겠습니다.", keywords: ["say that again"] },
  { id: "s6-40", part: "all", en: "On top of that, delivery is free.", ko: "게다가 배송도 무료입니다.", keywords: ["On top of that"] },
];
