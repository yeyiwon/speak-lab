import type { Unit } from "./types";

const IIBC_FORMAT = { label: "IIBC, TOEIC Speaking Test Format", url: "https://www.iibc-global.org/english/toeic/test/speaking/about/format.html" };
const IIBC_SCORE = { label: "IIBC, Score Descriptor Table", url: "https://www.iibc-global.org/english/toeic/test/speaking/guide05/guide05_01/score_descriptor.html" };
const IIBC_2022 = { label: "IIBC, 2022년 형식 변경 안내", url: "https://www.iibc-global.org/english/info/speaking_format.html" };

export const BASIC_UNITS: Unit[] = [
  {
    id: "start",
    title: "시험 한눈에 보기",
    short: "시험 한눈에",
    intro: "무엇을 몇 초 동안 말하는지, 무엇으로 점수를 매기는지 먼저 알아 두면 연습할 것이 정해져요.",
    paragraphs: [
      {
        id: "start-shape",
        title: "11문제, 약 20분",
        key: "다섯 파트에서 11문제를 말하고, 파트마다 준비 시간과 답변 시간이 달라요.",
        easy: {
          lead: "짧은 발표 11개를 이어서 하는 시험이에요.",
          text: [
            "화면에 문제가 나오면 준비 시간이 흐르고, 신호음이 울리면 바로 말해야 해요. 되돌아가서 다시 말할 수는 없어요.",
            "파트 3과 파트 4는 준비가 3초뿐이에요. 그래서 이 두 파트는 생각해서 만드는 말보다 입에 붙은 첫 문장이 더 중요해요.",
          ],
        },
        table: {
          head: ["문제", "하는 일", "준비", "답변"],
          rows: [
            ["1~2번 (Part 1)", "지문 소리 내어 읽기", "45초", "각 ==45초=="],
            ["3~4번 (Part 2)", "사진 묘사하기", "45초", "각 ==30초=="],
            ["5~7번 (Part 3)", "전화 질문에 답하기", "각 3초", "==15·15·30초=="],
            ["8~10번 (Part 4)", "표를 보고 답하기", "표 읽기 45초, 각 3초", "==15·15·30초=="],
            ["11번 (Part 5)", "의견 말하기", "45초", "==60초=="],
          ],
        },
        body: ["10번 질문은 ==두 번== 들려줘요. 화면에 글로는 나오지 않아요.", "11번 준비 시간은 2022년 6월에 30초에서 ==45초==로 늘었어요. 오래된 책에는 30초로 나와 있을 수 있어요."],
        drills: [
          { q: "사진 묘사(3~4번)는 준비와 답변이 각각 몇 초인가요?", ans: "준비 45초, 답변 30초예요." },
          { q: "7번과 10번의 답변 시간은 몇 초인가요?", ans: "둘 다 30초예요. 그 앞의 5·6번과 8·9번은 15초예요." },
          { q: "10번 질문은 몇 번 들려주나요?", ans: "두 번이에요. 첫 번째에 조건을, 두 번째에 표의 위치를 확인하세요." },
          { q: "11번의 준비와 답변 시간은요?", ans: "준비 45초, 답변 60초예요." },
        ],
      },
      {
        id: "start-criteria",
        title: "무엇으로 점수를 매기나요",
        key: "뒤 문제로 갈수록 채점 항목이 쌓여요. 발음에서 시작해 문법과 어휘, 내용까지 봐요.",
        easy: {
          lead: "게임에서 스테이지가 오를 때마다 미션이 하나씩 추가되는 것과 같아요.",
          text: [
            "1~2번은 읽기만 하니까 발음과 억양만 봐요. 사진 묘사부터는 직접 문장을 만드니까 문법, 어휘, 문장 사이의 연결도 봐요.",
            "5번부터는 질문에 맞는 답인지, 묻는 것에 빠짐없이 답했는지까지 들어가요. 영어가 유창해도 질문 하나를 빼먹으면 점수가 깎이는 이유예요.",
          ],
        },
        fig: {
          k: "flow",
          items: [
            ["1~2번", "발음, 억양과 강세"],
            ["3~4번", "여기에 문법, 어휘, 연결"],
            ["5~10번", "여기에 내용의 관련성, 완성도"],
            ["11번", "모든 항목을 60초 동안"],
          ],
        },
        table: {
          head: ["문제", "점수 범위", "먼저 챙길 것"],
          rows: [
            ["1~10번", "각 ==0~3점==", "빈칸 없이 끝까지 말하기"],
            ["11번", "==0~5점==", "입장과 이유가 이어지게 말하기"],
          ],
        },
        body: ["항목별 원점수를 모아 0~200점으로 바꿔서 알려 줘요. 문제마다 몇 점씩 반영되는지는 공식 안내에서 확인하지 못했어요."],
        drills: [
          { q: "1~2번에서 보는 채점 항목 두 가지는?", ans: "발음, 그리고 억양과 강세예요." },
          { q: "사진 묘사부터 추가되는 항목 세 가지는?", ans: "문법, 어휘, 문장 사이의 연결(cohesion)이에요." },
          { q: "질문이 두 개인데 하나만 답하면 어느 항목에서 손해를 보나요?", ans: "내용의 완성도예요. 5번부터 채점에 들어가요." },
          { q: "0~5점으로 채점하는 문제는 몇 번인가요?", ans: "11번이에요. 나머지는 0~3점이에요." },
        ],
      },
      {
        id: "start-level",
        title: "점수대마다 무엇이 다른가요",
        key: "130점대와 160점대를 가르는 것은 의견의 이유가 듣는 사람에게 분명히 전해지는지예요.",
        easy: {
          lead: "단어를 많이 아는 순서가 아니라, 듣는 사람이 편한 순서예요.",
          text: [
            "110점대는 의견을 말하려다 길게 멈추거나 말이 흐려져요. 130점대는 관련 있는 답을 하지만 이유가 가끔 불분명해요. 160점대는 조금 틀려도 의견과 이유가 잘 전해져요.",
            "그래서 어려운 표현을 외우기보다 쉬운 문장으로 이유를 끝까지 말하는 연습이 먼저예요.",
          ],
        },
        table: {
          head: ["점수", "말하기 모습", "다음 단계로 가려면"],
          rows: [
            ["190~200", "길게 이어 말해도 자연스럽고 정확해요", "지금 상태 유지하기"],
            ["160~180", "의견을 잘 전하지만 길어지면 머뭇거림이나 실수가 조금 있어요", "긴 답에서 ==문장 연결== 다듬기"],
            ["130~150", "알맞은 답을 하지만 ==이유가 불분명==할 때가 있어요", "이유마다 결과 한 문장 붙이기"],
            ["110~120", "의견을 말하기가 버겁고 ==길게 멈춰요==", "첫 문장과 틀을 입에 붙이기"],
            ["80~100", "답이 한 문장에 그치는 때가 많아요", "15초 답변 두 문장 채우기"],
          ],
        },
        deep: {
          label: "AL, IH 같은 등급은 몇 점인가요",
          items: [
            "국내 성적에는 등급이 함께 표시돼요. 여러 학습 사이트에서 공통으로 안내하는 구간은 AL 160~170, IH 140~150, IM3 130, IM2 120, IM1 110점이에요.",
            "이 구간은 공식 페이지에서 직접 확인하지 못했어요. 회사나 학교에 낼 점수라면 접수 사이트에서 한 번 더 확인하세요.",
          ],
        },
        drills: [
          { q: "130점대 답변에서 자주 부족한 것은?", ans: "이유의 분명함이에요. 관련 있는 답은 하지만 왜 그런지가 흐려질 때가 있어요." },
          { q: "110점대에서 먼저 줄여야 할 것은?", ans: "긴 멈춤이에요. 첫 문장과 틀을 외워 두면 가장 빨리 줄어요." },
          { q: "이유를 분명하게 만드는 가장 쉬운 방법은?", ans: "이유 뒤에 ‘그래서 어떻게 되는지’를 한 문장 붙이는 거예요." },
        ],
      },
      {
        id: "start-loop",
        title: "이렇게 연습하세요",
        key: "듣고, 따라 하고, 녹음하고, 고쳐서 한 번 더 말하는 네 단계를 같은 문제에 반복해요.",
        easy: {
          lead: "새 문제 열 개보다 같은 문제 세 번이 더 빨리 늘어요.",
          text: [
            "처음 말할 때는 무슨 말을 할지 찾느라 바빠요. 두 번째에는 할 말이 있으니 문장이 매끄러워지고, 세 번째에는 발음과 억양까지 신경 쓸 여유가 생겨요.",
            "녹음을 들을 때는 한 번에 하나만 고르세요. 오늘은 멈춘 곳, 내일은 단어 끝소리처럼요.",
          ],
        },
        fig: { k: "flow", items: [["배우기", "단원 하나와 옆의 말해 보기"], ["문장", "막힌 문장 10개"], ["실전", "시험 시간으로 녹음"], ["복습", "녹음을 듣고 같은 문제 다시"]] },
        table: {
          head: ["남은 기간", "앞부분", "뒷부분"],
          rows: [
            ["4주", "1~2주: 단원을 하루 하나씩", "3~4주: 파트를 섞어 실전, 막힌 문제 복습"],
            ["2주", "1주: 파트 3·5 뼈대와 발음", "2주: 매일 실전 한 세트와 복습"],
            ["3일", "첫 문장과 마무리 문장만 외우기", "파트마다 한 세트씩 시간 맞춰 말하기"],
          ],
        },
        body: ["위 기간표는 SPEAK LAB이 권하는 순서예요. 점수를 보장하는 공식 계획은 아니에요."],
        drills: [
          { q: "녹음을 들을 때 한 번에 몇 가지를 고치는 게 좋을까요?", ans: "하나예요. 멈춘 곳, 끝소리, 억양 중 하나만 골라 다시 말하세요." },
          { q: "같은 문제를 세 번 말하면 세 번째에는 무엇에 신경 쓸 수 있나요?", ans: "발음과 억양이에요. 내용은 이미 정해졌으니까요." },
        ],
      },
    ],
    sources: [IIBC_FORMAT, IIBC_SCORE, IIBC_2022],
  },
  {
    id: "sound",
    title: "발음과 억양 기초",
    short: "발음·억양",
    intro: "원어민처럼 들릴 필요는 없어요. 듣는 사람이 한 번에 알아듣게 만드는 것부터 챙겨요.",
    paragraphs: [
      {
        id: "sound-vowel",
        title: "없는 ‘으’와 ‘이’ 빼기",
        key: "영어 자음 뒤에 ‘으’나 ‘이’를 붙이면 글자 수가 늘어서 다른 단어처럼 들려요.",
        easy: {
          lead: "strike는 한 박자인데 우리는 ‘스트라이크’ 다섯 박자로 말해요.",
          text: [
            "한국어는 자음만으로 소리를 끝내지 않는 때가 많아서 우리도 모르게 모음을 넣어요. 영어는 자음끼리 바로 붙어요.",
            "손뼉을 치면서 말해 보세요. 모음이 하나면 손뼉도 한 번이에요. 끝 자음은 입 모양만 만들고 소리를 작게 닫아요.",
          ],
        },
        table: {
          head: ["단어", "흔한 발음", "바꿀 점"],
          rows: [
            ["strike", "스-트-라-이-크", "==한 박자==. str을 붙여서 한 번에"],
            ["change", "체-인-지", "==한 박자==. 끝의 ‘이’를 빼고 입을 모으며 닫기"],
            ["desk", "데-스-크", "==한 박자==. sk는 숨소리로만"],
            ["help me", "헬-프-미", "==두 박자==. p에서 입술을 닫고 바로 me"],
          ],
        },
        ex: [
          { en: "Please bring a large desk to the front.", ko: "큰 책상을 앞으로 가져와 주세요." },
          { en: "The bus stops across the street.", ko: "버스는 길 건너편에 서요." },
        ],
        drills: [
          { read: true, q: "끝소리에 ‘이’를 붙이지 말고 읽어 보세요", en: "We need to change the large orange box.", tip: "change, large, orange 모두 끝에 ‘이’가 없어요." },
          { read: true, q: "자음을 붙여서 한 박자로 읽어 보세요", en: "The students spread fresh bread on a plate.", tip: "spread, fresh, bread, plate는 각각 한 박자예요." },
          { q: "strike, desk, street의 박자 수는?", ans: "모두 한 박자예요. 모음 소리가 하나뿐이니까요." },
        ],
      },
      {
        id: "sound-pairs",
        title: "f와 p, r과 l, v와 b, th",
        key: "입술과 혀의 위치만 바꾸면 돼요. f와 v는 윗니가 아랫입술에, th는 혀끝이 이 사이에 있어요.",
        easy: {
          lead: "귀로 구별하기 어려우면 거울로 입 모양을 확인하세요.",
          text: [
            "p와 b는 두 입술이 닫혔다 터져요. f와 v는 입술이 닫히지 않고 바람이 계속 새요. 그래서 f는 길게 끌 수 있지만 p는 끌 수 없어요.",
            "l은 혀끝이 윗니 뒤에 닿아요. r은 혀가 아무 데도 닿지 않고 입술이 살짝 모여요.",
          ],
        },
        table: {
          head: ["소리", "입 모양", "비교해서 말하기"],
          rows: [
            ["f / p", "f는 ==윗니와 아랫입술==", "coffee / copy, file / pile"],
            ["v / b", "v는 ==윗니와 아랫입술==을 울리면서", "vest / best, very / berry"],
            ["r / l", "r은 ==혀가 닿지 않게==", "right / light, collect / correct"],
            ["th / s", "th는 ==혀끝을 이 사이==에", "think / sink, mouth / mouse"],
            ["z / j", "z는 s 자리에서 목을 울리기", "zoo / Jew, zone / Joan"],
          ],
        },
        ex: [
          { en: "I left the coffee and the copies on the right.", ko: "커피와 복사본을 오른쪽에 두었어요." },
          { en: "I think the third file is very light.", ko: "세 번째 파일은 아주 가벼운 것 같아요." },
        ],
        drills: [
          { read: true, q: "f와 p를 구별해서 읽어 보세요", en: "Please file the copies before the coffee break." },
          { read: true, q: "r과 l을 구별해서 읽어 보세요", en: "Turn right at the traffic light near the library." },
          { read: true, q: "v와 b를 구별해서 읽어 보세요", en: "The best view is from the seventh level." },
          { read: true, q: "혀끝을 이 사이에 두고 읽어 보세요", en: "There are three things I think about every Thursday." },
        ],
      },
      {
        id: "sound-stress",
        title: "단어마다 힘주는 자리",
        key: "강세가 있는 음절은 더 길고, 더 높고, 더 또렷해요. 나머지는 짧고 흐리게 지나가요.",
        easy: {
          lead: "고무줄을 한 군데만 길게 늘인다고 생각하세요.",
          text: [
            "한국어는 음절마다 길이가 비슷해요. 영어 단어를 그렇게 읽으면 강세가 사라져서, 발음이 맞아도 못 알아듣는 때가 있어요.",
            "새 단어는 뜻과 함께 힘주는 자리도 외우세요. 큰 동그라미가 그 자리예요.",
          ],
        },
        fig: {
          k: "stress",
          items: [
            { word: "available", syl: ["a", "vail", "a", "ble"], on: 1, ko: "이용할 수 있는" },
            { word: "conference", syl: ["con", "fer", "ence"], on: 0, ko: "회의" },
            { word: "registration", syl: ["reg", "is", "tra", "tion"], on: 2, ko: "등록" },
            { word: "development", syl: ["de", "vel", "op", "ment"], on: 1, ko: "개발" },
            { word: "comfortable", syl: ["comf", "ta", "ble"], on: 0, ko: "편안한" },
            { word: "photographer", syl: ["pho", "tog", "ra", "pher"], on: 1, ko: "사진가" },
          ],
        },
        body: ["-tion, -sion, -ic, -ity로 끝나면 ==바로 앞 음절==에 힘을 줘요: inforMAtion, ecoNOMic, aBILity.", "두 단어가 붙은 명사는 보통 ==앞 단어==에 힘을 줘요: PARKing lot, CREDit card."],
        drills: [
          { read: true, q: "강세를 살려 읽어 보세요: 등록, 정보, 예약", en: "For information about registration, please check your reservation." },
          { read: true, q: "강세를 살려 읽어 보세요: 개발, 이용할 수 있는", en: "The development team is available this afternoon." },
          { q: "-tion으로 끝나는 단어는 어디에 힘을 주나요?", ans: "바로 앞 음절이에요. inforMAtion, presenTAtion처럼요." },
          { q: "photographer는 몇 번째 음절에 힘을 주나요?", ans: "두 번째예요. phoTOGrapher." },
        ],
      },
      {
        id: "sound-rhythm",
        title: "문장에서는 내용어만 크게",
        key: "뜻을 가진 단어는 길고 크게, a·the·of·to 같은 단어는 짧고 약하게 말하면 리듬이 생겨요.",
        easy: {
          lead: "전보를 보낸다면 남길 단어에만 힘을 주세요.",
          text: [
            "“The MEETing will be HELD in the MAIN HALL.”에서 힘준 단어만 들어도 뜻이 통해요. 나머지는 그 사이를 빠르게 채우는 말이에요.",
            "모든 단어를 똑같이 또박또박 읽으면 오히려 중요한 정보가 묻혀요.",
          ],
        },
        table: {
          head: ["크게", "작게"],
          rows: [
            ["명사, 동사, 형용사, 부사", "관사(a, the), 전치사(of, to, at)"],
            ["==숫자, 시간, 이름==", "대명사(it, them), be동사와 조동사"],
            ["not, never 같은 부정어", "and, but 같은 접속사"],
          ],
        },
        ex: [
          { en: "The ==meeting== will be ==held== in the ==main hall== at ==noon==.", ko: "회의는 정오에 본관 홀에서 열려요." },
          { en: "You can ==pick up== your ==tickets== at the ==front desk==.", ko: "표는 안내 데스크에서 받으실 수 있어요." },
        ],
        drills: [
          { read: true, q: "내용어만 크게 읽어 보세요", en: "The train to the airport leaves at ten fifteen." },
          { read: true, q: "부정어에 힘을 주어 읽어 보세요", en: "Please do not leave your bags near the entrance." },
          { q: "이 문장에서 크게 읽을 단어는? The store is open from nine to six.", ans: "store, open, nine, six예요. The, is, from, to는 짧게 지나가요." },
        ],
      },
      {
        id: "sound-ending",
        title: "끝소리 -s, -ed와 이어 말하기",
        key: "끝소리가 빠지면 문법 실수로 들려요. 다음 단어가 모음이면 끝 자음을 넘겨 붙이세요.",
        easy: {
          lead: "끝소리는 다음 단어에 얹으면 훨씬 쉬워요.",
          text: [
            "“works in”은 ‘웍스 인’보다 ‘웍신’에 가깝게 이어져요. 혼자 떨어진 s를 내는 것보다 다음 모음에 붙이는 쪽이 편해요.",
            "사진 묘사에서 is wearing, stands처럼 끝소리가 뜻을 바꾸는 때가 많으니 녹음에서 끝소리만 따로 확인해 보세요.",
          ],
        },
        table: {
          head: ["끝소리", "언제", "예"],
          rows: [
            ["-ed를 ==t==로", "k, p, s, sh, ch, f 뒤", "worked, helped, finished"],
            ["-ed를 ==d==로", "모음과 나머지 자음 뒤", "called, opened, changed"],
            ["-ed를 ==id==로", "t, d 뒤에서만", "wanted, needed, started"],
            ["-s를 ==iz==로", "s, z, sh, ch, j 뒤", "watches, offices, changes"],
          ],
        },
        ex: [
          { en: "She works in an office and takes a bus.", ko: "그녀는 사무실에서 일하고 버스를 타요." },
          { en: "I picked it up and turned it on.", ko: "그것을 집어서 켰어요." },
        ],
        drills: [
          { read: true, q: "-ed 소리를 구별해서 읽어 보세요", en: "I called the office, asked a question, and waited for an answer.", tip: "called는 d, asked는 t, waited는 id 소리예요." },
          { read: true, q: "끝 자음을 다음 모음에 붙여 읽어 보세요", en: "Turn it off and put it on a shelf." },
          { read: true, q: "복수 -s를 살려 읽어 보세요", en: "Two boxes of oranges are on the shelves." },
          { q: "-ed를 ‘이드’로 읽는 것은 언제인가요?", ans: "t나 d 소리 뒤에서만이에요. wanted, needed처럼요. worked를 ‘워크이드’로 읽지 마세요." },
        ],
      },
    ],
    sources: [
      { label: "Hong 외, Interspeech 2010 (한국인 학습자의 영어 발음)", url: "https://www.isca-archive.org/interspeech_2010/hong10c_interspeech.pdf" },
      { label: "Shin, UCL 박사 논문 2014 (한국인의 모음 삽입)", url: "https://discovery-pp.ucl.ac.uk/1425728/1/Dong-Jin_Shin_PhD_THESIS_edited_version%5B1%5D_2014.pdf" },
    ],
  },
  {
    id: "p1",
    part: 1,
    title: "Part 1 지문 읽기",
    short: "Part 1 읽기",
    intro: "내용을 만들 필요가 없는 파트예요. 끊을 곳과 올리고 내릴 곳만 정하면 준비가 끝나요.",
    paragraphs: [
      {
        id: "p1-prep",
        title: "준비 45초 쓰는 법",
        key: "소리 내어 한 번 끝까지 읽고, 걸린 단어만 다시 읽어요.",
        easy: {
          lead: "눈으로만 읽으면 준비가 아니에요. 입으로 읽어야 걸리는 곳이 보여요.",
          text: [
            "보통 속도면 지문을 한 번 읽는 데 35초 안팎이 걸려요. 남은 시간에는 이름, 숫자, 긴 단어만 두세 번 반복하세요.",
            "모르는 단어가 나와도 멈추지 마세요. 가장 그럴듯하게 읽고 지나가는 편이 다시 읽는 것보다 자연스러워요.",
          ],
        },
        fig: { k: "time", items: [["소리 내어 통독", 35, "끊을 곳 확인"], ["걸린 단어 반복", 10, "이름, 숫자"]] },
        body: ["답변할 때 45초를 꼭 다 쓸 필요는 없어요. ==또박또박 읽고 끝나면== 조용히 기다리세요.", "틀렸으면 그 단어만 자연스럽게 고쳐 읽고 계속 가세요. 문장 처음으로 돌아가지 마세요."],
        drills: [
          { q: "준비 시간에 가장 먼저 할 일은?", ans: "소리 내어 끝까지 한 번 읽는 거예요." },
          { read: true, q: "걸리는 단어를 먼저 찾고 읽어 보세요", en: "The Riverside Botanical Garden will host its annual photography exhibition this Thursday." },
          { q: "읽다가 단어 하나를 틀렸어요. 어떻게 하나요?", ans: "그 단어만 고쳐 읽고 그대로 이어 가요. 문장 처음으로 돌아가지 않아요." },
        ],
      },
      {
        id: "p1-chunk",
        title: "뜻 덩어리로 끊기",
        key: "쉼표와 마침표, 긴 주어 뒤, 전치사와 접속사 앞에서 끊어요.",
        easy: {
          lead: "숨 쉬는 곳이 아니라 뜻이 바뀌는 곳에서 쉬세요.",
          text: [
            "“If you have any questions, / please ask a staff member / at the front desk.”처럼 나누면 듣는 사람이 세 조각으로 이해해요.",
            "전치사와 명사 사이, 형용사와 명사 사이에서는 끊지 마세요. at / the front desk처럼 끊으면 어색해요.",
          ],
        },
        table: {
          head: ["끊는 곳", "예"],
          rows: [
            ["쉼표와 마침표", "After lunch, ==/== we will visit the museum."],
            ["긴 주어 뒤", "All visitors to the building ==/== must sign in."],
            ["접속사 앞", "Please wait here ==/== until your name is called."],
            ["긴 전치사구 앞", "The concert will take place ==/== in the main auditorium."],
          ],
        },
        ex: [
          { en: "If you have any questions, ==/== please ask a staff member ==/== at the front desk.", ko: "질문이 있으면 안내 데스크 직원에게 물어보세요." },
          { en: "Passengers traveling with small children ==/== may board the plane first.", ko: "어린아이와 함께 여행하는 승객은 먼저 탑승하실 수 있어요." },
        ],
        drills: [
          { read: true, q: "두 곳에서 끊어 읽어 보세요", en: "When you arrive at the hotel, please show your booking number to the clerk at the front desk.", tip: "hotel 뒤, 그리고 to the clerk 앞에서 짧게 쉬어요." },
          { read: true, q: "긴 주어 뒤에서 끊어 읽어 보세요", en: "Customers who spend more than fifty dollars will receive a free gift." , tip: "dollars 뒤에서 쉬어요." },
          { q: "at the front desk는 어디에서 끊나요?", ans: "끊지 않아요. 전치사부터 명사까지 한 덩어리예요." },
        ],
      },
      {
        id: "p1-tone",
        title: "올릴 곳과 내릴 곳",
        key: "나열은 올리고, 올리고, 내려요. 평서문과 의문사 질문은 끝을 내리고, Yes/No 질문은 끝을 올려요.",
        easy: {
          lead: "끝을 올리면 ‘아직 남았어요’, 내리면 ‘끝났어요’라는 신호예요.",
          text: [
            "세 가지를 나열할 때 두 번째까지 올려 두면 듣는 사람은 하나 더 나온다는 것을 알아요. 마지막에 내리면서 끝을 알려 줘요.",
            "문장마다 끝을 올리는 습관이 있으면 자신 없게 들려요. 마침표에서는 확실히 내리세요.",
          ],
        },
        fig: {
          k: "tone",
          lines: [
            [["We sell books,", "up"], ["magazines,", "up"], ["and maps.", "down"]],
            [["After the tour,", "up"], ["lunch will be served.", "down"]],
            [["Are you looking for a new car?", "up"]],
            [["Where can you find it?", "down"]],
          ],
        },
        ex: [
          { en: "Our store offers ==fresh bread==, ==homemade jam==, ==and organic fruit==.", ko: "저희 가게에는 갓 구운 빵, 수제 잼, 유기농 과일이 있어요." },
          { en: "Are you tired of slow Internet service? Then call us today.", ko: "느린 인터넷에 지치셨나요? 그렇다면 오늘 전화 주세요." },
        ],
        drills: [
          { read: true, q: "나열 억양을 살려 읽어 보세요", en: "You can enjoy live music, local food, and outdoor games." },
          { read: true, q: "질문의 끝을 올려 읽어 보세요", en: "Would you like to learn a new language this summer?" },
          { read: true, q: "앞부분은 올리고 끝은 내려 읽어 보세요", en: "Before you enter the theater, please turn off your phone." },
          { q: "Where로 시작하는 질문은 끝을 올리나요, 내리나요?", ans: "내려요. 의문사로 시작하는 질문은 끝을 내려요." },
        ],
      },
      {
        id: "p1-number",
        title: "숫자, 시간, 이름",
        key: "숫자와 이름은 이 지문의 핵심 정보예요. 앞에서 살짝 쉬고 천천히 읽어요.",
        easy: {
          lead: "전화번호를 불러 주듯 읽으세요.",
          text: [
            "준비 시간에 숫자를 영어로 한 번 소리 내어 읽어 두면 답변할 때 멈추지 않아요.",
            "처음 보는 이름은 정답이 하나로 정해져 있지 않아요. 자신 있게, 매번 같은 발음으로 읽으세요.",
          ],
        },
        table: {
          head: ["표기", "읽는 법"],
          rows: [
            ["6:45", "==six forty-five=="],
            ["2:05", "two ==oh five=="],
            ["$12.50", "twelve dollars and fifty cents, twelve fifty"],
            ["Room 304", "room three ==oh== four"],
            ["1998 / 2026", "nineteen ninety-eight / twenty twenty-six"],
            ["May 3", "May ==third=="],
            ["555-0182", "five five five, ==oh== one eight two"],
            ["15% / 50%", "fif==TEEN== percent / ==FIF==ty percent"],
          ],
        },
        drills: [
          { read: true, q: "시간과 방 번호를 읽어 보세요", en: "The workshop starts at two oh five in room three oh four." },
          { read: true, q: "fifteen과 fifty를 구별해서 읽어 보세요", en: "Save fifteen percent on shoes and fifty percent on winter coats." },
          { read: true, q: "날짜를 읽어 보세요", en: "The sale begins on May third and ends on June twenty-first." },
          { q: "$12.50을 영어로 말하면?", en: "Twelve dollars and fifty cents." },
        ],
      },
      {
        id: "p1-type",
        title: "지문 종류에 맞는 목소리",
        key: "안내는 차분하게, 광고는 밝게, 소개는 또렷하게 읽어요. 첫 문장을 보면 종류가 보여요.",
        easy: {
          lead: "내용에 맞는 사람이 되어 읽는다고 생각하세요.",
          text: ["광고를 읽을 때는 가게 직원, 안내 방송을 읽을 때는 공항 직원이 되어 보세요. 감정을 크게 넣을 필요는 없고, 강조할 단어만 달라져요."],
        },
        table: {
          head: ["종류", "첫 문장 신호", "힘줄 곳"],
          rows: [
            ["전화 안내", "Thank you for calling...", "번호와 할 일 (==press one==)"],
            ["광고", "Are you looking for...?", "장점 형용사와 ==할인 숫자=="],
            ["안내 방송", "Attention, ...", "==바뀐 정보==와 장소"],
            ["행사, 인물 소개", "Please welcome...", "==이름==과 경력"],
            ["날씨, 교통 소식", "Good morning. This is...", "==때와 정도== (heavy, until noon)"],
          ],
        },
        ex: [
          { en: "Good morning. This is your traffic report. Because of heavy rain, cars are moving slowly on the bridge.", ko: "안녕하세요. 교통 소식입니다. 폭우로 다리 위 차들이 천천히 움직이고 있어요." },
          { en: "Please welcome our next speaker, award-winning designer Hannah Brooks.", ko: "다음 연사인 수상 경력의 디자이너 해나 브룩스를 환영해 주세요." },
        ],
        drills: [
          { read: true, q: "광고처럼 밝게 읽어 보세요", en: "Are you looking for the perfect gift? Visit Maple Books, where every book is twenty percent off this week." },
          { read: true, q: "안내 방송처럼 차분하게 읽어 보세요", en: "Attention, please. The elevator on the north side is closed for repairs until three o'clock." },
          { read: true, q: "소개하듯 이름을 또렷하게 읽어 보세요", en: "Tonight, we are pleased to welcome Doctor Alan Reed, the director of the city science museum." },
        ],
      },
    ],
    sources: [IIBC_FORMAT],
  },
  {
    id: "p2",
    part: 2,
    title: "Part 2 사진 묘사",
    short: "Part 2 사진",
    intro: "사진마다 새로 고민하지 않아요. 말하는 순서를 하나로 정해 두고 단어만 갈아 끼워요.",
    paragraphs: [
      {
        id: "p2-order",
        title: "30초를 채우는 순서",
        key: "장소, 가장 눈에 띄는 사람, 그 주변, 배경, 느낌 순서로 말해요.",
        easy: {
          lead: "눈을 감은 친구에게 전화로 사진을 설명한다고 생각하세요.",
          text: [
            "먼저 어디인지 알려 줘야 친구가 장면을 떠올려요. 그다음 가장 큰 것을 말하고 작은 것으로 옮겨 가요.",
            "순서가 정해져 있으면 다음에 무엇을 말할지 찾느라 멈추지 않아요. 한 단계에 한두 문장이면 30초가 차요.",
          ],
        },
        fig: { k: "scene", scene: "park", spots: [[200, 28, "1 장소"], [112, 240, "2 눈에 띄는 사람"], [312, 210, "3 주변"], [95, 62, "4 배경"]] },
        ex: [
          { en: "==This picture was taken in== a park.", ko: "이 사진은 공원에서 찍었어요. (장소)" },
          { en: "==The first thing I can see is== a man walking his dog.", ko: "가장 먼저 개를 산책시키는 남자가 보여요. (중심 인물)" },
          { en: "==On the right side==, a woman is reading a book on a bench.", ko: "오른쪽에는 한 여자가 벤치에서 책을 읽고 있어요. (주변)" },
          { en: "==In the background==, there are some trees and buildings.", ko: "배경에는 나무와 건물들이 있어요. (배경)" },
          { en: "==It looks like== a quiet weekend morning.", ko: "조용한 주말 아침 같아요. (느낌)" },
        ],
        drills: [
          { q: "이 사진은 도서관에서 찍었어요", en: "This picture was taken in a library." },
          { q: "가장 먼저 보이는 것은 계산대 뒤의 여자예요", en: "The first thing I can see is a woman behind the counter." },
          { q: "배경에는 큰 창문이 몇 개 있어요", en: "In the background, there are some large windows." },
          { q: "말하는 순서 다섯 단계는?", ans: "장소, 눈에 띄는 사람, 주변, 배경, 느낌이에요." },
        ],
      },
      {
        id: "p2-place",
        title: "위치를 말하는 표현",
        key: "위치 표현을 문장 맨 앞에 두면 시선을 옮기면서 말할 시간을 벌어요.",
        easy: {
          lead: "카메라를 움직인다고 생각하세요. 카메라를 옮길 때마다 위치 표현을 하나 써요.",
          text: ["모든 사진에 쓰는 것은 네 가지예요. 왼쪽, 오른쪽, 가운데, 배경. 여기에 사람 기준의 표현(옆, 뒤, 앞)을 더하면 충분해요."],
        },
        table: {
          head: ["사진 기준", "사람이나 물건 기준"],
          rows: [
            ["==On the left side== of the picture", "==Next to== her, 그녀 옆에"],
            ["==On the right side== of the picture", "==Behind== the counter, 계산대 뒤에"],
            ["==In the middle== of the picture", "==In front of== the store, 가게 앞에"],
            ["==In the foreground==, 앞쪽에", "==Across from== him, 그의 맞은편에"],
            ["==In the background==, 뒤쪽에", "==Between== the two desks, 두 책상 사이에"],
          ],
        },
        ex: [
          { en: "In front of the building, several bicycles are parked.", ko: "건물 앞에 자전거 여러 대가 세워져 있어요." },
          { en: "Across from him, a woman is writing something down.", ko: "그의 맞은편에서 한 여자가 무언가를 적고 있어요." },
        ],
        drills: [
          { q: "사진 왼쪽에는 두 남자가 이야기하고 있어요", en: "On the left side of the picture, two men are talking." },
          { q: "그들 뒤에는 책장이 있어요", en: "Behind them, there is a bookshelf." },
          { q: "앞쪽에는 여행 가방 하나가 있어요", en: "In the foreground, there is a suitcase." },
          { q: "그녀의 맞은편에 한 남자가 앉아 있어요", en: "Across from her, a man is sitting." },
        ],
      },
      {
        id: "p2-action",
        title: "동작과 옷차림",
        key: "사람은 ‘is + -ing’로 지금 하는 일을, 옷은 ‘is wearing’으로 말해요.",
        easy: {
          lead: "사진은 멈춘 순간이니까 전부 ‘지금 하고 있는 중’이에요.",
          text: [
            "is를 빼먹기 쉬워요. ‘A man holding a bag’은 문장이 아니라 ‘가방을 든 남자’라는 덩어리예요. is를 넣어야 문장이 돼요.",
            "입는 동작이 아니라 입고 있는 상태는 wearing이에요. putting on은 지금 막 입는 중일 때만 써요.",
          ],
        },
        table: {
          head: ["장면", "바로 쓰는 동작"],
          rows: [
            ["일하는 곳", "==typing on== a laptop, ==pointing at== a screen, ==taking notes=="],
            ["가게", "==paying for== something, ==reaching for== an item, ==pushing== a cart"],
            ["거리, 역", "==crossing== the street, ==waiting for== a train, ==carrying== a bag"],
            ["식당, 부엌", "==serving== food, ==looking at== a menu, ==pouring== coffee"],
            ["야외", "==walking along== a path, ==leaning against== a wall, ==riding== a bike"],
          ],
        },
        ex: [
          { en: "A woman ==is reaching for== a bottle on the shelf.", ko: "한 여자가 선반의 병을 향해 손을 뻗고 있어요." },
          { en: "He ==is wearing== glasses and a dark blue jacket.", ko: "그는 안경과 짙은 파란색 재킷을 입고 있어요." },
          { en: "Both of them ==are looking at== the same screen.", ko: "두 사람 모두 같은 화면을 보고 있어요." },
        ],
        drills: [
          { q: "한 남자가 카트를 밀고 있어요", en: "A man is pushing a cart." },
          { q: "그녀는 초록색 앞치마를 입고 있어요", en: "She is wearing a green apron." },
          { q: "몇 사람이 길을 건너고 있어요", en: "Some people are crossing the street." },
          { q: "그는 벽에 기대어 있어요", en: "He is leaning against the wall." },
          { q: "A man holding a cup. 무엇이 빠졌나요?", ans: "is가 빠졌어요. A man is holding a cup." },
        ],
      },
      {
        id: "p2-object",
        title: "사람이 적은 사진",
        key: "There is/are와 ‘물건 + 놓인 상태’로 문장을 늘려요.",
        easy: {
          lead: "사람이 없으면 물건이 주인공이에요. 개수, 색, 놓인 모양을 말해요.",
          text: ["물건에는 동작이 없으니 parked(세워진), displayed(진열된), stacked(쌓인), lined up(줄지어 선) 같은 말이 도움이 돼요. be동사와 함께 쓰면 문장이 돼요."],
        },
        table: {
          head: ["상태", "예문"],
          rows: [
            ["==are parked==, 세워져 있다", "Many cars are parked along the street."],
            ["==are displayed==, 진열되어 있다", "Fresh vegetables are displayed in boxes."],
            ["==are stacked==, 쌓여 있다", "Some chairs are stacked in the corner."],
            ["==is filled with==, 가득 차 있다", "The shelf is filled with books."],
            ["==is covered with==, 덮여 있다", "The ground is covered with leaves."],
          ],
        },
        drills: [
          { q: "선반은 책으로 가득 차 있어요", en: "The shelf is filled with books." },
          { q: "길을 따라 차가 많이 세워져 있어요", en: "Many cars are parked along the street." },
          { q: "탁자 위에 컵이 몇 개 있어요", en: "There are some cups on the table." },
          { q: "구석에 상자가 쌓여 있어요", en: "Some boxes are stacked in the corner." },
        ],
      },
      {
        id: "p2-rescue",
        title: "단어가 막혔을 때와 마무리",
        key: "모르는 물건은 큰 묶음말로 바꾸고, 시간이 남으면 추측 한 문장으로 끝내요.",
        easy: {
          lead: "정확한 이름을 몰라도 설명은 할 수 있어요. 멈추는 것보다 돌아가는 게 나아요.",
          text: ["‘지게차’를 모르면 a machine, ‘뒤집개’를 모르면 a cooking tool이라고 하면 돼요. 색이나 크기를 붙이면 설명이 더 살아나요."],
        },
        table: {
          head: ["모르는 것", "대신 쓰는 말"],
          rows: [
            ["기계, 장비", "a ==machine==, some ==equipment=="],
            ["도구", "a ==tool==, something ==for cooking=="],
            ["물건 여러 개", "some ==items==, various ==products=="],
            ["종이, 문서", "some ==documents==, a ==piece of paper=="],
            ["탈것", "a ==vehicle=="],
          ],
        },
        ex: [
          { en: "He is using ==some kind of machine==.", ko: "그는 어떤 기계를 쓰고 있어요." },
          { en: "==I think== they are coworkers ==because== they are wearing the same uniform.", ko: "같은 유니폼을 입고 있어서 동료인 것 같아요." },
          { en: "==Overall==, it seems like a busy day at work.", ko: "전체적으로 직장에서 바쁜 하루인 것 같아요." },
        ],
        drills: [
          { q: "그녀는 요리할 때 쓰는 무언가를 들고 있어요", en: "She is holding something for cooking." },
          { q: "같은 유니폼을 입고 있어서 동료인 것 같아요", en: "I think they are coworkers because they are wearing the same uniform." },
          { q: "전체적으로 바쁜 아침인 것 같아요", en: "Overall, it seems like a busy morning." },
          { q: "공사 장비의 이름을 몰라요. 뭐라고 하나요?", ans: "a machine이나 some equipment라고 하고 색이나 크기를 붙이세요." },
        ],
      },
    ],
    sources: [IIBC_FORMAT],
  },
];
