import type { Unit } from "./types";

const IIBC_FORMAT = { label: "IIBC, TOEIC Speaking Test Format", url: "https://www.iibc-global.org/english/toeic/test/speaking/about/format.html" };

export const SPEAKING_UNITS: Unit[] = [
  {
    id: "p3",
    part: 3,
    title: "Part 3 듣고 답하기",
    short: "Part 3 질문",
    intro: "준비가 3초뿐이라 질문을 되받아 첫 문장을 만드는 것이 핵심이에요.",
    paragraphs: [
      {
        id: "p3-mirror",
        title: "질문을 되받아 첫 문장 만들기",
        key: "질문의 단어를 그대로 가져와 주어만 I로 바꾸면 첫 문장이 끝나요.",
        easy: {
          lead: "공을 받아서 그대로 되던지는 거예요. 새 공을 찾을 필요가 없어요.",
          text: [
            "“How often do you go to a café?”를 들으면 go to a café를 그대로 가져와 “I go to a café about twice a week.”라고 해요.",
            "질문에 물음이 두 개면 답도 두 개예요. 첫 문장에 둘 다 넣고, 남는 시간에 이유를 붙이세요.",
          ],
        },
        fig: { k: "flow", items: [["질문 단어 가져오기", "go to a café"], ["물은 것에 답하기", "twice a week, with my sister"], ["이유 한 줄", "because it's quiet"]] },
        table: {
          head: ["질문", "첫 문장"],
          rows: [
            ["How often do you eat out?", "I ==eat out== about once a week."],
            ["When was the last time you took a train?", "==The last time I took a train== was last month."],
            ["What kind of music do you like?", "==I like== quiet piano music."],
            ["Is there a park near your home?", "==Yes, there is a park near my home.=="],
          ],
        },
        drills: [
          { q: "How often do you cook at home?", en: "I cook at home about three times a week.", tip: "cook at home을 그대로 가져왔어요." },
          { q: "When was the last time you bought a book?", en: "The last time I bought a book was about two weeks ago." },
          { q: "How do you usually get to work, and how long does it take?", en: "I usually get to work by subway, and it takes about forty minutes.", tip: "물은 것이 두 개예요: 방법과 시간." },
          { q: "What is your favorite season, and why?", en: "My favorite season is fall because the weather is cool and dry." },
        ],
      },
      {
        id: "p3-wh",
        title: "의문사마다 답의 모양이 있어요",
        key: "의문사를 듣는 순간 어떤 말로 답할지 정해져요. 첫 단어만은 꼭 잡으세요.",
        easy: {
          lead: "When을 들었는데 장소를 말하면 아무리 유창해도 엉뚱한 답이에요.",
          text: ["화면에 질문이 글로도 보이니까 의문사를 눈으로 한 번 더 확인하세요. 의문사 옆에 답의 모양을 떠올리는 연습을 하면 3초가 충분해져요."],
        },
        table: {
          head: ["의문사", "답의 모양", "바로 쓰는 말"],
          rows: [
            ["How often", "횟수", "==once a week==, ==every other day==, hardly ever"],
            ["How long", "길이", "==for about an hour==, since last year"],
            ["When", "때", "==on weekends==, in the evening, last month"],
            ["Where", "장소", "==near my house==, at a shop downtown"],
            ["Who ... with", "사람", "==with my coworkers==, by myself"],
            ["How much", "돈", "==about ten dollars==, less than I expected"],
            ["What kind", "종류", "==short comedy videos==, simple Korean food"],
            ["Which / prefer", "선택", "==I prefer A to B== because..."],
          ],
        },
        drills: [
          { q: "How long have you lived in your current home?", en: "I have lived in my current home for about five years.", tip: "How long have you는 have + p.p.로 받아요." },
          { q: "Where do you usually buy your clothes?", en: "I usually buy my clothes online because it's cheaper." },
          { q: "Who do you usually have lunch with?", en: "I usually have lunch with my coworkers." },
          { q: "How much do you usually spend on coffee?", en: "I usually spend about five dollars a day on coffee." },
          { q: "이틀에 한 번을 영어로?", en: "Every other day." },
        ],
      },
      {
        id: "p3-fifteen",
        title: "15초는 두 문장",
        key: "답 한 문장과 이유나 자세한 내용 한 문장이면 15초가 차요.",
        easy: {
          lead: "단답으로 끝내면 할 말이 없는 사람처럼 들려요. 한마디만 더 붙이세요.",
          text: ["한 문장 뒤에 붙일 것은 세 가지 중 하나면 돼요. 왜 그런지, 언제 그런지, 누구와 그런지. 가장 먼저 떠오르는 것을 고르세요."],
        },
        fig: { k: "time", items: [["답", 7, "물은 것 전부"], ["이유나 자세한 내용", 7, "한 문장"], ["여유", 1]] },
        ex: [
          { en: "I usually read news on my phone. ==It's convenient because== I can read it on the bus.", ko: "보통 휴대폰으로 뉴스를 읽어요. 버스에서 읽을 수 있어서 편해요." },
          { en: "I go to the gym near my office. ==I usually go there right after work== with a coworker.", ko: "회사 근처 헬스장에 가요. 보통 퇴근하자마자 동료와 가요." },
        ],
        drills: [
          { q: "Do you usually bring your lunch to work or school?", en: "No, I don't. I usually eat at a nearby restaurant because I don't have time to cook." },
          { q: "What do you usually do on Friday nights?", en: "I usually stay home and watch a movie. I'm often tired after a long week." },
          { q: "Would you ever take a cooking class? Why or why not?", en: "Yes, I would. I want to learn how to make healthy meals at home." },
        ],
      },
      {
        id: "p3-thirty",
        title: "30초는 이유 두 개와 예시",
        key: "7번은 입장, 이유 둘, 짧은 예시, 마무리 순서로 다섯 문장 안팎이에요.",
        easy: {
          lead: "11번의 작은 버전이에요. 여기서 익힌 뼈대를 11번에서 그대로 써요.",
          text: ["이유를 두 개 찾기 어려우면 하나를 말하고 예시를 길게 하세요. 뻔한 이유라도 끝까지 이어 말하는 쪽이 중간에 멈추는 것보다 나아요."],
        },
        fig: { k: "time", items: [["입장", 4], ["이유 1", 7], ["이유 2", 7], ["예시", 9], ["마무리", 3]] },
        ex: [
          { en: "==I prefer to== shop at small local stores.", ko: "저는 작은 동네 가게에서 사는 것을 더 좋아해요." },
          { en: "==First,== the staff are friendly and give good advice.", ko: "첫째, 직원이 친절하고 조언을 잘해 줘요." },
          { en: "==Also,== they are close to my home, so I can walk there.", ko: "또 집에서 가까워서 걸어갈 수 있어요." },
          { en: "==For example,== the owner of a shoe shop near my house helped me find comfortable shoes.", ko: "예를 들어 집 근처 신발 가게 주인이 편한 신발을 찾아 줬어요." },
          { en: "==That's why== I like local stores.", ko: "그래서 저는 동네 가게를 좋아해요." },
        ],
        drills: [
          { q: "Do you prefer to travel alone or with friends? 입장과 이유 하나를 말해 보세요", en: "I prefer to travel with friends because we can share the cost and enjoy the trip together." },
          { q: "What is the best way to learn about a new restaurant? 이유까지 말해 보세요", en: "I think the best way is to read online reviews. They show real photos and honest opinions." },
          { q: "예시를 시작하는 표현과 마무리하는 표현은?", en: "For example, last month I tried it myself. That's why I think so." },
          { q: "Which is more important in a hotel, location or price?", en: "I think location is more important. If a hotel is near a station, I can save a lot of time." },
        ],
      },
      {
        id: "p3-topic",
        title: "주제별로 꺼내 쓸 재료",
        key: "일상 주제마다 내 답을 한 줄씩 정해 두면 시험장에서 고민하지 않아요.",
        easy: {
          lead: "사실이 아니어도 괜찮아요. 말하기 쉬운 답이 좋은 답이에요.",
          text: ["영화를 안 보더라도 “I watch a movie about once a month.”라고 말하면 이야기가 이어져요. “I don't watch movies.”로 끝내면 뒤에 붙일 말이 없어요."],
        },
        table: {
          head: ["주제", "미리 정해 둘 답"],
          rows: [
            ["쇼핑", "I shop online ==because I can compare prices==."],
            ["교통", "I take the subway ==because it's always on time==."],
            ["음식", "I eat out with my family ==to celebrate birthdays==."],
            ["운동", "I walk along the river ==to relieve stress==."],
            ["휴대폰, 인터넷", "I use my phone ==to check messages and watch videos==."],
            ["집, 동네", "My neighborhood is ==quiet and close to a park==."],
            ["여행", "I like short trips ==because they don't cost much==."],
            ["책, 영화, 음악", "I listen to music ==when I want to focus==."],
          ],
        },
        body: ["표의 주제는 SPEAK LAB이 고른 일상 주제예요. 실제 출제 비율을 뜻하지 않아요."],
        drills: [
          { q: "교통: 지하철을 타는 이유까지", en: "I usually take the subway because it's always on time." },
          { q: "운동: 스트레스를 풀려고 강변을 걸어요", en: "I walk along the river to relieve stress." },
          { q: "동네: 조용하고 공원에서 가까워요", en: "My neighborhood is quiet and close to a park." },
          { q: "여행: 돈이 많이 들지 않아 짧은 여행을 좋아해요", en: "I like short trips because they don't cost much." },
        ],
      },
    ],
    sources: [IIBC_FORMAT],
  },
  {
    id: "p4",
    part: 4,
    title: "Part 4 표 보고 답하기",
    short: "Part 4 표",
    intro: "답이 모두 화면에 있어요. 어디를 볼지와 단어를 문장으로 바꾸는 법만 익히면 돼요.",
    paragraphs: [
      {
        id: "p4-read",
        title: "표 읽기 45초",
        key: "맨 위의 날짜와 장소, 취소나 변경 표시, 겹치는 항목 순서로 봐요.",
        easy: {
          lead: "문제를 미리 맞혀 보는 45초예요. 눈에 띄는 것이 문제가 되기 쉬워요.",
          text: [
            "8번은 맨 위쪽 기본 정보, 9번은 바뀐 것이나 헷갈릴 만한 것, 10번은 조건에 맞는 여러 항목을 묻는 흐름으로 연습하세요.",
            "읽으면서 표의 단어를 작은 소리로 말해 두면 나중에 이름과 숫자에서 걸리지 않아요.",
          ],
        },
        fig: { k: "flow", items: [["맨 위", "날짜, 장소, 비용"], ["튀는 곳", "취소, 변경, 괄호"], ["묶이는 것", "오전/오후, 같은 사람"], ["맨 아래", "참고 사항"]] },
        drills: [
          { q: "표를 받으면 가장 먼저 볼 곳은?", ans: "맨 위의 제목, 날짜, 장소예요." },
          { q: "CANCELED 표시가 있으면 무엇을 준비하나요?", ans: "‘그대로 하나요?’라는 질문에 아니라고 고쳐 주는 답이에요." },
          { q: "같은 사람이 맡은 순서가 두 개 보여요. 왜 표시해 두나요?", ans: "10번에서 그 사람이 맡은 것을 모두 물을 수 있어서예요." },
        ],
      },
      {
        id: "p4-sentence",
        title: "표를 문장으로 바꾸기",
        key: "시간은 at, 요일과 날짜는 on, 방과 도시는 in을 붙이고 will be로 이어요.",
        easy: {
          lead: "표는 단어 조각이에요. 전치사와 동사가 조각을 붙이는 풀이에요.",
          text: ["‘2:00 / Sales Workshop / Room B’를 그대로 읽으면 목록이에요. “The sales workshop will be held at 2 o'clock in Room B.”라고 하면 문장이 돼요."],
        },
        table: {
          head: ["정보", "붙이는 말", "예"],
          rows: [
            ["시각", "==at==", "at 10:30"],
            ["날짜, 요일", "==on==", "on Tuesday, on May 3rd"],
            ["달, 해, 오전", "==in==", "in July, in the morning"],
            ["방, 도시", "==in==", "in Room 204, in Busan"],
            ["건물, 주소", "==at==", "at the Grand Hotel"],
            ["시작과 끝", "==from ... to==", "from 1 to 2:30"],
            ["마감", "==by==", "by March 25th"],
            ["담당자", "==led by==, ==given by==", "a workshop led by Dana Cole"],
          ],
        },
        ex: [
          { en: "The opening speech ==will be given by== Dana Cole ==at== 9 a.m.", ko: "개회사는 오전 9시에 데이나 콜이 해요." },
          { en: "The workshop ==will be held in== Room B ==from== 2 ==to== 3:30.", ko: "워크숍은 2시부터 3시 30분까지 B실에서 열려요." },
        ],
        drills: [
          { q: "10:00 / Team Meeting / Room 5", en: "The team meeting will be held at ten o'clock in Room 5." },
          { q: "June 12 / Grand Hotel / Annual Dinner", en: "The annual dinner will be held on June twelfth at the Grand Hotel." },
          { q: "1:00~2:30 / Design Workshop / Mark Lee", en: "Mark Lee will lead a design workshop from one to two thirty." },
          { q: "등록 마감: March 25", en: "You need to register by March twenty-fifth." },
          { q: "요일 앞에는 at, on, in 중 무엇을 쓰나요?", ans: "on이에요. on Tuesday." },
        ],
      },
      {
        id: "p4-fixing",
        title: "8번과 9번: 알려 주기와 고쳐 주기",
        key: "9번에서 상대가 잘못 알고 있으면 먼저 아니라고 말하고 맞는 정보를 줘요.",
        easy: {
          lead: "안내 데스크 직원이 되어 전화를 받는다고 생각하세요.",
          text: [
            "“I'm afraid that's not correct.”처럼 답의 방향을 먼저 알려 주면 뒤에서 조금 막혀도 뜻이 전해져요.",
            "고칠 때는 표에 있는 정보만 말하세요. 왜 바뀌었는지는 표에 없으니 지어내지 않아도 돼요.",
          ],
        },
        table: {
          head: ["상황", "첫마디"],
          rows: [
            ["잘못 알고 있음", "==I'm sorry, but== that's not correct."],
            ["취소됨", "==Unfortunately,== that session has been canceled."],
            ["시간이 바뀜", "==Actually,== it has been moved to 3 p.m."],
            ["걱정하지 않아도 됨", "==Don't worry.== Lunch is included."],
            ["맞게 알고 있음", "==Yes, that's right.== It starts at 9."],
          ],
        },
        ex: [
          { en: "I'm sorry, but that's not correct. The tour starts at 11, not at 10.", ko: "죄송하지만 그렇지 않아요. 투어는 10시가 아니라 11시에 시작해요." },
          { en: "Don't worry. Parking is free for all guests.", ko: "걱정하지 마세요. 모든 손님은 주차가 무료예요." },
        ],
        drills: [
          { q: "I heard the tour begins at 10. Is that right? (표: 11시)", en: "I'm sorry, but that's not correct. The tour begins at eleven." },
          { q: "Do I have to pay for lunch? (표: 점심 포함)", en: "No, you don't. Lunch is included in the fee." },
          { q: "Is the photo class still on Thursday? (표: 금요일로 변경)", en: "Actually, the photo class has been moved to Friday." },
          { q: "Can I still attend the 2 o'clock lecture? (표: 취소)", en: "Unfortunately, the two o'clock lecture has been canceled." },
        ],
      },
      {
        id: "p4-list",
        title: "10번: 여러 개를 차례로",
        key: "몇 개인지 먼저 말하고 First, Then, Finally로 하나씩 문장을 만들어요.",
        easy: {
          lead: "개수를 먼저 말하면 듣는 사람도 나도 길을 잃지 않아요.",
          text: [
            "질문을 처음 들을 때는 조건만 잡으세요. ‘오후’, ‘마크가 맡은 것’, ‘초보자용’ 같은 말이에요. 두 번째에는 표에서 해당하는 줄을 찾아요.",
            "세 개를 다 말하는 것이 목표니까 한 항목에 오래 머물지 마세요. 시간, 제목, 담당자만 넣으면 돼요.",
          ],
        },
        fig: { k: "time", items: [["개수", 5, "There are two..."], ["첫 번째", 10], ["두 번째", 10], ["마무리", 5, "남으면"]] },
        ex: [
          { en: "==There are two== classes for beginners.", ko: "초보자를 위한 수업은 두 개예요." },
          { en: "==First,== there is a drawing class on Mondays at 6 p.m.", ko: "먼저 월요일 오후 6시에 그림 수업이 있어요." },
          { en: "==The other one is== a pottery class on Fridays at 7 p.m.", ko: "다른 하나는 금요일 오후 7시 도예 수업이에요." },
        ],
        drills: [
          { q: "오후 일정이 두 개라고 시작해 보세요", en: "There are two sessions scheduled for the afternoon." },
          { q: "첫 번째: 1시, 마케팅 강연, Anna Bell", en: "First, at one o'clock, Anna Bell will give a talk on marketing." },
          { q: "그다음: 3시, 그룹 토론", en: "Then, at three o'clock, there will be a group discussion." },
          { q: "10번을 처음 들을 때 잡아야 하는 것은?", ans: "조건이에요. 오후, 특정 사람, 특정 요일처럼 고르는 기준이요." },
        ],
      },
      {
        id: "p4-kinds",
        title: "표의 종류별 동사",
        key: "일정표가 아닌 표도 있어요. 종류마다 자주 쓰는 동사를 하나씩 준비해요.",
        easy: {
          lead: "표가 바뀌어도 보는 순서는 같고 동사만 달라져요.",
          text: ["이력서라면 graduated와 worked, 출장이라면 depart와 arrive를 써요. 과거의 일인지 앞으로의 일인지도 함께 확인하세요."],
        },
        table: {
          head: ["표", "자주 쓰는 문장"],
          rows: [
            ["행사, 회의 일정", "It ==will be held== in the main hall."],
            ["수업 목록", "The class ==is taught by== Rosa Kim. It ==costs== $60."],
            ["출장, 여행 일정", "You ==will depart== at 8 and ==arrive== at 10."],
            ["이력서", "She ==graduated from== Lake University. She ==has worked== there ==since== 2021."],
            ["면접 일정", "You ==will interview== Paul Hart at 2 p.m."],
            ["주문서", "You ==ordered== twenty chairs. They ==will be delivered== on Monday."],
          ],
        },
        drills: [
          { q: "이력서: Lake University 졸업, 전공 경제학", en: "He graduated from Lake University with a degree in economics." },
          { q: "이력서: 2021년부터 지금까지 Green Bank", en: "She has worked at Green Bank since twenty twenty-one." },
          { q: "출장: 8:00 서울 출발, 9:10 부산 도착", en: "You will depart from Seoul at eight and arrive in Busan at nine ten." },
          { q: "주문서: 의자 20개, 월요일 배송", en: "Twenty chairs will be delivered on Monday." },
        ],
      },
    ],
    sources: [IIBC_FORMAT],
  },
  {
    id: "p5",
    part: 5,
    title: "Part 5 의견 말하기",
    short: "Part 5 의견",
    intro: "60초를 혼자 채우는 문제예요. 입장 하나, 이유 둘, 예시 하나로 나누면 짧은 말의 연속이 돼요.",
    paragraphs: [
      {
        id: "p5-frame",
        title: "60초의 뼈대",
        key: "입장, 이유 1과 결과, 이유 2, 예시, 결론. 여덟 문장 안팎이면 충분해요.",
        easy: {
          lead: "60초짜리 말 하나가 아니라 10초짜리 말 여섯 개예요.",
          text: [
            "준비 45초에 문장을 다 쓰려고 하지 마세요. 입장과 이유 두 개, 예시에 나올 사람과 장소만 단어로 적으면 돼요.",
            "예시가 가장 길어요. 이야기는 이미 아는 순서대로 말하면 되니까 시간을 채우기도 쉬워요.",
          ],
        },
        fig: { k: "time", items: [["입장", 6], ["이유 1 + 결과", 15], ["이유 2", 10], ["예시", 22], ["결론", 7]] },
        ex: [
          { en: "==I think== learning to cook is useful for young people ==for two reasons==.", ko: "요리를 배우는 것은 두 가지 이유로 젊은 사람에게 유용하다고 생각해요." },
          { en: "==First of all,== it helps them save money. ==This means== they can spend more on other things.", ko: "먼저 돈을 아끼게 해 줘요. 그만큼 다른 곳에 더 쓸 수 있어요." },
          { en: "==Also,== homemade food is usually healthier.", ko: "또 집에서 만든 음식이 대체로 건강해요." },
          { en: "==For example, when I== started living alone, I ate out every day. I spent too much money and felt tired. After I learned some simple recipes, I saved about a hundred dollars a month.", ko: "예를 들어 자취를 시작했을 때 매일 밖에서 먹었어요. 돈을 많이 쓰고 피곤했죠. 간단한 요리를 배운 뒤로 한 달에 100달러쯤 아꼈어요." },
          { en: "==For these reasons,== I think everyone should learn to cook.", ko: "이런 이유로 모두가 요리를 배워야 한다고 생각해요." },
        ],
        drills: [
          { q: "60초 답변의 다섯 단계는?", ans: "입장, 이유 1과 결과, 이유 2, 예시, 결론이에요." },
          { q: "준비 45초에 적을 것은?", ans: "입장, 이유 두 개, 예시의 사람과 장소를 단어로만 적어요." },
          { q: "두 가지 이유로 동의한다고 시작해 보세요", en: "I agree with this statement for two reasons." },
          { q: "결론을 말해 보세요: 이런 이유로 온라인 회의가 더 낫다고 생각해요", en: "For these reasons, I think online meetings are better." },
        ],
      },
      {
        id: "p5-open",
        title: "질문 유형별 첫 문장",
        key: "동의인지, 둘 중 하나인지, 여럿 중 하나인지 보고 첫 문장을 바로 골라요.",
        easy: {
          lead: "진짜 내 생각보다 이유가 빨리 떠오르는 쪽을 고르세요.",
          text: ["시험은 생각의 옳고 그름이 아니라 말하기를 봐요. 5초 안에 이유 두 개가 떠오르는 쪽이 오늘의 내 의견이에요. 고른 뒤에는 바꾸지 마세요."],
        },
        table: {
          head: ["유형", "질문의 신호", "첫 문장"],
          rows: [
            ["찬성, 반대", "Do you agree or disagree...", "==I agree that== + 문장"],
            ["둘 중 선택", "Which do you prefer...", "==I prefer== A ==to== B"],
            ["셋 중 선택", "Choose one of the following...", "==I think== A ==is the most important=="],
            ["장단점", "What are the advantages of...", "==There are several advantages of== A"],
            ["열린 의견", "What is your opinion...", "==In my opinion,== + 문장"],
          ],
        },
        drills: [
          { q: "Do you agree or disagree? Children should learn to manage money at school. (동의)", en: "I agree that children should learn to manage money at school." },
          { q: "Which do you prefer, a fixed schedule or a flexible schedule? (유연한 쪽)", en: "I prefer a flexible schedule to a fixed schedule." },
          { q: "What are the advantages of living in a small town?", en: "There are several advantages of living in a small town." },
          { q: "Choose one: salary, coworkers, or location. (동료)", en: "I think having good coworkers is the most important." },
        ],
      },
      {
        id: "p5-reason",
        title: "이유는 다섯 상자에서 꺼내요",
        key: "시간, 돈, 건강, 관계, 성장. 어떤 주제든 이 가운데 두 개는 맞아요.",
        easy: {
          lead: "이유를 새로 짓지 말고 서랍에서 꺼내세요.",
          text: [
            "주제가 ‘재택근무’라면 시간(출퇴근), 돈(교통비), 건강(잠)이 맞아요. ‘팀 프로젝트’라면 관계(대화), 성장(배움)이 맞아요.",
            "이유만 말하면 짧게 끝나니까 ‘그래서 어떻게 되는지’를 꼭 붙이세요. This means나 As a result가 그 연결이에요.",
          ],
        },
        table: {
          head: ["상자", "이유", "결과 붙이기"],
          rows: [
            ["시간", "It ==saves a lot of time==.", "This means people can focus on more important things."],
            ["돈", "It ==costs less==.", "As a result, they can save money for the future."],
            ["건강", "It ==helps people relieve stress==.", "So they feel better and have more energy."],
            ["관계", "It ==helps people get along==.", "As a result, they can work together smoothly."],
            ["성장", "It ==gives people a chance to learn==.", "This means they can do their jobs better."],
          ],
        },
        ex: [
          { en: "It ==saves a lot of time==. ==This means== employees can finish work earlier and spend time with their families.", ko: "시간을 많이 아껴 줘요. 직원이 일을 더 일찍 끝내고 가족과 시간을 보낼 수 있다는 뜻이에요." },
        ],
        drills: [
          { q: "시간 상자: 재택근무 이유와 결과", en: "Working from home saves a lot of time. This means people can sleep more and feel less tired." },
          { q: "관계 상자: 회사 체육대회 이유와 결과", en: "Sports events help employees get along. As a result, they can work together smoothly." },
          { q: "성장 상자: 아르바이트 이유와 결과", en: "A part-time job gives students a chance to learn. This means they can prepare for their future careers." },
          { q: "돈 상자: 중고 물건 이유와 결과", en: "Used items cost less. As a result, people can save money for the future." },
          { q: "다섯 상자의 이름은?", ans: "시간, 돈, 건강, 관계, 성장이에요." },
        ],
      },
      {
        id: "p5-example",
        title: "예시는 짧은 이야기로",
        key: "언제, 무슨 일이 있었고, 그래서 어떻게 됐는지 세 문장이면 돼요.",
        easy: {
          lead: "일반적인 말을 반복하지 말고 한 사람의 하루를 보여 주세요.",
          text: [
            "“사람들은 스트레스를 풀 수 있다”를 또 말하는 것은 예시가 아니에요. “작년에 내 친구는 매일 야근했는데...”가 예시예요.",
            "예시는 지난 일이니까 동사를 과거로 쓰세요. 말하다 보면 현재와 섞이기 쉬워요.",
          ],
        },
        fig: { k: "flow", items: [["언제, 누가", "When I was in college, I..."], ["무슨 일", "had to / started / worked with..."], ["결과", "Thanks to that, I was able to..."]] },
        ex: [
          { en: "==When I was in college==, I worked at a small bakery.", ko: "대학생 때 작은 빵집에서 일했어요." },
          { en: "At first, I was nervous ==because I had to== talk to many customers.", ko: "처음에는 많은 손님과 이야기해야 해서 긴장했어요." },
          { en: "==Thanks to that experience, I was able to== speak with more confidence.", ko: "그 경험 덕분에 더 자신 있게 말할 수 있게 됐어요." },
        ],
        drills: [
          { q: "시작: 고등학생 때 봉사 동아리에 들었어요", en: "When I was in high school, I joined a volunteer club." },
          { q: "무슨 일: 매주 토요일에 공원을 청소했어요", en: "We cleaned a park every Saturday." },
          { q: "결과: 그 덕분에 좋은 친구를 많이 사귈 수 있었어요", en: "Thanks to that, I was able to make many good friends." },
          { q: "친구 이야기로 시작: 내 친구 한 명은 작은 회사에서 일했어요", en: "One of my friends worked for a small company." },
        ],
      },
      {
        id: "p5-time",
        title: "시간이 남거나 모자랄 때",
        key: "20초쯤 남았는데 할 말이 없으면 반대쪽 단점을, 5초 남으면 바로 결론을 말해요.",
        easy: {
          lead: "비상용 문장 두 개를 주머니에 넣고 들어가세요.",
          text: ["시간이 남으면 “If they don't, ...”로 반대 상황을 상상해서 말하면 이유가 하나 더 생겨요. 시간이 모자라면 예시를 다 끝내지 못했어도 결론으로 넘어가세요."],
        },
        table: {
          head: ["상황", "쓸 말"],
          rows: [
            ["시간이 남음", "==If they don't do this,== they may have problems later."],
            ["생각할 시간이 필요함", "==What I mean is that== it's more practical."],
            ["말이 꼬임", "==Let me say that again.=="],
            ["5초 남음", "==So, that's why== I agree with this."],
          ],
        },
        drills: [
          { q: "반대 상황: 그러지 않으면 나중에 문제가 생길 수 있어요", en: "If they don't do this, they may have problems later." },
          { q: "다시 설명: 제 말은 그게 더 실용적이라는 거예요", en: "What I mean is that it's more practical." },
          { q: "5초 남았을 때 결론", en: "So, that's why I agree with this." },
        ],
      },
    ],
    sources: [IIBC_FORMAT],
  },
  {
    id: "fix",
    title: "자주 틀리는 문장 고치기",
    short: "틀리는 문장",
    intro: "어려운 문법이 아니라 말하다가 빠뜨리는 것들이에요. 내 녹음에서 하나씩 찾아보세요.",
    paragraphs: [
      {
        id: "fix-be",
        title: "빠진 be동사와 겹친 동사",
        key: "한 문장에 동사는 하나예요. 형용사와 -ing 앞에는 be동사가 있어야 해요.",
        easy: {
          lead: "우리말 ‘바쁘다’에는 be가 숨어 있어요. 영어에서는 꺼내서 말해야 해요.",
          text: ["‘나는 바쁘다’는 I busy가 아니라 I am busy예요. 반대로 ‘나는 동의한다’는 agree가 이미 동사라서 I am agree라고 하면 동사가 두 개가 돼요."],
        },
        fig: {
          k: "fix",
          items: [
            ["I am agree with this.", "I agree with this.", "agree가 이미 동사예요"],
            ["A woman sitting on a chair.", "A woman is sitting on a chair.", "-ing 앞에 be동사"],
            ["The weather very nice.", "The weather is very nice.", "형용사 앞에 be동사"],
            ["There have many people.", "There are many people.", "‘있다’는 there is/are"],
          ],
        },
        drills: [
          { q: "고쳐 말해 보세요: I am agree with this idea.", en: "I agree with this idea." },
          { q: "고쳐 말해 보세요: Two men standing near the door.", en: "Two men are standing near the door." },
          { q: "고쳐 말해 보세요: There have many trees in the park.", en: "There are many trees in the park." },
          { q: "지하철은 항상 붐벼요", en: "The subway is always crowded." },
        ],
      },
      {
        id: "fix-number",
        title: "a, the, 복수 -s",
        key: "셀 수 있는 명사를 맨몸으로 두지 마세요. a를 붙이거나 -s를 붙여요.",
        easy: {
          lead: "명사에는 앞에 모자(a, the)나 뒤에 꼬리(-s)가 하나는 있어야 해요.",
          text: ["처음 말하는 하나는 a, 서로 아는 것은 the, 여러 개는 -s예요. information, advice, furniture, equipment는 셀 수 없어서 -s를 붙이지 않아요."],
        },
        fig: {
          k: "fix",
          items: [
            ["She is holding bag.", "She is holding a bag.", "하나면 a"],
            ["I bought two book.", "I bought two books.", "둘 이상이면 -s"],
            ["one of my friend", "one of my friends", "one of 뒤는 복수"],
            ["many informations", "a lot of information", "셀 수 없는 명사"],
          ],
        },
        drills: [
          { q: "고쳐 말해 보세요: He is wearing hat.", en: "He is wearing a hat." },
          { q: "고쳐 말해 보세요: One of my friend lives in Busan.", en: "One of my friends lives in Busan." },
          { q: "인터넷에서 정보를 많이 얻어요", en: "I get a lot of information from the Internet." },
          { q: "사무실에 가구가 많아요", en: "There is a lot of furniture in the office.", tip: "furniture는 셀 수 없어서 is를 써요." },
        ],
      },
      {
        id: "fix-tense",
        title: "시제 섞지 않기",
        key: "습관은 현재, 예시는 과거, 표의 일정은 will. 문제마다 기본 시제를 정해 두세요.",
        easy: {
          lead: "이야기 속 시계를 맞춰 놓고 말하세요.",
          text: ["예시를 말하다가 현재로 돌아오는 실수가 많아요. last year, when I was처럼 과거를 알리는 말로 시작했다면 끝날 때까지 과거로 말해요."],
        },
        table: {
          head: ["파트", "기본 시제", "예"],
          rows: [
            ["Part 2", "현재진행", "He ==is pointing== at the board."],
            ["Part 3 습관", "현재", "I usually ==take== a bus."],
            ["Part 3 경험", "과거", "I last ==went== there in May."],
            ["Part 4 일정", "미래", "It ==will start== at nine."],
            ["Part 5 예시", "과거", "I ==learned== a lot from him."],
          ],
        },
        fig: {
          k: "fix",
          items: [
            ["Last year, I go to Jeju and I am happy.", "Last year, I went to Jeju and I was happy.", "과거로 끝까지"],
            ["I live here since 2020.", "I have lived here since 2020.", "그때부터 지금까지"],
            ["She like coffee.", "She likes coffee.", "he, she, it 뒤에는 -s"],
          ],
        },
        drills: [
          { q: "고쳐 말해 보세요: Last weekend, I meet my friend and we eat pizza.", en: "Last weekend, I met my friend and we ate pizza." },
          { q: "고쳐 말해 보세요: I live in Seoul since 2020.", en: "I have lived in Seoul since twenty twenty." },
          { q: "고쳐 말해 보세요: My sister work at a hospital.", en: "My sister works at a hospital." },
          { q: "예시를 말할 때 기본 시제는?", ans: "과거예요. 실제로 있었던 일을 이야기하니까요." },
        ],
      },
      {
        id: "fix-konglish",
        title: "우리말 그대로 옮긴 표현",
        key: "단어를 하나씩 바꾸지 말고 영어에서 쓰는 덩어리로 바꿔요.",
        easy: {
          lead: "사전에 있는 단어라도 함께 쓰는 짝이 다르면 어색해요.",
          text: ["‘약을 먹다’가 eat medicine이 아니라 take medicine인 것처럼 짝이 정해진 말이 있어요. 틀린 것을 외우지 말고 오른쪽 덩어리만 소리 내어 반복하세요."],
        },
        fig: {
          k: "fix",
          items: [
            ["I have a promise with my friend.", "I have plans with my friend.", "만날 약속은 plans"],
            ["The price is expensive.", "The price is high.", "물건이 expensive, 가격은 high"],
            ["I went to shopping.", "I went shopping.", "go 뒤에 바로 -ing"],
            ["I'm difficult to wake up early.", "It's difficult for me to wake up early.", "어려운 것은 일이에요"],
            ["I'm boring.", "I'm bored.", "느끼는 사람은 -ed"],
            ["almost people", "most people", "almost는 부사예요"],
          ],
        },
        drills: [
          { q: "저는 일찍 일어나는 게 어려워요", en: "It's difficult for me to wake up early." },
          { q: "오늘 밤 친구와 약속이 있어요", en: "I have plans with my friend tonight." },
          { q: "대부분의 사람은 스마트폰을 써요", en: "Most people use smartphones." },
          { q: "저는 보통 주말에 쇼핑하러 가요", en: "I usually go shopping on weekends." },
          { q: "가격이 너무 비싸요 (price로 시작)", en: "The price is too high." },
        ],
      },
      {
        id: "fix-link",
        title: "‘음...’ 대신 쓰는 연결 말",
        key: "멈출 때 쓸 말과 문장을 잇는 말을 몇 개만 정해 두면 말이 끊기지 않아요.",
        easy: {
          lead: "징검다리 돌을 미리 놓아 두는 거예요. 돌이 많을 필요는 없어요.",
          text: ["and만 계속 쓰면 문장이 줄줄 늘어져요. 이유는 because, 결과는 so, 더할 때는 also, 반대는 but. 이 네 개만 제대로 써도 말의 방향이 또렷해져요."],
        },
        table: {
          head: ["할 일", "쉬운 말", "바꿔 쓸 말"],
          rows: [
            ["이유", "because", "The main reason is that..."],
            ["결과", "so", "As a result, ..."],
            ["더하기", "also", "On top of that, ..."],
            ["반대", "but", "However, ..."],
            ["생각할 시간", "Well, ...", "Let me think."],
          ],
        },
        ex: [
          { en: "==Well,== I usually study at home ==because== it's quiet.", ko: "음, 저는 조용해서 보통 집에서 공부해요." },
          { en: "The store was far, ==so== I ordered it online.", ko: "가게가 멀어서 온라인으로 주문했어요." },
        ],
        drills: [
          { q: "이유와 결과를 이어 말해 보세요: 비가 많이 왔다, 집에 있었다", en: "It rained a lot, so I stayed home." },
          { q: "더하기: 게다가 배송도 무료예요", en: "On top of that, delivery is free." },
          { q: "반대: 하지만 시간이 오래 걸릴 수 있어요", en: "However, it can take a long time." },
          { q: "생각할 시간을 벌고 답해 보세요: What's your favorite food?", en: "Well, let me think. I like Korean noodles the most." },
        ],
      },
    ],
  },
];
