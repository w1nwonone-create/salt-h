export const email = "ceo@ai-agentics.kr";

export const services = [
  {
    id: "brand",
    en: { name: "Brand language",
      detail: "We pin down what makes your voice recognisable. You get a brand story, a writing guide and copy for the places your customers meet you.",
      context: "A watchmaker’s repair policy", before: "We offer long-term support for all our products.", after: "Still wearing the watch your grandfather bought from us? We still repair it." },
    ko: { name: "브랜드 언어",
      detail: "고객이 읽자마자 어느 브랜드인지 알아차리는 말투를 찾습니다. 브랜드 스토리와 문체 가이드, 채널별 문안을 함께 드립니다.",
      context: "시계 공방의 수리 안내", before: "전 제품에 대해 장기 사후 관리를 제공합니다.", after: "할아버지가 저희 가게에서 사신 시계, 지금도 고쳐 드립니다." },
  },
  {
    id: "team",
    en: { name: "Organisational research",
      detail: "We interview the people doing the work and compare their accounts with survey responses. We use their stories to write hiring and onboarding materials.",
      context: "A studio’s hiring page", before: "We value collaboration and open communication.", after: "On Fridays, everyone brings an unfinished piece of work to the same table." },
    ko: { name: "조직 리서치",
      detail: "구성원 인터뷰와 설문을 통해 팀의 일하는 방식을 기록합니다. 그 안에서 채용 공고와 입사 안내에 쓸 만한 구체적인 장면을 찾아 씁니다.",
      context: "스튜디오 채용 페이지", before: "우리는 협업과 열린 소통을 중시합니다.", after: "금요일엔 모두가 미완성 작업을 하나씩 들고 같은 테이블에 모입니다." },
  },
  {
    id: "product",
    en: { name: "Product writing",
      detail: "We look at where customers pause or leave. Then we write the prompts, chatbot replies and emails that help them finish what they started.",
      context: "An interrupted checkout", before: "An error occurred. Please try again.", after: "Your card wasn’t charged. Your basket is saved. Try a different card." },
    ko: { name: "제품 문구 설계",
      detail: "고객이 멈추거나 떠나는 지점을 살핍니다. 하던 일을 마칠 수 있도록 화면 문구와 챗봇 답변, 후속 메일을 설계합니다.",
      context: "결제 중단 안내", before: "오류가 발생했습니다. 다시 시도해 주세요.", after: "결제된 금액은 없어요. 장바구니는 그대로니 다른 카드로 시도해 보세요." },
  },
];
export const work = [
  {
    id: "chatbot",
    en: { name: "Chatbot scenarios", metric: "₩4.5B+", caption: "Revenue contribution in one year",
      detail: "We planned and wrote branching chatbot conversations. The scenarios contributed to more than ₩4.5 billion in sales over one year." },
    ko: { name: "챗봇 시나리오", metric: "45억 원+", caption: "1년 누적 기여 매출",
      detail: "고객의 선택에 따라 달라지는 챗봇 대화 흐름을 기획하고 시나리오를 썼습니다. 1년간 시나리오가 기여한 매출은 45억 원을 넘었습니다." },
  },
  {
    id: "crm",
    en: { name: "CRM copywriting", metric: "+30%", caption: "Increase in click-through rate",
      detail: "We rewrote customer messages around the reason to click. Click-through rates rose 30% after the rewrite." },
    ko: { name: "CRM 카피라이팅", metric: "+30%", caption: "클릭률 증가",
      detail: "고객이 링크를 눌러야 할 이유가 드러나도록 CRM 메시지를 다시 썼습니다. 문구 개편 후 클릭률이 30% 높아졌습니다." },
  },
  {
    id: "social",
    en: { name: "Social content", metric: "100K", caption: "Peak followers on a managed account",
      detail: "We produced brand content and managed social channels. The largest account we managed reached 100,000 followers." },
    ko: { name: "소셜 콘텐츠 운영", metric: "10만 명", caption: "운영 계정 최대 팔로워",
      detail: "브랜드 소셜 콘텐츠를 제작하고 채널을 운영했습니다. 운영한 계정 중 가장 큰 계정의 팔로워는 10만 명에 이르렀습니다." },
  },
  {
    id: "assets",
    en: { name: "Image production", metric: "90%", caption: "Shorter production time",
      detail: "A shared image archive and a reusable set of prompts cut the content team’s production time from 30 days to three." },
    ko: { name: "이미지 제작 시스템", metric: "90%", caption: "이미지 제작 기간 단축",
      detail: "콘텐츠 팀이 함께 쓰는 이미지 자료실과 반복해서 활용할 수 있는 프롬프트를 만들었습니다. 제작 기간은 30일에서 3일로 줄었습니다." },
  },
  {
    id: "founder",
    en: { name: "Founder branding", metric: "Brand voice", caption: "For independent founders",
      detail: "We built a narrative around each founder’s point of view, giving them a consistent voice for their personal brand." },
    ko: { name: "퍼스널 브랜딩", metric: "브랜드 보이스", caption: "1인 브랜드 세계관 설계",
      detail: "창업자 고유의 관점에서 출발해 브랜드 세계관을 설계했습니다. 창업자가 자신의 브랜드를 일관된 목소리로 소개할 수 있도록 도왔습니다." },
  },
];

export const steps = [
  { en: ["Brief", "We agree on the audience, the goal and the limits of the project."], ko: ["프로젝트 정의", "누구에게 무엇을 전달할지, 목표와 제약은 무엇인지 함께 정합니다."] },
  { en: ["Research", "We compare interviews with customer data and market research."], ko: ["리서치", "인터뷰와 고객 데이터, 시장 조사 결과를 교차 검토합니다."] },
  { en: ["Story", "We write the central story and the rules that keep it consistent."], ko: ["스토리 바이블", "브랜드 세계관의 중심 이야기와 이를 지탱하는 원칙을 씁니다."] },
  { en: ["Character", "We define who’s speaking, who’s listening and how the brand should sound."], ko: ["캐릭터", "브랜드와 고객의 캐릭터를 구체화하고 대화의 말투를 정합니다."] },
  { en: ["Visual direction", "If needed, we show how the story can carry over into imagery."], ko: ["비주얼 방향", "필요한 경우 이야기를 이미지로 옮길 수 있도록 시각적 방향을 제안합니다."] },
  { en: ["Handover", "Your team gets the finished work, a usage guide and ideas for what comes next."], ko: ["전달", "최종 결과물과 사용 가이드, 이후 확장 방향을 전달합니다."] },
];
