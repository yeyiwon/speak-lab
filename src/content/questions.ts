import type { PartNo } from "@/lib/types";
import { PART_SPECS } from "./exam";

/**
 * All practice questions and model answers below were written independently
 * for SPEAK LAB as EXAMPLES. They are not official ETS items and are not taken
 * from any textbook or lecture.
 */

export type SceneId = "cafe" | "office" | "market" | "park" | "library" | "station" | "classroom" | "street";

export type SetContext =
  | { kind: "none" }
  | { kind: "scenario"; text: string }
  | { kind: "schedule"; intro: string; title: string; subtitle: string; columns: string[]; rows: string[][]; footnote?: string };

export interface Question {
  id: string;
  qNo: number;
  prompt: string; // passage (P1), scene caption (P2) or question text
  scene?: SceneId;
  prepSec: number;
  respSec: number;
  repeat?: boolean; // P4 Q10 is played twice in the real test
  sample: string;
  tip: string;
}

export interface QuestionSet {
  id: string;
  part: PartNo;
  title: string;
  context: SetContext;
  readSec?: number;
  questions: Question[];
}

function q(part: PartNo, idx: number, base: Omit<Question, "prepSec" | "respSec">): Question {
  const spec = PART_SPECS[part];
  return { ...base, prepSec: spec.prepSec[idx], respSec: spec.respSec[idx] };
}

const BASE_SETS: QuestionSet[] = [
  /* ───────── Part 1 ───────── */
  {
    id: "p1-a",
    part: 1,
    title: "자동 응답 안내 · 라디오 소개",
    context: { kind: "none" },
    questions: [
      q(1, 0, {
        id: "p1-a-1",
        qNo: 1,
        prompt:
          "Thank you for calling Riverside Dental Clinic. Our office is currently closed for the holiday weekend. If you need to schedule, change, or cancel an appointment, please press one. For billing questions, press two. In case of a dental emergency, please call our after-hours line, and a staff member will return your call shortly.",
        sample: "",
        tip: "나열(schedule, change, or cancel)은 앞 두 단어를 올리고 마지막을 내립니다. 고유명사 Riverside Dental Clinic은 또박또박.",
      }),
      q(1, 1, {
        id: "p1-a-2",
        qNo: 2,
        prompt:
          "Welcome to this week's episode of City Food Talk. Today, we'll visit three new restaurants downtown, sample their most popular dishes, and speak with the chefs behind them. Later in the show, our guest, food writer Maria Lopez, will share her tips for cooking healthy, affordable meals at home.",
        sample: "",
        tip: "삽입구(our guest, food writer Maria Lopez,) 앞뒤로 짧게 끊어 읽기. 숫자 three와 형용사 healthy, affordable에 강세.",
      }),
    ],
  },
  {
    id: "p1-b",
    part: 1,
    title: "매장 안내 방송 · 컨퍼런스 환영사",
    context: { kind: "none" },
    questions: [
      q(1, 0, {
        id: "p1-b-1",
        qNo: 1,
        prompt:
          "Attention, shoppers. For the next hour, all winter jackets, boots, and gloves in our clothing department are twenty percent off. In addition, members of our rewards program can receive free gift wrapping at the customer service desk. Thank you for shopping at Greenfield Mall.",
        sample: "",
        tip: "twenty percent off는 할인 정보의 핵심이므로 천천히 강조. In addition 뒤에서 한 번 쉬기.",
      }),
      q(1, 1, {
        id: "p1-b-2",
        qNo: 2,
        prompt:
          "Good morning, and welcome to the annual Harbor City Technology Conference. Before we begin, please make sure your mobile phones are switched to silent mode. Today's sessions will focus on online security, data management, and the future of remote work. Lunch will be served in the main hall at noon.",
        sample: "",
        tip: "annual[ǽnjuəl], security, management 강세 위치 확인. 세 항목 나열의 억양 패턴 유지.",
      }),
    ],
  },

  /* ───────── Part 2 ───────── */
  {
    id: "p2-a",
    part: 2,
    title: "카페 · 사무실",
    context: { kind: "none" },
    questions: [
      q(2, 0, {
        id: "p2-a-1",
        qNo: 3,
        scene: "cafe",
        prompt: "Describe the picture in as much detail as you can.",
        sample:
          "This is a picture of a busy café. The first thing I can see is a woman ordering a drink at the counter. She is wearing a yellow sweater. Behind the counter, a man in an apron is preparing coffee. On the right side of the picture, two people are sitting at a round table and talking with each other. It seems like a relaxing afternoon.",
        tip: "장소 → 가장 눈에 띄는 인물 → 주변 인물 → 느낌 순서. 현재진행형(is -ing)으로 동작 묘사.",
      }),
      q(2, 1, {
        id: "p2-a-2",
        qNo: 4,
        scene: "office",
        prompt: "Describe the picture in as much detail as you can.",
        sample:
          "This picture was taken in an office. In the middle of the picture, three people are having a meeting around a table. A man on the left is pointing at a chart on the screen. The woman next to him is taking notes on her laptop. In the background, I can see a large window and some plants. It seems like they are discussing an important project.",
        tip: "배경(background)과 사물(screen, laptop, plants)로 시간을 채우세요. 추측은 It seems like로 마무리.",
      }),
    ],
  },
  {
    id: "p2-b",
    part: 2,
    title: "시장 · 공원",
    context: { kind: "none" },
    questions: [
      q(2, 0, {
        id: "p2-b-1",
        qNo: 3,
        scene: "market",
        prompt: "Describe the picture in as much detail as you can.",
        sample:
          "This is a picture of an outdoor market. The first thing I can see is a vendor standing behind a fruit stand. He is wearing a cap and handing a bag to a customer. There are many boxes of apples and oranges on the table. On the left side, a woman with a shopping basket is looking at some vegetables. It looks like a sunny weekend morning.",
        tip: "There are + 복수명사로 사물을 묘사하면 문장이 쉽게 늘어납니다.",
      }),
      q(2, 1, {
        id: "p2-b-2",
        qNo: 4,
        scene: "park",
        prompt: "Describe the picture in as much detail as you can.",
        sample:
          "This picture was taken in a park. In the foreground, a man is walking his dog along a path. On the right side of the picture, a woman is sitting on a bench and reading a book. Behind her, there are tall trees with green leaves. In the background, I can see some buildings. It seems like a peaceful day.",
        tip: "foreground / background / on the right side 같은 위치 표현을 문장 시작에 두세요.",
      }),
    ],
  },

  /* ───────── Part 3 ───────── */
  {
    id: "p3-a",
    part: 3,
    title: "영화 관람 전화 인터뷰",
    context: {
      kind: "scenario",
      text: "Imagine that a marketing firm is doing research in your country. You have agreed to participate in a telephone interview about going to the movies.",
    },
    questions: [
      q(3, 0, {
        id: "p3-a-1",
        qNo: 5,
        prompt: "How often do you go to the movies, and who do you usually go with?",
        sample:
          "I go to the movies about once a month, and I usually go with my friends, because we like to talk about the movie over dinner afterward.",
        tip: "질문의 두 가지(빈도, 동행)를 한 문장에 모두 답하고, because로 이유 하나.",
      }),
      q(3, 1, {
        id: "p3-a-2",
        qNo: 6,
        prompt: "What kind of movies do you usually watch, and why?",
        sample:
          "I usually watch action movies. The main reason is that they help me relieve stress after a long week at work.",
        tip: "15초 = 두 문장. 답 + The main reason is that...",
      }),
      q(3, 2, {
        id: "p3-a-3",
        qNo: 7,
        prompt: "Do you prefer to watch movies at a theater or at home? Why?",
        sample:
          "I prefer to watch movies at a theater. First of all, the screen and the sound are much better, so I can really focus on the story. Also, it's a good way to spend time with my friends outside the house. For example, last weekend, I watched a new action movie with my friends, and it was much more exciting than watching it on my phone. That's why I prefer theaters.",
        tip: "30초 = 입장 → 이유1 → 이유2 → 예시 → 마무리.",
      }),
    ],
  },
  {
    id: "p3-b",
    part: 3,
    title: "이웃 친구와 장보기 통화",
    context: {
      kind: "scenario",
      text: "Imagine that a friend is moving to your neighborhood. You are having a telephone conversation about grocery shopping.",
    },
    questions: [
      q(3, 0, {
        id: "p3-b-1",
        qNo: 5,
        prompt: "Where is the nearest grocery store, and how do you usually get there?",
        sample:
          "The nearest grocery store is about five minutes away from my apartment, so I usually walk there. It's really convenient.",
        tip: "거리/위치 + 교통수단을 한 번에.",
      }),
      q(3, 1, {
        id: "p3-b-2",
        qNo: 6,
        prompt: "When do you usually go grocery shopping, and why?",
        sample:
          "I usually go grocery shopping on Sunday mornings, because the store isn't crowded and the vegetables are fresh.",
        tip: "시간 + because 이유 하나로 15초를 채웁니다.",
      }),
      q(3, 2, {
        id: "p3-b-3",
        qNo: 7,
        prompt: "What do you think is the most important thing when choosing a grocery store? Why?",
        sample:
          "I think the most important thing is the price. These days, food prices are going up, so I want to save money on groceries. Also, cheaper stores often have discounts and special events. For example, the store near my house has a big sale every weekend, so I can buy fruit and meat at lower prices. That's why I think price is the most important.",
        tip: "These days, ... 로 배경을 깔면 이유가 자연스럽게 길어집니다.",
      }),
    ],
  },

  /* ───────── Part 4 ───────── */
  {
    id: "p4-a",
    part: 4,
    title: "신입사원 오리엔테이션 일정",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hello, this is Tom. I'm starting work next week, but I lost my copy of the orientation schedule. I'd like to ask you a few questions.",
      title: "Brightway Marketing — New Employee Orientation",
      subtitle: "Monday, March 9 · Room 302",
      columns: ["Time", "Session", "Leader"],
      rows: [
        ["9:00 – 9:30 a.m.", "Welcome & Company Overview", "Linda Park, HR Director"],
        ["9:30 – 10:30 a.m.", "Workplace Safety Training", "David Kim"],
        ["10:30 – 11:30 a.m.", "Introduction to Our Clients — CANCELED", "Sarah Moore"],
        ["11:30 a.m. – 12:30 p.m.", "Lunch (Cafeteria, 1st floor)", "—"],
        ["1:00 – 2:30 p.m.", "Computer System Setup", "IT Team"],
        ["2:30 – 3:30 p.m.", "Team Meeting: Meet Your Managers", "Department Heads"],
      ],
    },
    questions: [
      q(4, 0, {
        id: "p4-a-1",
        qNo: 8,
        prompt: "What time does the orientation begin, and where will it be held?",
        sample: "The orientation begins at 9 a.m. on Monday, March 9th, and it will be held in Room 302.",
        tip: "시간 + 장소를 한 문장으로. 날짜까지 덧붙이면 15초가 자연스럽게 찹니다.",
      }),
      q(4, 1, {
        id: "p4-a-2",
        qNo: 9,
        prompt: "I heard that we will learn about our clients in the morning. Is that right?",
        sample:
          "I'm sorry, but there seems to be a mistake. The session Introduction to Our Clients, which was scheduled from 10:30 to 11:30, has been canceled.",
        tip: "잘못된 정보 정정 패턴: I'm sorry, but... + 정확한 정보.",
      }),
      q(4, 2, {
        id: "p4-a-3",
        qNo: 10,
        repeat: true,
        prompt: "Could you give me all the details about the sessions after lunch?",
        sample:
          "Sure. There are two sessions after lunch. First, from 1 to 2:30 p.m., there will be a Computer System Setup session led by the IT team. After that, from 2:30 to 3:30, you will have a team meeting where you can meet your managers.",
        tip: "There are two sessions → First → After that. 숫자 개수를 먼저 말하면 구조가 잡힙니다.",
      }),
    ],
  },
  {
    id: "p4-b",
    part: 4,
    title: "커뮤니티 센터 봄 강좌",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hi, I'm interested in taking some classes at the community center this spring. I have a few questions.",
      title: "Westside Community Center — Spring Classes",
      subtitle: "April 1 – May 27 · Register by March 25 (online or at the front desk)",
      columns: ["Class", "Day / Time", "Instructor", "Fee"],
      rows: [
        ["Yoga for Beginners", "Mon & Wed, 7:00 – 8:00 p.m.", "Emma Lee", "$60"],
        ["Watercolor Painting", "Tuesdays, 6:30 – 8:30 p.m.", "Jason Cho", "$80 (materials included)"],
        ["Healthy Cooking", "Saturdays, 10:00 a.m. – 12:00 p.m.", "Rachel Green", "$90"],
        ["Photography Basics", "Thursdays, 7:00 – 9:00 p.m.", "Mark Davis", "$75"],
      ],
    },
    questions: [
      q(4, 0, {
        id: "p4-b-1",
        qNo: 8,
        prompt: "When do the spring classes start, and how can I register?",
        sample: "The spring classes start on April 1st. You can register online or at the front desk by March 25th.",
        tip: "질문 두 개 → 답 두 문장.",
      }),
      q(4, 1, {
        id: "p4-b-2",
        qNo: 9,
        prompt: "I'd like to take the painting class, but do I need to buy the materials separately?",
        sample:
          "Don't worry. You don't need to buy them separately. The Watercolor Painting class costs 80 dollars, and the materials are included.",
        tip: "Don't worry. 로 시작해 안심시키고 근거 정보 제시.",
      }),
      q(4, 2, {
        id: "p4-b-3",
        qNo: 10,
        repeat: true,
        prompt: "I'm only free on weekday evenings. Could you tell me about all the classes I can take?",
        sample:
          "Sure. There are three classes you can take on weekday evenings. First, Yoga for Beginners is on Mondays and Wednesdays from 7 to 8 p.m. Second, Watercolor Painting is on Tuesdays from 6:30 to 8:30. Lastly, Photography Basics is on Thursdays from 7 to 9 p.m.",
        tip: "조건(평일 저녁)에 맞는 항목만 골라 개수 → 하나씩.",
      }),
    ],
  },

  /* ───────── Part 5 ───────── */
  {
    id: "p5-a",
    part: 5,
    title: "대기업 vs 중소기업",
    context: { kind: "none" },
    questions: [
      q(5, 0, {
        id: "p5-a-1",
        qNo: 11,
        prompt:
          "Do you agree or disagree with the following statement? It is better to work for a large company than for a small company. Use specific reasons and examples to support your opinion.",
        sample:
          "I agree that it is better to work for a large company, for two reasons. First of all, large companies usually offer higher salaries and better benefits. This means employees can feel more financially stable and focus on their work. On top of that, large companies provide many training programs, so workers can develop their skills. For example, my friend works for a big electronics company, and last year she took a free online course on data analysis. Thanks to this, she was able to lead a new project. For these reasons, I think working for a large company is better.",
        tip: "입장 → 이유1(+부연) → 이유2 → 예시(경험) → 결론. 60초는 6–8문장.",
      }),
    ],
  },
  {
    id: "p5-b",
    part: 5,
    title: "신입사원에게 더 중요한 능력",
    context: { kind: "none" },
    questions: [
      q(5, 0, {
        id: "p5-b-1",
        qNo: 11,
        prompt:
          "Which is more important for a new employee: good communication skills or technical knowledge? Give specific reasons and examples to support your opinion.",
        sample:
          "I think good communication skills are more important for a new employee. First of all, new employees need to ask a lot of questions and learn from their coworkers. If they communicate well, they can adapt to the company much faster. Also, most work is done in teams these days, so it is important to share ideas clearly. For example, when I started my first part-time job, I didn't know how to use the system, but I asked my manager politely and learned it in a day. For these reasons, I believe communication skills matter more.",
        tip: "선택형은 첫 문장에서 하나를 분명히 고르기.",
      }),
    ],
  },
  {
    id: "p5-c",
    part: 5,
    title: "학생 봉사활동 의무화",
    context: { kind: "none" },
    questions: [
      q(5, 0, {
        id: "p5-c-1",
        qNo: 11,
        prompt:
          "Some people think that high school students should be required to do volunteer work. What is your opinion? Give specific reasons and examples to support your opinion.",
        sample:
          "In my opinion, high school students should be required to do volunteer work. First, volunteering helps students learn responsibility. They have to arrive on time and finish their tasks, which is good practice for the future. Second, it gives them a chance to meet people from different backgrounds. For example, when I was in high school, I volunteered at a local library and taught children how to read. It made me more patient and confident. That's why I think volunteer work should be required.",
        tip: "In my opinion으로 열고, 이유마다 짧은 부연 한 문장.",
      }),
    ],
  },
];

const EXTRA_SETS: QuestionSet[] = [
  {
    id: "p1-c",
    part: 1,
    title: "공항 안내 · 박물관 투어",
    context: { kind: "none" },
    questions: [
      q(1, 0, { id: "p1-c-1", qNo: 1, prompt: "Attention, passengers on Flight 307 to Vancouver. Due to heavy snow, your departure has been delayed by approximately two hours. Please remain in the waiting area near Gate 14. Meal vouchers, snacks, and bottled water are available at the service counter. We apologize for the inconvenience and thank you for your patience.", sample: "", tip: "숫자(307, two hours, 14)는 또렷하게. apologize for the inconvenience는 한 호흡으로." }),
      q(1, 1, { id: "p1-c-2", qNo: 2, prompt: "Welcome to the Lakeside History Museum. On today's tour, you'll explore ancient tools, traditional clothing, and photographs from the early nineteen hundreds. Please do not touch the displays or use flash photography. At the end of the tour, feel free to visit our gift shop, café, and outdoor garden.", sample: "", tip: "연도 nineteen hundreds 읽기 주의. 금지 문장(Please do not…)은 단호한 톤으로." }),
    ],
  },
  {
    id: "p3-c",
    part: 3,
    title: "운동 습관 설문",
    context: { kind: "scenario", text: "Imagine that a health magazine is doing research in your area. You have agreed to participate in a telephone interview about exercise." },
    questions: [
      q(3, 0, { id: "p3-c-1", qNo: 5, prompt: "How often do you exercise, and where do you usually do it?", sample: "I exercise about three times a week, and I usually go to a gym near my office after work.", tip: "빈도 + 장소 한 문장." }),
      q(3, 1, { id: "p3-c-2", qNo: 6, prompt: "What kind of exercise do you enjoy the most? Why?", sample: "I enjoy running the most, because it's simple and I can do it anywhere without any equipment.", tip: "종류 + because 이유." }),
      q(3, 2, { id: "p3-c-3", qNo: 7, prompt: "Do you prefer to exercise alone or with other people? Why?", sample: "I prefer to exercise with other people. First, it's more fun, so I don't get bored easily. Also, my friends motivate me to keep going even when I'm tired. For example, last month I joined a running club, and now I run much longer than before. That's why I like exercising with others.", tip: "입장 → 이유 두 개 → 경험 → 마무리." }),
    ],
  },
  {
    id: "p3-d",
    part: 3,
    title: "친구와 휴대폰 사용 통화",
    context: { kind: "scenario", text: "Imagine that you are talking on the telephone with a friend. You are talking about using smartphones." },
    questions: [
      q(3, 0, { id: "p3-d-1", qNo: 5, prompt: "How many hours a day do you use your smartphone, and what do you mainly use it for?", sample: "I use my smartphone about four hours a day, and I mainly use it for watching videos and sending messages.", tip: "시간 + 용도." }),
      q(3, 1, { id: "p3-d-2", qNo: 6, prompt: "When was the last time you bought a new phone, and why did you buy it?", sample: "The last time I bought a new phone was last year, because my old phone's battery didn't last long.", tip: "The last time … was … 패턴." }),
      q(3, 2, { id: "p3-d-3", qNo: 7, prompt: "What do you think is the most important feature when buying a smartphone? Why?", sample: "I think the most important feature is the battery life. These days, I use my phone for almost everything, like banking, navigation, and work. If the battery dies, I can't do anything. For example, last month my phone died during a business trip, and I couldn't find my hotel. That's why battery life matters most to me.", tip: "These days로 배경 → 문제 상황 → 경험." }),
    ],
  },
  {
    id: "p4-c",
    part: 4,
    title: "출장 일정표",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hi, this is Karen. I'm traveling to the Tokyo branch next week, but I don't have my itinerary with me. Could you help me with some information?",
      title: "Business Trip Itinerary — Karen Lee",
      subtitle: "Tokyo Branch Visit · October 14 – 16",
      columns: ["Date", "Time", "Details"],
      rows: [
        ["Mon, Oct 14", "8:30 a.m.", "Depart Seoul (Flight KE 703) — arrive 10:50 a.m."],
        ["Mon, Oct 14", "2:00 p.m.", "Meeting with Tokyo sales team (Room 5B)"],
        ["Tue, Oct 15", "10:00 a.m.", "Factory tour — CANCELED"],
        ["Tue, Oct 15", "1:00 p.m.", "Client lunch at Sakura Restaurant"],
        ["Tue, Oct 15", "4:00 p.m.", "Product presentation"],
        ["Wed, Oct 16", "3:00 p.m.", "Depart Tokyo (Flight KE 704)"],
      ],
      footnote: "Hotel: Grand Plaza Tokyo (3 nights)",
    },
    questions: [
      q(4, 0, { id: "p4-c-1", qNo: 8, prompt: "What time does my flight leave on Monday, and when does it arrive?", sample: "Your flight, KE 703, leaves Seoul at 8:30 a.m. on Monday, and it arrives in Tokyo at 10:50 a.m.", tip: "항공편명까지 붙이면 정보량이 늘어납니다." }),
      q(4, 1, { id: "p4-c-2", qNo: 9, prompt: "I remember I'm visiting the factory on Tuesday morning. Is that correct?", sample: "I'm sorry, but the factory tour on Tuesday at 10 a.m. has been canceled, so you don't need to go there.", tip: "취소 정정 패턴." }),
      q(4, 2, { id: "p4-c-3", qNo: 10, repeat: true, prompt: "Could you tell me all the details of my schedule on Tuesday afternoon?", sample: "Sure. There are two things scheduled for Tuesday afternoon. First, at 1 p.m., you will have lunch with a client at Sakura Restaurant. After that, at 4 p.m., you will give a product presentation.", tip: "개수 → First → After that." }),
    ],
  },
  {
    id: "p5-d",
    part: 5,
    title: "재택근무 vs 사무실 근무",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-d-1", qNo: 11, prompt: "Some people prefer to work from home, while others prefer to work at the office. Which do you prefer and why? Give specific reasons and examples to support your opinion.", sample: "I prefer to work from home for two reasons. First of all, I can save a lot of time because I don't have to commute. I used to spend almost two hours on the subway every day. On top of that, I can focus better in a quiet environment. For example, last month I worked from home for a week, and I finished my report two days earlier than planned. For these reasons, I think working from home is better for me.", tip: "used to로 과거 비교를 넣으면 설득력이 올라갑니다." }),
    ],
  },
  {
    id: "p5-e",
    part: 5,
    title: "온라인 수업의 장점",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-e-1", qNo: 11, prompt: "Do you agree or disagree with the following statement? Online classes are as effective as classes in a classroom. Give specific reasons and examples to support your opinion.", sample: "I agree that online classes are as effective as classroom classes. First, students can watch the lectures again and again, so they can review difficult parts. Second, they can study anytime and anywhere, which saves time. For example, I prepared for this test with online lectures. Whenever I didn't understand something, I just replayed the video. Thanks to this, I was able to study efficiently. That's why I agree with the statement.", tip: "again and again / anytime and anywhere 같은 반복 표현은 리듬이 좋아요." }),
    ],
  },
  {
    id: "p5-f",
    part: 5,
    title: "리더의 가장 중요한 자질",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-f-1", qNo: 11, prompt: "What is the most important quality of a good leader? Choose one of the following and explain why: good communication skills, honesty, or experience.", sample: "I think honesty is the most important quality of a good leader. If a leader is honest, team members can trust them. As a result, the team can work together more smoothly. Also, an honest leader admits mistakes, which creates a healthy work environment. For example, my former manager always explained the reasons behind her decisions, and everyone respected her. For these reasons, I believe honesty matters most.", tip: "선택지형은 하나만 고르고 끝까지 밀고 가기." }),
    ],
  },
];


/* ───────── v3: more sets, original SPEAK LAB writing ───────── */
const MORE_SETS: QuestionSet[] = [
  {
    id: "p1-d",
    part: 1,
    title: "도서관 안내 · 여행사 광고",
    context: { kind: "none" },
    questions: [
      q(1, 0, { id: "p1-d-1", qNo: 1, prompt: "Welcome to the Oakwood Public Library. During the summer, we will offer free reading programs, computer classes, and weekend movies. To sign up, please speak with a librarian at the information desk. Space is limited, so we recommend registering early.", sample: "", tip: "reading programs, computer classes, and weekend movies는 올리고, 올리고, 내려요. To sign up 뒤에서 짧게 쉬세요." }),
      q(1, 1, { id: "p1-d-2", qNo: 2, prompt: "Are you dreaming of a relaxing vacation? Let Blue Coast Travel plan it for you! We offer affordable flights, comfortable hotels, and guided tours in over thirty countries. Book before June fifteenth and receive a free airport ride.", sample: "", tip: "첫 질문은 끝을 올려요. thirty와 fifteenth는 강세 자리를 구별해서 읽으세요." }),
    ],
  },
  {
    id: "p1-e",
    part: 1,
    title: "교통 방송 · 연사 소개",
    context: { kind: "none" },
    questions: [
      q(1, 0, { id: "p1-e-1", qNo: 1, prompt: "Good evening. This is Kevin Hart with your traffic update. Because of road repairs, two lanes on Highway 16 are closed tonight. Drivers should expect delays near the airport, the stadium, and the city bridge. The road will reopen at six tomorrow morning.", sample: "", tip: "Because of road repairs 뒤에서 쉬고, 바뀐 정보인 two lanes와 closed에 힘을 주세요." }),
      q(1, 1, { id: "p1-e-2", qNo: 2, prompt: "Thank you all for joining us this afternoon. Our next speaker, Professor Diane Walsh, has studied sleep for more than twenty years. Today, she will explain why rest matters, how stress affects us, and what we can do to sleep better.", sample: "", tip: "Professor Diane Walsh 앞뒤로 쉬어요. why, how, what으로 시작하는 세 덩어리는 나열 억양으로 읽으세요." }),
    ],
  },
  {
    id: "p1-f",
    part: 1,
    title: "전화 안내 · 신제품 광고",
    context: { kind: "none" },
    questions: [
      q(1, 0, { id: "p1-f-1", qNo: 1, prompt: "You have reached the customer service center of Northline Electronics. All of our staff are helping other customers right now. For repairs, deliveries, or refunds, please leave your name, phone number, and order number after the tone. We will call you back within one business day.", sample: "", tip: "or와 and로 이어지는 나열이 두 번 나와요. within one business day는 끊지 말고 한 덩어리로 읽으세요." }),
      q(1, 1, { id: "p1-f-2", qNo: 2, prompt: "Say goodbye to cold coffee! The new Warmly travel cup keeps your drinks hot for up to eight hours. It is light, easy to clean, and available in five colors. Visit your nearest store today, or order online for free delivery.", sample: "", tip: "밝은 목소리로 읽되 eight hours, five colors, free delivery에 힘을 주세요." }),
    ],
  },
  {
    id: "p2-c",
    part: 2,
    title: "도서관 · 기차역",
    context: { kind: "none" },
    questions: [
      q(2, 0, { id: "p2-c-1", qNo: 3, scene: "library", prompt: "Describe the picture in as much detail as you can.", sample: "This picture was taken in a library. The first thing I can see is a woman pushing a cart filled with books. She is wearing glasses and a green cardigan. On the right side of the picture, a student is sitting at a desk and typing on a laptop. In the background, there are tall shelves filled with books. It looks like a quiet afternoon.", tip: "a cart filled with books처럼 ‘가득 찬’을 붙이면 사물 설명이 길어져요." }),
      q(2, 1, { id: "p2-c-2", qNo: 4, scene: "station", prompt: "Describe the picture in as much detail as you can.", sample: "This is a picture of a train station. In the middle of the picture, a man with a suitcase is standing on the platform. He is looking at his phone. Next to him, a woman in a red coat is waiting for the train. Behind them, a blue train is stopped at the platform. There is also a large clock on the wall. I think they are going on a trip because the man has a suitcase.", tip: "마지막은 I think ... because ...로 근거를 붙여 추측하세요." }),
    ],
  },
  {
    id: "p2-d",
    part: 2,
    title: "교실 · 거리",
    context: { kind: "none" },
    questions: [
      q(2, 0, { id: "p2-d-1", qNo: 3, scene: "classroom", prompt: "Describe the picture in as much detail as you can.", sample: "This picture was taken in a classroom. On the left side of the picture, a teacher is writing on the board. She is wearing a white shirt and a long skirt. In front of her, three students are sitting at their desks. One of them is raising his hand. On the wall, I can see a round clock. It seems like they are having an interesting lesson.", tip: "One of them is ...로 여럿 가운데 한 사람을 골라 말하면 문장이 하나 더 생겨요." }),
      q(2, 1, { id: "p2-d-2", qNo: 4, scene: "street", prompt: "Describe the picture in as much detail as you can.", sample: "This is a picture of a city street. The first thing I can see is a man riding a bicycle. He is wearing a yellow helmet. On the left side, a woman is walking on the sidewalk with a shopping bag. Several cars are parked along the street. In the background, there are some shops with colorful signs. Overall, it looks like a nice day to be outside.", tip: "Several cars are parked처럼 세워진 물건은 be parked로 말해요." }),
    ],
  },
  {
    id: "p3-e",
    part: 3,
    title: "대중교통 설문",
    context: { kind: "scenario", text: "Imagine that a transportation company is doing research in your city. You have agreed to participate in a telephone interview about public transportation." },
    questions: [
      q(3, 0, { id: "p3-e-1", qNo: 5, prompt: "How often do you use public transportation, and where do you usually go?", sample: "I use public transportation almost every day, and I usually go to my office downtown.", tip: "빈도와 목적지를 한 문장에 넣으세요." }),
      q(3, 1, { id: "p3-e-2", qNo: 6, prompt: "What do you usually do while you are on a bus or a train?", sample: "I usually listen to music or read the news on my phone. It helps the time go faster.", tip: "동작 두 개를 or로 잇고 이유 한 문장." }),
      q(3, 2, { id: "p3-e-3", qNo: 7, prompt: "What could be done to improve public transportation in your area?", sample: "I think there should be more buses at night. First, many people work late, but the last bus leaves at eleven. Also, taking a taxi costs too much. For example, last week I missed the last bus and paid twenty dollars to get home. If there were more night buses, people could travel safely and save money.", tip: "개선 질문은 there should be more ...로 시작하세요." }),
    ],
  },
  {
    id: "p3-f",
    part: 3,
    title: "커피숍 이야기",
    context: { kind: "scenario", text: "Imagine that a friend is visiting your town. You are having a telephone conversation about coffee shops." },
    questions: [
      q(3, 0, { id: "p3-f-1", qNo: 5, prompt: "Is there a good coffee shop near your home, and how far is it?", sample: "Yes, there is a good coffee shop near my home. It's only a five-minute walk.", tip: "Is there로 물으면 Yes, there is로 받아요." }),
      q(3, 1, { id: "p3-f-2", qNo: 6, prompt: "What time is it usually less crowded?", sample: "It's usually less crowded before ten in the morning, so I like to go there early.", tip: "때를 말하고 so로 내 습관을 붙이세요." }),
      q(3, 2, { id: "p3-f-3", qNo: 7, prompt: "Would you recommend that I study there? Why or why not?", sample: "Yes, I would definitely recommend it. First, the tables are large, so you can use your laptop comfortably. Also, the music is quiet, and the Internet is fast. For example, I studied there for three hours last Sunday, and nobody bothered me. But it gets busy after lunch, so you should go in the morning.", tip: "추천 질문은 I would recommend it로 받고 이유 두 개를 말하세요." }),
    ],
  },
  {
    id: "p3-g",
    part: 3,
    title: "온라인 쇼핑 설문",
    context: { kind: "scenario", text: "Imagine that an online store is doing research in your country. You have agreed to participate in a telephone interview about online shopping." },
    questions: [
      q(3, 0, { id: "p3-g-1", qNo: 5, prompt: "When was the last time you bought something online, and what did you buy?", sample: "The last time I bought something online was last weekend. I bought a pair of running shoes.", tip: "The last time I ... was로 받아요." }),
      q(3, 1, { id: "p3-g-2", qNo: 6, prompt: "Do you usually read customer reviews before you buy a product? Why or why not?", sample: "Yes, I do. Reviews show real photos, so I can check the size and color before I buy anything.", tip: "Yes, I do 다음에 이유를 바로 붙이세요." }),
      q(3, 2, { id: "p3-g-3", qNo: 7, prompt: "Which of the following would most encourage you to shop at an online store: low prices, fast delivery, or easy returns?", sample: "Easy returns would encourage me the most. When I buy clothes online, I can't try them on, so sometimes they don't fit. If returns are easy, I can shop without worrying. For example, last month I ordered a jacket that was too big, but the store changed it for free in two days. That's why I still shop there.", tip: "셋 중 하나만 고르고 나머지는 말하지 않아도 돼요." }),
    ],
  },
  {
    id: "p3-h",
    part: 3,
    title: "동네 공원 설문",
    context: { kind: "scenario", text: "Imagine that a local newspaper is writing an article about parks. You have agreed to participate in a telephone interview." },
    questions: [
      q(3, 0, { id: "p3-h-1", qNo: 5, prompt: "How often do you visit a park, and what do you do there?", sample: "I visit a park about twice a week, and I usually take a walk or ride my bike.", tip: "횟수와 하는 일, 두 가지를 모두 답하세요." }),
      q(3, 1, { id: "p3-h-2", qNo: 6, prompt: "Do more people in your area use parks now than in the past?", sample: "Yes, I think so. There are new walking paths and benches, so more families come on weekends.", tip: "변화의 이유를 There are new ...로 말해요." }),
      q(3, 2, { id: "p3-h-3", qNo: 7, prompt: "Do you think cities should spend more money on parks? Why?", sample: "Yes, I think cities should spend more money on parks. First, parks help people stay healthy because they can exercise for free. Also, they are good places for neighbors to meet. For example, my city opened a small park last year, and now my parents walk there with their friends every evening. That's why I think parks are worth the money.", tip: "should로 물으면 should로 받아요." }),
    ],
  },
  {
    id: "p3-i",
    part: 3,
    title: "외국어 공부 통화",
    context: { kind: "scenario", text: "Imagine that you are talking on the telephone with a coworker. You are talking about learning languages." },
    questions: [
      q(3, 0, { id: "p3-i-1", qNo: 5, prompt: "What language are you learning now, and how long have you studied it?", sample: "I'm learning English now, and I have studied it for about ten years.", tip: "How long have you는 have + p.p.로 받아요." }),
      q(3, 1, { id: "p3-i-2", qNo: 6, prompt: "Where do you usually study, and why do you study there?", sample: "I usually study at a library near my home because it's quiet and I can focus better.", tip: "장소 뒤에 because를 바로 붙이세요." }),
      q(3, 2, { id: "p3-i-3", qNo: 7, prompt: "What is the best way to improve speaking skills in a foreign language?", sample: "I think the best way is to record your own voice. First, you can hear mistakes that you don't notice while speaking. Also, you can compare your recordings and see your progress. For example, I recorded one answer every day for a month, and I stopped making the same grammar mistakes. It's free, and you can do it anywhere.", tip: "방법을 물으면 the best way is to + 동사로 답해요." }),
    ],
  },
  {
    id: "p3-j",
    part: 3,
    title: "집안일과 여가 설문",
    context: { kind: "scenario", text: "Imagine that a lifestyle magazine is doing research. You have agreed to participate in a telephone interview about housework." },
    questions: [
      q(3, 0, { id: "p3-j-1", qNo: 5, prompt: "Who does most of the housework in your home, and how often do you clean?", sample: "My brother and I share the housework, and we clean the house every Saturday morning.", tip: "사람과 횟수를 모두 답하세요." }),
      q(3, 1, { id: "p3-j-2", qNo: 6, prompt: "What kind of housework do you dislike the most, and why?", sample: "I dislike washing the dishes the most because it takes a long time and my hands get dry.", tip: "dislike 뒤에는 -ing를 쓰세요." }),
      q(3, 2, { id: "p3-j-3", qNo: 7, prompt: "Do you think robots will do most of our housework in the future? Why or why not?", sample: "Yes, I think robots will do most of our housework. First, technology is getting better and cheaper every year. Also, people are busy, so they want more free time. For example, I bought a robot vacuum last year, and it cleans my floor while I'm at work. I believe there will be robots for cooking and laundry soon.", tip: "미래 질문은 will로 받고 지금 있는 물건을 예로 드세요." }),
    ],
  },
  {
    id: "p4-d",
    part: 4,
    title: "마케팅 세미나 일정",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hi, I'm planning to attend the marketing seminar this month, but I can't find the program. I hope you can answer some questions.",
      title: "Small Business Marketing Seminar",
      subtitle: "Friday, September 18 · Harbor Hotel, 2nd floor · $40 (lunch included)",
      columns: ["Time", "Program", "Speaker"],
      rows: [
        ["9:00 – 9:30 a.m.", "Registration", "—"],
        ["9:30 – 10:30 a.m.", "Talk: Finding Your Customers", "Nina Torres"],
        ["10:45 a.m. – 12:00 p.m.", "Workshop: Writing Online Ads", "Paul Greene"],
        ["12:00 – 1:00 p.m.", "Lunch", "—"],
        ["1:00 – 2:00 p.m.", "Talk: Using Social Media", "Nina Torres"],
        ["2:00 – 3:00 p.m.", "Panel Discussion (moved from 3:00)", "All speakers"],
      ],
    },
    questions: [
      q(4, 0, { id: "p4-d-1", qNo: 8, prompt: "Where will the seminar be held, and what time does the first talk begin?", sample: "The seminar will be held on the second floor of the Harbor Hotel, and the first talk begins at 9:30 a.m.", tip: "장소는 in/on/at을 붙여 문장으로 바꾸세요." }),
      q(4, 1, { id: "p4-d-2", qNo: 9, prompt: "I heard that I need to bring my own lunch. Is that right?", sample: "No, you don't need to bring your lunch. The fee is 40 dollars, and lunch is included.", tip: "아니라고 먼저 답하고 표의 근거를 말하세요." }),
      q(4, 2, { id: "p4-d-3", qNo: 10, repeat: true, prompt: "Can you tell me about all the sessions that Nina Torres will lead?", sample: "Sure. Nina Torres will lead two sessions by herself. First, she will give a talk on finding your customers from 9:30 to 10:30 a.m. After lunch, she will give another talk on using social media from 1 to 2 p.m. She will also join the panel discussion at 2.", tip: "같은 이름이 나오는 줄을 모두 찾고, 모든 연사가 나오는 순서도 확인하세요." }),
    ],
  },
  {
    id: "p4-e",
    part: 4,
    title: "지원자 이력서",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hello, this is Grace. I'm going to interview Daniel Foster this afternoon, but I don't have his résumé. Can you help me?",
      title: "Résumé — Daniel Foster",
      subtitle: "Position wanted: Hotel Manager",
      columns: ["Section", "Details", "Year"],
      rows: [
        ["Education", "Master's degree, Hotel Management, Lakeview University", "2016"],
        ["Education", "Bachelor's degree, Business, Central College", "2013"],
        ["Work experience", "Assistant Manager, Sunrise Hotel", "2019 – present"],
        ["Work experience", "Front Desk Clerk, City Inn", "2016 – 2019"],
        ["Skills", "Fluent in Spanish and French", "—"],
        ["Skills", "Hotel reservation software certificate", "2020"],
      ],
    },
    questions: [
      q(4, 0, { id: "p4-e-1", qNo: 8, prompt: "Where did he get his master's degree, and when did he finish it?", sample: "He got his master's degree in hotel management from Lakeview University in 2016.", tip: "학력은 got ... from ... in ...으로 이어요." }),
      q(4, 1, { id: "p4-e-2", qNo: 9, prompt: "Our hotel has many guests from Mexico. Do you think he can communicate with them?", sample: "Yes, I think so. According to his résumé, he is fluent in Spanish and French.", tip: "조건을 표의 Skills와 연결하세요." }),
      q(4, 2, { id: "p4-e-3", qNo: 10, repeat: true, prompt: "Could you tell me about his work experience in detail?", sample: "Sure. He has worked at two hotels. First, he worked as a front desk clerk at City Inn from 2016 to 2019. Since 2019, he has worked as an assistant manager at the Sunrise Hotel.", tip: "끝난 일은 worked, 지금도 하는 일은 has worked예요." }),
    ],
  },
  {
    id: "p4-f",
    part: 4,
    title: "면접 일정표",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hi, this is Marcus. I have to interview some people tomorrow, but I left the schedule at the office. Could you check it for me?",
      title: "Interview Schedule — Greenleaf Foods",
      subtitle: "Wednesday, May 6 · Meeting Room 4",
      columns: ["Time", "Applicant", "Position", "Experience"],
      rows: [
        ["9:30 a.m.", "Amy Chen", "Accountant", "3 years"],
        ["10:15 a.m.", "Robert Diaz", "Sales Manager", "8 years"],
        ["11:00 a.m.", "Julia Stone — CANCELED", "Accountant", "5 years"],
        ["1:30 p.m.", "Kevin Park", "Web Designer", "2 years"],
        ["2:15 p.m.", "Laura Hill", "Sales Manager", "6 years"],
      ],
    },
    questions: [
      q(4, 0, { id: "p4-f-1", qNo: 8, prompt: "What time is the first interview, and who will I meet?", sample: "The first interview is at 9:30 a.m., and you will meet Amy Chen. She is applying for the accountant position.", tip: "시간과 이름, 지원한 자리까지 말하면 15초가 차요." }),
      q(4, 1, { id: "p4-f-2", qNo: 9, prompt: "I remember that I have three interviews in the morning. Is that correct?", sample: "Actually, you have only two interviews in the morning. The 11 o'clock interview with Julia Stone has been canceled.", tip: "개수를 고쳐 주고 이유가 되는 줄을 말하세요." }),
      q(4, 2, { id: "p4-f-3", qNo: 10, repeat: true, prompt: "Could you give me all the details about the people applying for the sales manager position?", sample: "Sure. There are two applicants for the sales manager position. The first one is Robert Diaz. His interview is at 10:15 a.m., and he has eight years of experience. The other one is Laura Hill. You will meet her at 2:15 p.m., and she has six years of experience.", tip: "The first one is, The other one is로 두 사람을 나누세요." }),
    ],
  },
  {
    id: "p4-g",
    part: 4,
    title: "도서 축제 일정",
    readSec: PART_SPECS[4].readSec,
    context: {
      kind: "schedule",
      intro: "Hello, I'd like to take my children to the book festival this weekend. Can I ask you a few questions about it?",
      title: "Riverside Book Festival",
      subtitle: "Saturday, October 10 · Central Park · Free entry",
      columns: ["Time", "Event", "Place", "Note"],
      rows: [
        ["10:00 a.m.", "Opening Concert", "Main Stage", "All ages"],
        ["11:00 a.m.", "Picture Book Reading", "Kids' Tent", "Ages 4–7"],
        ["12:30 p.m.", "Meet the Author: Helen Ward", "Main Stage", "All ages"],
        ["2:00 p.m.", "Make Your Own Book", "Kids' Tent", "Ages 6–12, $5 for materials"],
        ["3:30 p.m.", "Used Book Market", "East Gate", "Cash only"],
      ],
    },
    questions: [
      q(4, 0, { id: "p4-g-1", qNo: 8, prompt: "What is the date of the festival, and where does it take place?", sample: "The festival is on Saturday, October 10th, and it takes place in Central Park.", tip: "날짜는 서수 tenth로 읽으세요." }),
      q(4, 1, { id: "p4-g-2", qNo: 9, prompt: "I'd like to buy some used books with my credit card. Will that be okay?", sample: "I'm sorry, but the used book market accepts cash only. It starts at 3:30 p.m. at the East Gate, so please bring some cash.", tip: "안 된다고 먼저 말하고 해결 방법을 붙이세요." }),
      q(4, 2, { id: "p4-g-3", qNo: 10, repeat: true, prompt: "My children are six years old. Could you tell me about the events in the Kids' Tent?", sample: "Of course. There are two events in the Kids' Tent, and your children can join both of them. First, there is a picture book reading at 11 a.m. for ages four to seven. After that, they can make their own books at 2 p.m. It costs five dollars for materials.", tip: "장소와 나이, 조건이 두 개예요. 둘 다 맞는지 확인하세요." }),
    ],
  },
  {
    id: "p5-g",
    part: 5,
    title: "유연 근무제",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-g-1", qNo: 11, prompt: "Do you agree or disagree with the following statement? Employees should be allowed to choose their own working hours. Give specific reasons and examples to support your opinion.", sample: "I agree that employees should be allowed to choose their own working hours for two reasons. First of all, everyone has a different time when they can focus best. This means they can finish more work in less time. Also, it helps people balance work and family. For example, my older sister has a young son, and she used to feel stressed every morning. After her company let her start at ten, she was able to take him to school and arrive at work in a good mood. Her work also got better. For these reasons, I agree with the statement.", tip: "가족의 변화를 before와 after로 보여 주면 예시가 길고 분명해져요." }),
    ],
  },
  {
    id: "p5-h",
    part: 5,
    title: "학교에서 배우는 돈 관리",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-h-1", qNo: 11, prompt: "Do you agree or disagree with the following statement? High schools should teach students how to manage money. Give specific reasons and examples to support your opinion.", sample: "I agree that high schools should teach students how to manage money. First of all, students will need this skill soon after they graduate. If they learn it early, they can avoid serious problems later. On top of that, many parents are too busy to teach it at home. For example, when I got my first job, I didn't know how to make a budget, so I spent almost all of my salary on clothes and food. It took me a year to start saving money. If I had learned about it at school, I would have saved much more. That's why I agree with this idea.", tip: "If I had learned ..., I would have ...는 후회를 말하는 문장이에요. 어려우면 I wish I had learned it earlier로 바꾸세요." }),
    ],
  },
  {
    id: "p5-i",
    part: 5,
    title: "팀 작업 vs 혼자 작업",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-i-1", qNo: 11, prompt: "Some people prefer to work in a team, while others prefer to work alone. Which do you prefer and why? Give specific reasons and examples to support your opinion.", sample: "I prefer to work in a team rather than alone. The main reason is that people can share different ideas. As a result, they can find better solutions. Also, working with others makes difficult tasks less stressful. For example, when I was in college, I had to prepare a big presentation. I was good at design, but I was afraid of speaking in public. One of my teammates was a great speaker, so we divided the work, and we got the best grade in the class. If I had done it alone, it would have been much harder. For these reasons, I prefer working in a team.", tip: "서로의 부족한 점을 채운 이야기는 팀 주제에 두루 쓸 수 있어요." }),
    ],
  },
  {
    id: "p5-j",
    part: 5,
    title: "작은 도시에 사는 장점",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-j-1", qNo: 11, prompt: "What are the advantages of living in a small town? Give specific reasons and examples to support your opinion.", sample: "There are several advantages of living in a small town. First of all, housing costs much less than in a big city. This means people can live in a larger home and save money. Another advantage is that small towns are quiet and have less traffic, so people feel more relaxed. For example, my uncle moved from Seoul to a small town near the sea two years ago. He used to spend two hours a day driving to work, but now he walks to his office in ten minutes. He looks much healthier and happier than before. For these reasons, I think a small town is a great place to live.", tip: "장점만 물었으니 단점은 말하지 마세요. Another advantage is that으로 두 번째를 열어요." }),
    ],
  },
  {
    id: "p5-k",
    part: 5,
    title: "면접에서 중요한 것",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-k-1", qNo: 11, prompt: "Which of the following is the most important when hiring a new employee: work experience, a positive attitude, or a university degree? Give specific reasons and examples to support your opinion.", sample: "I think a positive attitude is the most important when hiring a new employee. First, skills can be taught, but it is hard to change someone's attitude. If a person wants to learn, they will improve quickly. Second, a positive person makes the whole team work better. For example, a new coworker joined my team last year. She had no experience in our field, but she always asked questions and thanked people for their help. After three months, she knew our work very well, and everyone enjoyed working with her. That's why I believe attitude matters more than experience or a degree.", tip: "마지막 문장에서 나머지 두 선택지를 한 번 언급하면 비교가 마무리돼요." }),
    ],
  },
  {
    id: "p5-l",
    part: 5,
    title: "종이책 vs 전자책",
    context: { kind: "none" },
    questions: [
      q(5, 0, { id: "p5-l-1", qNo: 11, prompt: "Do you prefer to read paper books or e-books? Give specific reasons and examples to support your opinion.", sample: "I prefer to read e-books for two reasons. First of all, they are easy to carry. I can keep hundreds of books on one small device, so I can read anywhere. On top of that, e-books are usually cheaper than paper books. For example, I used to carry two heavy books in my bag every day, and my shoulders often hurt. Last winter, I bought an e-book reader. Since then, I have read more than twenty books on the subway, and I have saved a lot of space at home. For these reasons, e-books are a better choice for me.", tip: "Since then, I have ...는 어떤 일이 있은 뒤 지금까지의 변화를 말할 때 좋아요." }),
    ],
  },
];

export const QUESTION_SETS: QuestionSet[] = [...BASE_SETS, ...EXTRA_SETS, ...MORE_SETS].sort((a, b) => a.part - b.part);

export const SETS_BY_PART = (part: PartNo) => QUESTION_SETS.filter((s) => s.part === part);
export const findSet = (id: string) => QUESTION_SETS.find((s) => s.id === id);
export const findQuestion = (id: string) => {
  for (const s of QUESTION_SETS) {
    const qq = s.questions.find((x) => x.id === id);
    if (qq) return { set: s, question: qq };
  }
  return null;
};
