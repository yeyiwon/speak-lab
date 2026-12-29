/**
 * Korean translations of the SPEAK LAB model answers, plus reusable phrases
 * (exact substrings of each answer) that are highlighted in the studio.
 * Highlights are the frames that transfer to other questions — not topic words.
 */
export interface AnswerNote {
  ko: string;
  key: string[];
}

export const ANSWER_NOTES: Record<string, AnswerNote> = {
  /* ───────── Part 2 ───────── */
  "p2-a-1": {
    ko: "이것은 붐비는 카페의 사진입니다. 가장 먼저 보이는 것은 카운터에서 음료를 주문하는 여자입니다. 그녀는 노란 스웨터를 입고 있습니다. 카운터 뒤에서는 앞치마를 두른 남자가 커피를 만들고 있습니다. 사진 오른쪽에는 두 사람이 원형 테이블에 앉아 이야기를 나누고 있습니다. 여유로운 오후인 것 같습니다.",
    key: ["This is a picture of", "The first thing I can see is", "She is wearing", "Behind the counter", "On the right side of the picture", "It seems like"],
  },
  "p2-a-2": {
    ko: "이 사진은 사무실에서 찍혔습니다. 사진 가운데에서 세 사람이 테이블에 둘러앉아 회의를 하고 있습니다. 왼쪽의 남자는 화면 속 차트를 가리키고 있습니다. 그 옆의 여자는 노트북으로 메모를 하고 있습니다. 배경에는 큰 창문과 화분 몇 개가 보입니다. 중요한 프로젝트를 논의하고 있는 것 같습니다.",
    key: ["This picture was taken in", "In the middle of the picture", "next to him", "In the background, I can see", "It seems like"],
  },
  "p2-b-1": {
    ko: "이것은 야외 시장의 사진입니다. 가장 먼저 보이는 것은 과일 가판대 뒤에 서 있는 상인입니다. 그는 모자를 쓰고 손님에게 봉투를 건네고 있습니다. 테이블 위에는 사과와 오렌지 상자가 많이 있습니다. 왼쪽에서는 장바구니를 든 여자가 채소를 보고 있습니다. 화창한 주말 아침처럼 보입니다.",
    key: ["This is a picture of", "The first thing I can see is", "He is wearing", "There are many", "On the left side", "It looks like"],
  },
  "p2-b-2": {
    ko: "이 사진은 공원에서 찍혔습니다. 앞쪽에서는 한 남자가 길을 따라 개를 산책시키고 있습니다. 사진 오른쪽에는 한 여자가 벤치에 앉아 책을 읽고 있습니다. 그녀 뒤로는 초록 잎이 달린 키 큰 나무들이 있습니다. 배경에는 건물 몇 채가 보입니다. 평화로운 하루인 것 같습니다.",
    key: ["This picture was taken in", "In the foreground", "On the right side of the picture", "Behind her, there are", "In the background, I can see", "It seems like"],
  },

  /* ───────── Part 3 ───────── */
  "p3-a-1": {
    ko: "저는 한 달에 한 번 정도 영화를 보러 가고, 보통 친구들과 함께 갑니다. 영화를 본 뒤 저녁을 먹으면서 영화 이야기를 하는 걸 좋아하기 때문입니다.",
    key: ["about once a month", "I usually go with", "because we like to"],
  },
  "p3-a-2": {
    ko: "저는 보통 액션 영화를 봅니다. 주된 이유는 긴 한 주의 업무가 끝난 뒤 스트레스를 푸는 데 도움이 되기 때문입니다.",
    key: ["I usually", "The main reason is that", "help me relieve stress"],
  },
  "p3-a-3": {
    ko: "저는 극장에서 영화 보는 것을 선호합니다. 우선 화면과 음향이 훨씬 좋아서 이야기에 정말 집중할 수 있습니다. 또한 집 밖에서 친구들과 시간을 보내기 좋은 방법입니다. 예를 들어 지난 주말에 친구들과 새 액션 영화를 봤는데, 휴대폰으로 보는 것보다 훨씬 신났습니다. 그래서 저는 극장을 선호합니다.",
    key: ["I prefer to", "First of all", "so I can really focus on", "Also, it's a good way to", "For example, last weekend", "much more exciting than", "That's why I prefer"],
  },
  "p3-b-1": {
    ko: "가장 가까운 식료품점은 제 아파트에서 5분 정도 거리라서 보통 걸어갑니다. 정말 편리합니다.",
    key: ["about five minutes away from", "so I usually", "It's really convenient"],
  },
  "p3-b-2": {
    ko: "저는 보통 일요일 아침에 장을 보러 갑니다. 가게가 붐비지 않고 채소가 신선하기 때문입니다.",
    key: ["I usually", "because the store isn't crowded"],
  },
  "p3-b-3": {
    ko: "가장 중요한 것은 가격이라고 생각합니다. 요즘 식품 가격이 오르고 있어서 장보기에서 돈을 아끼고 싶습니다. 또한 저렴한 가게는 할인과 특별 행사를 자주 합니다. 예를 들어 집 근처 가게는 주말마다 큰 세일을 해서 과일과 고기를 더 싼 가격에 살 수 있습니다. 그래서 저는 가격이 가장 중요하다고 생각합니다.",
    key: ["I think the most important thing is", "These days", "so I want to save money", "Also,", "For example,", "That's why I think"],
  },
  "p3-c-1": {
    ko: "저는 일주일에 세 번 정도 운동하고, 보통 퇴근 후 회사 근처 헬스장에 갑니다.",
    key: ["about three times a week", "I usually go to", "after work"],
  },
  "p3-c-2": {
    ko: "저는 달리기를 가장 좋아합니다. 간단하고 장비 없이 어디서든 할 수 있기 때문입니다.",
    key: ["I enjoy", "the most, because", "I can do it anywhere"],
  },
  "p3-c-3": {
    ko: "저는 다른 사람들과 함께 운동하는 것을 선호합니다. 우선 더 재미있어서 쉽게 지루해지지 않습니다. 또한 친구들이 제가 지쳤을 때도 계속하도록 동기를 줍니다. 예를 들어 지난달에 러닝 클럽에 가입했는데, 지금은 예전보다 훨씬 오래 달립니다. 그래서 저는 다른 사람들과 운동하는 걸 좋아합니다.",
    key: ["I prefer to", "First, it's more fun", "so I don't get bored easily", "Also,", "For example, last month", "much longer than before", "That's why I like"],
  },
  "p3-d-1": {
    ko: "저는 하루에 스마트폰을 네 시간 정도 사용하고, 주로 영상을 보고 메시지를 보내는 데 씁니다.",
    key: ["about four hours a day", "I mainly use it for"],
  },
  "p3-d-2": {
    ko: "마지막으로 새 휴대폰을 산 것은 작년이었고, 예전 휴대폰 배터리가 오래가지 않았기 때문입니다.",
    key: ["The last time I", "was last year", "because"],
  },
  "p3-d-3": {
    ko: "가장 중요한 기능은 배터리 수명이라고 생각합니다. 요즘 저는 은행 업무, 길 찾기, 업무 등 거의 모든 것을 휴대폰으로 합니다. 배터리가 꺼지면 아무것도 할 수 없습니다. 예를 들어 지난달 출장 중에 휴대폰이 꺼져서 호텔을 찾지 못했습니다. 그래서 저에게는 배터리 수명이 가장 중요합니다.",
    key: ["I think the most important", "These days", "for almost everything", "If the battery dies, I can't", "For example, last month", "That's why", "matters most to me"],
  },

  /* ───────── Part 4 ───────── */
  "p4-a-1": {
    ko: "오리엔테이션은 3월 9일 월요일 오전 9시에 시작하고, 302호에서 열릴 예정입니다.",
    key: ["begins at", "it will be held in"],
  },
  "p4-a-2": {
    ko: "죄송하지만 착오가 있는 것 같습니다. 10시 30분부터 11시 30분까지 예정되어 있던 '고객사 소개' 세션은 취소되었습니다.",
    key: ["I'm sorry, but there seems to be a mistake", "which was scheduled from", "has been canceled"],
  },
  "p4-a-3": {
    ko: "물론이죠. 점심 이후에는 세션이 두 개 있습니다. 먼저 오후 1시부터 2시 30분까지 IT팀이 진행하는 컴퓨터 시스템 설정 세션이 있습니다. 그다음 2시 30분부터 3시 30분까지 관리자들을 만날 수 있는 팀 미팅이 있습니다.",
    key: ["Sure. There are two sessions", "First, from", "there will be", "led by", "After that, from", "you will have"],
  },
  "p4-b-1": {
    ko: "봄 강좌는 4월 1일에 시작합니다. 3월 25일까지 온라인이나 안내 데스크에서 등록하실 수 있습니다.",
    key: ["start on", "You can register", "by March 25th"],
  },
  "p4-b-2": {
    ko: "걱정 마세요. 따로 구매하실 필요가 없습니다. 수채화 수업은 80달러이고 재료가 포함되어 있습니다.",
    key: ["Don't worry.", "You don't need to", "costs", "are included"],
  },
  "p4-b-3": {
    ko: "물론이죠. 평일 저녁에 들으실 수 있는 수업은 세 개입니다. 첫째, 초보자 요가는 월요일과 수요일 오후 7시부터 8시까지입니다. 둘째, 수채화는 화요일 6시 30분부터 8시 30분까지입니다. 마지막으로 사진 기초는 목요일 오후 7시부터 9시까지입니다.",
    key: ["Sure. There are three classes", "First,", "Second,", "Lastly,"],
  },
  "p4-c-1": {
    ko: "고객님의 항공편 KE 703은 월요일 오전 8시 30분에 서울을 출발해서 오전 10시 50분에 도쿄에 도착합니다.",
    key: ["leaves", "and it arrives in"],
  },
  "p4-c-2": {
    ko: "죄송하지만 화요일 오전 10시 공장 견학은 취소되어서 가실 필요가 없습니다.",
    key: ["I'm sorry, but", "has been canceled", "so you don't need to"],
  },
  "p4-c-3": {
    ko: "물론이죠. 화요일 오후에는 일정이 두 개 있습니다. 먼저 오후 1시에 사쿠라 레스토랑에서 고객과 점심을 드십니다. 그다음 오후 4시에 제품 발표를 하십니다.",
    key: ["Sure. There are two things scheduled for", "First, at", "you will have", "After that, at", "you will give"],
  },

  /* ───────── Part 5 ───────── */
  "p5-a-1": {
    ko: "저는 두 가지 이유로 대기업에서 일하는 것이 더 낫다는 데 동의합니다. 우선 대기업은 보통 더 높은 급여와 더 나은 복지를 제공합니다. 이는 직원들이 경제적으로 더 안정감을 느끼고 업무에 집중할 수 있다는 뜻입니다. 게다가 대기업은 교육 프로그램을 많이 제공해서 직원들이 역량을 키울 수 있습니다. 예를 들어 제 친구는 큰 전자 회사에 다니는데, 작년에 데이터 분석 무료 온라인 강의를 들었습니다. 덕분에 새 프로젝트를 이끌 수 있었습니다. 이러한 이유로 저는 대기업에서 일하는 것이 더 낫다고 생각합니다.",
    key: ["I agree that", "for two reasons", "First of all", "This means", "On top of that", "so workers can", "For example", "Thanks to this", "For these reasons, I think"],
  },
  "p5-b-1": {
    ko: "저는 신입사원에게는 좋은 의사소통 능력이 더 중요하다고 생각합니다. 우선 신입사원은 질문을 많이 하고 동료에게 배워야 합니다. 소통을 잘하면 회사에 훨씬 빨리 적응할 수 있습니다. 또한 요즘은 대부분의 일이 팀으로 이루어지기 때문에 생각을 명확하게 공유하는 것이 중요합니다. 예를 들어 처음 아르바이트를 시작했을 때 시스템 사용법을 몰랐지만, 매니저에게 정중하게 물어봐서 하루 만에 배웠습니다. 이러한 이유로 저는 의사소통 능력이 더 중요하다고 믿습니다.",
    key: ["I think", "are more important for", "First of all", "If they", "Also,", "these days", "it is important to", "For example, when I", "For these reasons, I believe"],
  },
  "p5-c-1": {
    ko: "제 생각에는 고등학생들에게 봉사활동을 의무화해야 합니다. 첫째, 봉사활동은 학생들이 책임감을 배우는 데 도움이 됩니다. 제시간에 도착하고 맡은 일을 끝내야 하는데, 이는 미래를 위한 좋은 연습입니다. 둘째, 다양한 배경의 사람들을 만날 기회를 줍니다. 예를 들어 저는 고등학생 때 지역 도서관에서 봉사하며 아이들에게 읽기를 가르쳤습니다. 그 경험으로 더 인내심 있고 자신감 있게 되었습니다. 그래서 저는 봉사활동이 의무여야 한다고 생각합니다.",
    key: ["In my opinion", "First,", "helps students learn", "which is good practice for", "Second, it gives them a chance to", "For example, when I was", "It made me more", "That's why I think"],
  },
  "p5-d-1": {
    ko: "저는 두 가지 이유로 재택근무를 선호합니다. 우선 출퇴근을 하지 않아도 되기 때문에 시간을 많이 아낄 수 있습니다. 예전에는 매일 지하철에서 거의 두 시간을 보냈습니다. 게다가 조용한 환경에서 더 잘 집중할 수 있습니다. 예를 들어 지난달 일주일간 재택근무를 했는데, 계획보다 이틀 일찍 보고서를 끝냈습니다. 이러한 이유로 저에게는 재택근무가 더 낫다고 생각합니다.",
    key: ["I prefer to", "for two reasons", "First of all", "I can save a lot of time because", "I used to", "On top of that", "For example, last month", "earlier than planned", "For these reasons, I think"],
  },
  "p5-e-1": {
    ko: "저는 온라인 수업이 교실 수업만큼 효과적이라는 데 동의합니다. 첫째, 학생들은 강의를 반복해서 볼 수 있어서 어려운 부분을 복습할 수 있습니다. 둘째, 언제 어디서나 공부할 수 있어서 시간이 절약됩니다. 예를 들어 저는 온라인 강의로 이 시험을 준비했습니다. 이해가 안 될 때마다 영상을 다시 재생했습니다. 덕분에 효율적으로 공부할 수 있었습니다. 그래서 저는 이 의견에 동의합니다.",
    key: ["I agree that", "as effective as", "First,", "again and again", "Second,", "anytime and anywhere", "which saves time", "For example,", "Whenever I", "Thanks to this", "That's why I agree with the statement"],
  },
  "p5-f-1": {
    ko: "저는 정직함이 좋은 리더의 가장 중요한 자질이라고 생각합니다. 리더가 정직하면 팀원들이 리더를 신뢰할 수 있습니다. 그 결과 팀이 더 원활하게 협력할 수 있습니다. 또한 정직한 리더는 실수를 인정하는데, 이는 건강한 업무 환경을 만듭니다. 예를 들어 예전 매니저는 항상 자신의 결정 이유를 설명했고, 모두가 그녀를 존중했습니다. 이러한 이유로 저는 정직함이 가장 중요하다고 믿습니다.",
    key: ["I think", "is the most important quality of", "If a leader is", "As a result", "Also,", "which creates", "For example, my former", "For these reasons, I believe", "matters most"],
  },

  /* ───────── v3 sets ───────── */
  "p2-c-1": {
    ko: "이 사진은 도서관에서 찍혔습니다. 가장 먼저 보이는 것은 책이 가득한 카트를 미는 여자입니다. 그녀는 안경과 초록색 카디건을 착용하고 있습니다. 사진 오른쪽에는 학생이 책상에 앉아 노트북으로 타자를 치고 있습니다. 배경에는 책으로 가득한 높은 책장들이 있습니다. 조용한 오후처럼 보입니다.",
    key: ["This picture was taken in", "The first thing I can see is", "She is wearing", "On the right side of the picture", "In the background, there are", "filled with", "It looks like"],
  },
  "p2-c-2": {
    ko: "이것은 기차역의 사진입니다. 사진 가운데에는 여행 가방을 든 남자가 승강장에 서 있습니다. 그는 휴대폰을 보고 있습니다. 그 옆에는 빨간 코트를 입은 여자가 기차를 기다리고 있습니다. 그들 뒤에는 파란 기차가 승강장에 서 있습니다. 벽에는 큰 시계도 있습니다. 남자에게 여행 가방이 있는 것으로 보아 여행을 가는 것 같습니다.",
    key: ["This is a picture of", "In the middle of the picture", "He is looking at", "Next to him", "is waiting for", "Behind them", "There is also", "I think they are"],
  },
  "p2-d-1": {
    ko: "이 사진은 교실에서 찍혔습니다. 사진 왼쪽에는 선생님이 칠판에 글을 쓰고 있습니다. 그녀는 흰 셔츠와 긴 치마를 입고 있습니다. 그 앞에는 학생 세 명이 책상에 앉아 있습니다. 그중 한 명은 손을 들고 있습니다. 벽에는 둥근 시계가 보입니다. 재미있는 수업을 하고 있는 것 같습니다.",
    key: ["This picture was taken in", "On the left side of the picture", "She is wearing", "In front of her", "One of them is", "On the wall, I can see", "It seems like"],
  },
  "p2-d-2": {
    ko: "이것은 도시 거리의 사진입니다. 가장 먼저 보이는 것은 자전거를 타는 남자입니다. 그는 노란 헬멧을 쓰고 있습니다. 왼쪽에는 한 여자가 쇼핑백을 들고 인도를 걷고 있습니다. 길을 따라 차 여러 대가 세워져 있습니다. 배경에는 알록달록한 간판이 있는 가게들이 있습니다. 전체적으로 밖에 있기 좋은 날처럼 보입니다.",
    key: ["This is a picture of", "The first thing I can see is", "He is wearing", "On the left side", "are parked along", "In the background, there are", "Overall, it looks like"],
  },
  "p3-e-1": {
    ko: "저는 대중교통을 거의 매일 이용하고, 보통 시내에 있는 사무실에 갑니다.",
    key: ["almost every day", "I usually go to"],
  },
  "p3-e-2": {
    ko: "저는 보통 음악을 듣거나 휴대폰으로 뉴스를 읽습니다. 그러면 시간이 더 빨리 갑니다.",
    key: ["I usually", "It helps"],
  },
  "p3-e-3": {
    ko: "저는 밤에 버스가 더 많아야 한다고 생각합니다. 첫째, 많은 사람이 늦게까지 일하는데 막차가 11시에 떠납니다. 또 택시는 돈이 너무 많이 듭니다. 예를 들어 지난주에 저는 막차를 놓쳐서 집에 가는 데 20달러를 냈습니다. 야간 버스가 더 있다면 사람들이 안전하게 다니고 돈도 아낄 수 있을 것입니다.",
    key: ["I think there should be more", "First,", "Also,", "For example, last week", "save money"],
  },
  "p3-f-1": {
    ko: "네, 집 근처에 좋은 커피숍이 있습니다. 걸어서 5분밖에 안 걸립니다.",
    key: ["Yes, there is", "It's only a five-minute walk"],
  },
  "p3-f-2": {
    ko: "보통 오전 10시 전에 덜 붐벼서 저는 일찍 가는 것을 좋아합니다.",
    key: ["It's usually less crowded", "so I like to"],
  },
  "p3-f-3": {
    ko: "네, 꼭 추천합니다. 첫째, 테이블이 커서 노트북을 편하게 쓸 수 있습니다. 또 음악이 조용하고 인터넷이 빠릅니다. 예를 들어 지난 일요일에 거기서 세 시간 동안 공부했는데 아무도 방해하지 않았습니다. 하지만 점심 이후에는 붐비니까 아침에 가는 게 좋습니다.",
    key: ["I would definitely recommend it", "First,", "Also,", "For example,", "so you should"],
  },
  "p3-g-1": {
    ko: "마지막으로 온라인에서 무언가를 산 것은 지난 주말입니다. 운동화 한 켤레를 샀습니다.",
    key: ["The last time I", "was last weekend"],
  },
  "p3-g-2": {
    ko: "네, 읽습니다. 후기에는 실제 사진이 있어서 사기 전에 크기와 색을 확인할 수 있습니다.",
    key: ["Yes, I do", "so I can check"],
  },
  "p3-g-3": {
    ko: "쉬운 반품이 가장 마음을 끕니다. 온라인에서 옷을 살 때는 입어 볼 수 없어서 가끔 맞지 않습니다. 반품이 쉬우면 걱정 없이 쇼핑할 수 있습니다. 예를 들어 지난달에 너무 큰 재킷을 주문했는데 가게에서 이틀 만에 무료로 바꿔 주었습니다. 그래서 지금도 거기서 쇼핑합니다.",
    key: ["would encourage me the most", "For example, last month", "That's why I"],
  },
  "p3-h-1": {
    ko: "저는 일주일에 두 번쯤 공원에 가고, 보통 산책을 하거나 자전거를 탑니다.",
    key: ["about twice a week", "I usually"],
  },
  "p3-h-2": {
    ko: "네, 그런 것 같습니다. 새 산책로와 벤치가 생겨서 주말에 더 많은 가족이 옵니다.",
    key: ["Yes, I think so", "There are new"],
  },
  "p3-h-3": {
    ko: "네, 도시가 공원에 돈을 더 써야 한다고 생각합니다. 첫째, 무료로 운동할 수 있어서 공원은 사람들이 건강을 유지하는 데 도움이 됩니다. 또 이웃이 만나기 좋은 장소입니다. 예를 들어 작년에 저희 도시에 작은 공원이 생겼는데, 지금 부모님은 매일 저녁 친구들과 거기서 산책하십니다. 그래서 공원에는 돈을 쓸 가치가 있다고 생각합니다.",
    key: ["I think cities should", "First,", "help people stay healthy", "Also,", "For example,", "That's why I think"],
  },
  "p3-i-1": {
    ko: "저는 지금 영어를 배우고 있고, 10년 정도 공부했습니다.",
    key: ["I'm learning", "I have studied it for about"],
  },
  "p3-i-2": {
    ko: "저는 보통 집 근처 도서관에서 공부하는데, 조용하고 집중이 더 잘되기 때문입니다.",
    key: ["I usually study at", "because it's quiet"],
  },
  "p3-i-3": {
    ko: "가장 좋은 방법은 자기 목소리를 녹음하는 것이라고 생각합니다. 첫째, 말할 때 알아차리지 못한 실수를 들을 수 있습니다. 또 녹음을 비교하며 발전을 볼 수 있습니다. 예를 들어 저는 한 달 동안 매일 답변을 하나씩 녹음했고, 같은 문법 실수를 하지 않게 되었습니다. 무료이고 어디서나 할 수 있습니다.",
    key: ["I think the best way is to", "First,", "Also,", "For example,", "you can do it anywhere"],
  },
  "p3-j-1": {
    ko: "형과 제가 집안일을 나눠서 하고, 매주 토요일 아침에 집을 청소합니다.",
    key: ["share the housework", "every Saturday morning"],
  },
  "p3-j-2": {
    ko: "저는 설거지를 가장 싫어하는데, 시간이 오래 걸리고 손이 건조해지기 때문입니다.",
    key: ["I dislike", "because it takes a long time"],
  },
  "p3-j-3": {
    ko: "네, 로봇이 집안일 대부분을 할 것이라고 생각합니다. 첫째, 기술은 매년 더 좋아지고 저렴해집니다. 또 사람들은 바빠서 여유 시간을 더 원합니다. 예를 들어 저는 작년에 로봇 청소기를 샀는데, 제가 일하는 동안 바닥을 청소해 줍니다. 곧 요리와 빨래를 하는 로봇도 나올 것이라고 믿습니다.",
    key: ["I think robots will", "First,", "Also,", "For example,", "I believe there will be"],
  },
  "p4-d-1": {
    ko: "세미나는 하버 호텔 2층에서 열리고, 첫 강연은 오전 9시 30분에 시작합니다.",
    key: ["will be held", "begins at"],
  },
  "p4-d-2": {
    ko: "아니요, 점심을 가져오실 필요가 없습니다. 참가비는 40달러이고 점심이 포함되어 있습니다.",
    key: ["you don't need to", "is included"],
  },
  "p4-d-3": {
    ko: "네. 니나 토레스는 혼자서 두 개의 세션을 진행합니다. 먼저 오전 9시 30분부터 10시 30분까지 고객 찾기에 대해 강연합니다. 점심 후에는 1시부터 2시까지 소셜 미디어 활용에 대해 또 강연합니다. 2시에는 패널 토론에도 참여합니다.",
    key: ["will lead two sessions", "First,", "After lunch,", "She will also"],
  },
  "p4-e-1": {
    ko: "그는 2016년에 레이크뷰 대학교에서 호텔 경영학 석사 학위를 받았습니다.",
    key: ["He got his master's degree in", "from"],
  },
  "p4-e-2": {
    ko: "네, 그럴 것 같습니다. 이력서에 따르면 그는 스페인어와 프랑스어가 유창합니다.",
    key: ["Yes, I think so", "According to his résumé", "he is fluent in"],
  },
  "p4-e-3": {
    ko: "네. 그는 호텔 두 곳에서 일했습니다. 먼저 2016년부터 2019년까지 시티 인에서 프런트 직원으로 일했습니다. 2019년부터는 선라이즈 호텔에서 부매니저로 일하고 있습니다.",
    key: ["He has worked at", "First, he worked as", "Since 2019, he has worked as"],
  },
  "p4-f-1": {
    ko: "첫 면접은 오전 9시 30분이고, 에이미 첸을 만나실 것입니다. 그녀는 회계사 자리에 지원했습니다.",
    key: ["The first interview is at", "you will meet", "is applying for"],
  },
  "p4-f-2": {
    ko: "사실 오전 면접은 두 개뿐입니다. 11시에 있던 줄리아 스톤의 면접이 취소되었습니다.",
    key: ["Actually, you have only", "has been canceled"],
  },
  "p4-f-3": {
    ko: "네. 영업 관리자 자리에는 지원자가 두 명 있습니다. 첫 번째는 로버트 디아스입니다. 면접은 오전 10시 15분이고 경력은 8년입니다. 다른 한 명은 로라 힐입니다. 오후 2시 15분에 만나시고 경력은 6년입니다.",
    key: ["There are two applicants for", "The first one is", "The other one is", "years of experience"],
  },
  "p4-g-1": {
    ko: "축제는 10월 10일 토요일이고 센트럴 파크에서 열립니다.",
    key: ["The festival is on", "it takes place in"],
  },
  "p4-g-2": {
    ko: "죄송하지만 중고 책 시장은 현금만 받습니다. 오후 3시 30분에 동문에서 시작하니 현금을 준비해 주세요.",
    key: ["I'm sorry, but", "so please bring"],
  },
  "p4-g-3": {
    ko: "물론입니다. 어린이 텐트에는 행사가 두 개 있고, 자녀분들은 둘 다 참여할 수 있습니다. 먼저 오전 11시에 4~7세를 위한 그림책 읽기가 있습니다. 그다음 오후 2시에는 자기만의 책을 만들 수 있습니다. 재료비는 5달러입니다.",
    key: ["There are two events", "First, there is", "After that,", "It costs"],
  },
  "p5-g-1": {
    ko: "저는 두 가지 이유로 직원이 근무 시간을 스스로 정할 수 있어야 한다는 데 동의합니다. 먼저 사람마다 가장 잘 집중할 수 있는 시간이 다릅니다. 이는 더 짧은 시간에 더 많은 일을 끝낼 수 있다는 뜻입니다. 또 일과 가정의 균형을 맞추는 데 도움이 됩니다. 예를 들어 저희 언니에게는 어린 아들이 있는데 매일 아침 스트레스를 받곤 했습니다. 회사가 10시에 출근하게 해 준 뒤로 아이를 학교에 데려다주고 좋은 기분으로 출근할 수 있었습니다. 일도 더 잘하게 되었습니다. 이런 이유로 이 의견에 동의합니다.",
    key: ["I agree that", "for two reasons", "First of all,", "This means", "Also, it helps people", "For example,", "used to", "was able to", "For these reasons,"],
  },
  "p5-h-1": {
    ko: "저는 고등학교에서 돈 관리하는 법을 가르쳐야 한다는 데 동의합니다. 먼저 학생들은 졸업하고 곧 이 능력이 필요해집니다. 일찍 배우면 나중에 심각한 문제를 피할 수 있습니다. 게다가 많은 부모가 너무 바빠서 집에서 가르치지 못합니다. 예를 들어 저는 첫 직장을 얻었을 때 예산 짜는 법을 몰라서 월급을 거의 다 옷과 음식에 썼습니다. 저축을 시작하는 데 1년이 걸렸습니다. 학교에서 배웠다면 훨씬 더 많이 모았을 것입니다. 그래서 이 생각에 동의합니다.",
    key: ["I agree that", "First of all,", "On top of that,", "For example, when I", "It took me", "That's why I agree"],
  },
  "p5-i-1": {
    ko: "저는 혼자보다 팀으로 일하는 것을 더 좋아합니다. 주된 이유는 사람들이 서로 다른 생각을 나눌 수 있기 때문입니다. 그 결과 더 나은 해결책을 찾을 수 있습니다. 또 다른 사람과 함께 일하면 어려운 일이 덜 힘듭니다. 예를 들어 대학생 때 큰 발표를 준비해야 했습니다. 저는 디자인은 잘했지만 사람들 앞에서 말하는 것이 두려웠습니다. 팀원 한 명이 말을 아주 잘해서 일을 나누었고, 반에서 가장 좋은 점수를 받았습니다. 혼자 했다면 훨씬 어려웠을 것입니다. 이런 이유로 팀으로 일하는 것을 더 좋아합니다.",
    key: ["I prefer to", "The main reason is that", "As a result,", "Also,", "For example, when I was in college", "One of my", "For these reasons,"],
  },
  "p5-j-1": {
    ko: "작은 도시에 살면 여러 장점이 있습니다. 먼저 집값이 큰 도시보다 훨씬 적게 듭니다. 이는 더 넓은 집에 살면서 돈을 아낄 수 있다는 뜻입니다. 또 다른 장점은 작은 도시가 조용하고 교통량이 적어서 사람들이 더 편안하다는 것입니다. 예를 들어 삼촌은 2년 전에 서울에서 바닷가 근처 작은 도시로 이사했습니다. 예전에는 하루 두 시간을 운전해서 출근했지만, 지금은 10분 만에 사무실까지 걸어갑니다. 전보다 훨씬 건강하고 행복해 보입니다. 이런 이유로 작은 도시는 살기 아주 좋은 곳이라고 생각합니다.",
    key: ["There are several advantages of", "First of all,", "This means", "Another advantage is that", "For example,", "used to", "For these reasons,"],
  },
  "p5-k-1": {
    ko: "저는 신입 직원을 뽑을 때 긍정적인 태도가 가장 중요하다고 생각합니다. 첫째, 기술은 가르칠 수 있지만 사람의 태도를 바꾸기는 어렵습니다. 배우고 싶어 하는 사람은 빨리 발전합니다. 둘째, 긍정적인 사람은 팀 전체가 더 잘 일하게 만듭니다. 예를 들어 작년에 새 동료가 저희 팀에 들어왔습니다. 그녀는 저희 분야의 경험이 없었지만 항상 질문하고 도와준 사람들에게 고마워했습니다. 석 달 뒤에는 일을 아주 잘 알게 되었고 모두가 그녀와 일하는 것을 즐거워했습니다. 그래서 태도가 경험이나 학위보다 더 중요하다고 믿습니다.",
    key: ["I think a positive attitude is the most important", "First,", "Second,", "For example,", "That's why I believe", "matters more than"],
  },
  "p5-l-1": {
    ko: "저는 두 가지 이유로 전자책을 더 좋아합니다. 먼저 들고 다니기 쉽습니다. 작은 기기 하나에 책 수백 권을 넣을 수 있어서 어디서나 읽을 수 있습니다. 게다가 전자책은 보통 종이책보다 저렴합니다. 예를 들어 저는 매일 무거운 책 두 권을 가방에 넣고 다녀서 어깨가 자주 아팠습니다. 지난겨울에 전자책 단말기를 샀습니다. 그 뒤로 지하철에서 책을 스무 권 넘게 읽었고 집의 공간도 많이 아꼈습니다. 이런 이유로 저에게는 전자책이 더 나은 선택입니다.",
    key: ["I prefer to", "for two reasons", "First of all,", "On top of that,", "For example, I used to", "Since then, I have", "For these reasons,"],
  },
};

/** Splits an answer into plain / highlighted chunks for the given reusable phrases (first match wins, no overlaps). */
export function highlight(text: string, phrases: string[]): { t: string; hi: boolean }[] {
  const ranges: [number, number][] = [];
  for (const p of [...phrases].sort((a, b) => b.length - a.length)) {
    let from = 0;
    for (let i = text.indexOf(p, from); i !== -1; i = text.indexOf(p, from)) {
      const end = i + p.length;
      if (!ranges.some(([a, b]) => i < b && end > a)) ranges.push([i, end]);
      from = end;
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const out: { t: string; hi: boolean }[] = [];
  let pos = 0;
  for (const [a, b] of ranges) {
    if (a > pos) out.push({ t: text.slice(pos, a), hi: false });
    out.push({ t: text.slice(a, b), hi: true });
    pos = b;
  }
  if (pos < text.length) out.push({ t: text.slice(pos), hi: false });
  return out;
}
