import { services, work } from "./content";
import type { Language } from "./App";

export const cases = {
  chatbot: {
    service: "product",
    en: {
      question: "What happens after the first reply?",
      method: "A customer asking about an order might need its delivery date, a different address or a person who can help. Each choice changes the next line of the script. It also changes what the customer should have to repeat.",
      exercise: "A delivery conversation",
      options: [
        ["Where’s my order?", "Your parcel left the warehouse this morning. It’s due on Thursday. Would you like the tracking link?", "Start with the expected date. Leave the tracking number one tap away."],
        ["I’ve moved", "The parcel is already on its way. I can connect you with the carrier to check whether a change is possible.", "The order has shipped. A promise to edit the address would send the customer down a dead end."],
        ["Talk to someone", "I’ll pass your order number and this conversation to the team. Is there anything you’d like to add?", "Tell people what goes with them when the conversation changes hands."],
      ],
    },
    ko: {
      question: "첫 답변 뒤에 어떤 대화가 이어질까?",
      method: "똑같이 주문 내역을 열어 본 고객도 도착일을 알고 싶을 때, 주소를 바꿔야 할 때, 상담원과 이야기하고 싶을 때가 있습니다. 고객이 고른 답에 따라 다음 문장과 다시 물어야 할 정보가 달라집니다.",
      exercise: "배송 관련 질문 세 가지",
      options: [
        ["언제 오나요?", "오늘 아침에 출고됐어요. 목요일 도착 예정입니다. 배송 조회 링크를 보내 드릴까요?", "고객이 궁금한 도착일을 먼저 답하고, 조회 링크는 필요할 때 열 수 있게 둡니다."],
        ["주소를 바꿀래요", "이미 출고된 상품이에요. 주소를 바꿀 수 있는지 확인하도록 택배사에 연결해 드릴까요?", "출고가 끝난 상태에서 주소 변경을 약속하면 고객이 잘못된 경로로 들어갑니다."],
        ["상담원 연결", "주문 번호와 지금까지의 대화를 상담원에게 전달할게요. 더 남기실 말씀이 있나요?", "고객이 처음부터 설명할 필요가 없도록 어떤 정보가 전달되는지 알려줍니다."],
      ],
    },
  },
  crm: {
    service: "product",
    en: {
      question: "What earns a second visit?",
      method: "The subject line has a small job. It should give a reader enough information to decide whether to open the message. The next line has a different job. It should make clear what will happen after the click.",
      exercise: "A restock message in three places",
      options: [
        ["Subject line", "The ink-blue jacket is back in your size.", "The product and the reason to reopen the shop both fit in the inbox."],
        ["Preview text", "We saved your selection. Check the fit before you order.", "Use the second line to add information the first one couldn’t hold."],
        ["Button", "View the jacket in M", "A specific destination makes it clear that clicking won’t place an order."],
      ],
    },
    ko: {
      question: "어떤 문장이 고객을 다시 불러올까?",
      method: "제목을 읽은 고객은 메일을 열지 결정합니다. 본문을 읽고 나면 버튼을 눌렀을 때 무슨 일이 일어날지 궁금해집니다. 두 순간에 필요한 정보를 나누면 같은 말을 반복하지 않아도 됩니다.",
      exercise: "재입고 소식을 전하는 세 자리",
      options: [
        ["제목", "기다리신 잉크 블루 재킷, M 사이즈가 들어왔어요.", "상품과 매장을 다시 찾을 이유를 받은편지함에서 바로 볼 수 있습니다."],
        ["미리보기", "골라 두신 옵션을 저장했어요. 주문 전에 핏을 확인해 보세요.", "제목에서 다루지 못한 정보를 두 번째 줄에 담습니다."],
        ["버튼", "M 사이즈 재킷 보기", "버튼을 눌러도 곧바로 주문되지 않는다는 사실을 동사로 알려줍니다."],
      ],
    },
  },
  social: {
    service: "brand",
    en: {
      question: "How many stories can one object tell?",
      method: "A social channel needs a reason to return to the same subject. Follow a single object from the maker’s bench to someone’s kitchen and the angle changes naturally. The voice can stay familiar even as the format changes.",
      exercise: "One cup across three posts",
      options: [
        ["Film", "Listen for the little ring when the potter taps the rim. That’s the sound of a cup leaving the workshop.", "An action that makes a sound gives a short film a natural opening."],
        ["Photo essay", "One glaze, three shelves in the kiln. Look at the blue on each handle.", "The caption directs the reader to a difference they can discover by swiping."],
        ["Conversation", "Which cup do you reach for before you’re fully awake?", "A question about a morning habit gives the reader a story of their own to tell."],
      ],
    },
    ko: {
      question: "물건 하나에서 몇 편의 이야기가 나올까?",
      method: "소셜 채널에서는 같은 소재를 다시 꺼낼 이유가 필요합니다. 물건 하나를 만드는 사람의 작업대에서 쓰는 사람의 부엌까지 따라가면 시점이 자연스럽게 바뀝니다. 형식이 달라져도 익숙한 말투를 유지할 수 있습니다.",
      exercise: "컵 하나로 만든 게시물 세 편",
      options: [
        ["숏폼", "도공이 가장자리를 가볍게 두드릴 때 나는 맑은 소리. 컵이 공방을 떠나는 소리입니다.", "짧은 영상은 소리가 나는 동작으로 시작하면 장면을 열기 좋습니다."],
        ["사진 연재", "같은 유약을 바르고 가마의 서로 다른 층에 뒀습니다. 손잡이의 푸른빛을 비교해 보세요.", "다음 사진을 넘기면서 직접 발견할 수 있는 차이를 짚어 줍니다."],
        ["댓글 대화", "아직 잠이 덜 깬 아침, 손이 먼저 가는 컵은 어떤 건가요?", "아침 습관을 묻는 질문에 독자가 자기 이야기를 꺼낼 수 있습니다."],
      ],
    },
  },
  assets: {
    service: "brand",
    en: {
      question: "What should the next maker inherit?",
      method: "An approved image captures one decision. A usable archive also records the brief, the visual choices that must survive a revision and the details that can change. The next person has a starting point for a new format.",
      exercise: "Inside a reusable image brief",
      options: [
        ["Keep", "Off-white stone, late afternoon light from the left, one amber bottle with a paper label.", "Describe the features another maker should be able to recognise."],
        ["Change", "For the newsletter, move the bottle to the right and leave a headline’s width of clear space on the left.", "Make layout instructions specific to the channel."],
        ["File", "Amber / Autumn / Newsletter / Wide / Approved 03", "A useful filename answers the question someone will ask when searching next season."],
      ],
    },
    ko: {
      question: "다음 제작자에게 무엇을 남길까?",
      method: "완성 이미지에는 최종 선택만 보입니다. 다시 쓸 수 있는 자료실에는 최초 요청과 수정해도 남겨야 할 특징, 바꿀 수 있는 요소가 함께 있습니다. 다음 작업자는 이 기록을 새 규격의 출발점으로 삼습니다.",
      exercise: "반복해서 쓰는 이미지 제작 지시서",
      options: [
        ["고정 요소", "미색 돌 바닥, 왼쪽에서 들어오는 늦은 오후의 빛, 종이 라벨을 붙인 갈색 병 하나.", "다른 사람이 작업해도 알아볼 수 있어야 하는 특징을 적습니다."],
        ["변경 요소", "뉴스레터에서는 병을 오른쪽으로 옮기고 왼쪽에 제목 한 줄이 들어갈 여백을 둡니다.", "게재 위치에 따라 달라지는 구도는 별도로 기록합니다."],
        ["보관 이름", "앰버 / 가을 / 뉴스레터 / 가로 / 최종 승인 03", "다음 시즌에 파일을 찾는 사람이 어떤 단어로 검색할지 떠올려 봅니다."],
      ],
    },
  },
  founder: {
    service: "brand",
    en: {
      question: "Can a founder sound like the same person everywhere?",
      method: "Start with a decision the founder makes every day. A clothes maker who leaves room for future alterations has something precise to say about longevity. That point of view can travel from a biography to a care label.",
      exercise: "A tailor’s voice across three formats",
      options: [
        ["Profile", "I cut clothes with a little room for the person you’ll be in ten years.", "Introduce the maker through a choice they make at work."],
        ["Product page", "We left four centimetres inside the hem. There’s room to let it down.", "Translate the principle into a detail someone can inspect."],
        ["Care label", "Before you give these trousers away, bring them back for a fitting.", "Keep the same idea alive after the sale."],
      ],
    },
    ko: {
      question: "어디서 읽어도 한 사람이 쓴 것처럼 느껴질까?",
      method: "창업자가 매일 내리는 결정에서 출발합니다. 훗날 수선할 자리를 남겨 두는 재단사에게는 옷을 오래 입는 일에 대해 할 말이 있습니다. 그 관점은 자기소개에서 관리 라벨까지 이어집니다.",
      exercise: "세 가지 매체에서 만나는 재단사의 말투",
      options: [
        ["프로필", "저는 십 년 뒤의 당신이 입을 자리까지 조금 남겨 두고 옷을 자릅니다.", "일할 때 내리는 선택으로 제작자를 소개합니다."],
        ["상품 설명", "밑단 안쪽에 4cm를 남겼습니다. 기장을 조금 더 늘릴 수 있어요.", "손님이 직접 확인할 수 있는 디테일로 원칙을 보여줍니다."],
        ["관리 라벨", "바지를 다른 분에게 건네기 전에, 한 번 더 치수를 재러 오세요.", "구매 후에도 같은 생각을 떠올릴 수 있게 합니다."],
      ],
    },
  },
} satisfies Record<string, {service: string} & Record<Language, {question:string; method:string; exercise:string; options:string[][]}>>;

export const guides = {
  brand: {
    en: { fit: "Your homepage, sales deck and welcome emails could belong to three different companies.",
      materials: "Bring one page you love, one you keep rewriting and a phrase a customer used to describe you.",
      scope: [["Voice audit", "A side-by-side reading of what your team says and what customers repeat."],["Brand story", "A short introduction and a longer founding story for a website or pitch deck."],["Writing guide", "A vocabulary list, tone choices and annotated edits for the people writing next."]],
      why: "The grandfather’s watch gives “long-term” a timescale the reader can picture. The repair offer gives them a reason to get in touch." },
    ko: { fit: "홈페이지와 영업 자료, 환영 메일이 서로 다른 회사에서 나온 것처럼 느껴질 때 적합합니다.",
      materials: "마음에 드는 페이지 한 장, 계속 고쳐 쓰는 문장 하나, 고객이 브랜드를 표현한 말 한마디면 시작할 수 있습니다.",
      scope: [["말투 진단","팀이 자주 쓰는 표현과 고객이 실제로 기억하는 말을 나란히 놓고 읽습니다."],["브랜드 스토리","홈페이지나 제안서에 쓸 짧은 소개와 긴 창업 이야기를 씁니다."],["문체 가이드","다음 작성자가 참고할 어휘 목록, 상황별 말투, 수정 이유를 붙인 예문을 정리합니다."]],
      why: "할아버지의 시계가 ‘장기’라는 표현을 눈에 그려지는 시간으로 바꿉니다. 지금도 고쳐 준다는 약속은 연락할 이유가 됩니다." },
  },
  team: {
    en: { fit: "Candidates ask what a normal day looks like and the careers page has little to tell them.",
      materials: "Start with your current hiring page, a description of the roles involved and a list of questions new hires ask.",
      scope: [["Interview outline","Questions about recent decisions, disagreements and the routines that shape the week."],["Research summary","Recurring themes, points of disagreement and examples cleared for use."],["Culture copy","Hiring copy or an onboarding introduction grounded in the practices people described."]],
      why: "The weekly meeting makes collaboration visible. A candidate can imagine bringing a rough draft to the table and decide how that feels." },
    ko: { fit: "지원자가 평소 어떻게 일하는지 물을 때 채용 페이지에 보여줄 이야기가 부족하다면 적합합니다.",
      materials: "현재 채용 페이지와 담당 직무 설명, 신입 구성원이 자주 묻는 질문을 준비해 주세요.",
      scope: [["인터뷰 설계","최근의 의사결정과 의견 충돌, 한 주를 만드는 일상에 관한 질문을 준비합니다."],["리서치 요약","반복되는 주제와 의견이 엇갈리는 지점, 사용에 동의한 사례를 정리합니다."],["조직 소개 문안","구성원이 들려준 일하는 방식을 채용 공고나 입사 안내문에 담습니다."]],
      why: "매주 열리는 회의에서 협업의 모습이 보입니다. 지원자는 덜 끝낸 작업을 동료 앞에 내놓는 장면을 상상하고 자신과 맞는지 판단할 수 있습니다." },
  },
  product: {
    en: { fit: "People pause at checkout, repeat a support question or abandon a task after an unclear message.",
      materials: "A screen recording or a few screenshots work well. Include the action users were trying to complete and remove personal details.",
      scope: [["Journey review","An annotated path through the screens where people stop or ask for help."],["Message map","Copy for the expected route, exceptions and a handover to support."],["Implementation sheet","Each line paired with the screen state, trigger and next action for design and engineering."]],
      why: "The customer wants to know whether money left their account and whether their basket survived. Verify both facts with the product team before publishing this version." },
    ko: { fit: "결제 직전 고객이 멈추거나 같은 문의가 반복되고, 모호한 안내를 읽은 사용자가 작업을 포기할 때 적합합니다.",
      materials: "화면 녹화나 캡처 몇 장에 사용자가 하려던 일을 덧붙여 주세요. 개인정보는 가리고 보내주세요.",
      scope: [["사용 흐름 검토","사용자가 멈추거나 도움을 요청하는 화면에 메모를 답니다."],["메시지 설계","정상 진행과 예외 상황, 상담원 연결까지 필요한 문장을 씁니다."],["구현용 문안표","디자이너와 개발자가 쓸 수 있도록 화면 상태, 노출 조건, 다음 행동에 문구를 연결합니다."]],
      why: "고객은 돈이 빠져나갔는지, 장바구니가 남아 있는지부터 궁금해합니다. 실제 적용 전에 두 상태를 제품 팀과 확인해야 합니다." },
  },
};

export function caseCopy(id: string) { return cases[id as keyof typeof cases]; }
export function serviceCopy(id: string) { return guides[id as keyof typeof guides]; }

export const sections = {
  work: { en: ["Work", "Five projects in conversation design, CRM, social publishing, production and founder branding. Client names are withheld by request."], ko: ["작업 사례","챗봇부터 창업자 브랜딩까지 다섯 가지 프로젝트를 소개합니다. 고객 요청에 따라 브랜드명은 공개하지 않습니다."] },
  services: { en: ["Services","Choose the question closest to yours. Each service includes a sample edit and a guide to what to bring to the first conversation."], ko: ["서비스","지금 고민에 가까운 주제를 골라 보세요. 서비스마다 실제로 다루는 일과 예시 문안, 첫 상담 준비물을 정리했습니다."] },
  journal: { en: ["Journal","Notes from the writing desk on the decisions behind a button, a job post and a brand story."], ko: ["저널","버튼 한 줄, 채용 공고, 브랜드 이야기 뒤에 놓인 선택을 기록합니다."] },
  studio: { en: ["Studio","SALT-H is a brand language studio based in Seoul. We work remotely with founders, product teams and the people who write for them."], ko: ["스튜디오","SALT-H는 서울을 기반으로 활동하는 브랜드 언어 스튜디오입니다. 창업자, 제품 팀, 브랜드의 글을 쓰는 사람들과 원격으로도 협업합니다."] },
};

export const projectPaths = work.map(item => "/work/" + item.id);
export const servicePaths = services.map(item => "/services/" + item.id);
