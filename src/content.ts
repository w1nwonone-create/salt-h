export const email = "ceo@ai-agentics.kr";

export const services = [
  {
    id: "brand", image: "crystal",
    en: { name: "Brand language", title: ["Your brand,", "in words."],
      lead: "We shape the voice of your brand, from the story on your homepage to the messages your customers open.",
      detail: "We compare how you describe your brand with what your customers hear. You get a brand story, a voice guide and examples your team can use across channels." },
    ko: { name: "브랜드 언어", title: ["브랜드를", "말로 빚다."],
      lead: "홈페이지의 첫 문장부터 고객이 열어 보는 메시지까지, 브랜드만의 목소리를 만듭니다.",
      detail: "브랜드가 전하려는 이야기와 고객이 실제로 듣는 말 사이의 차이를 찾습니다. 브랜드 스토리와 말투 지침, 채널별 예시를 함께 드립니다." },
  },
  {
    id: "team", image: "ribbon",
    en: { name: "Organizational research", title: ["Many voices,", "one story."],
      lead: "We listen to the people behind a company to find the language that brings their work together.",
      detail: "Through interviews and surveys, we document the moments that shape your culture. We turn recurring themes into a shared vocabulary for hiring, onboarding and internal communications." },
    ko: { name: "조직 리서치", title: ["여러 목소리,", "하나의 이야기."],
      lead: "한 회사에서 서로 다른 일을 하는 사람들에게서 그들을 하나로 잇는 언어를 찾습니다.",
      detail: "인터뷰와 설문으로 조직 문화를 만드는 일상의 장면을 기록합니다. 반복해서 등장하는 주제를 정리해 채용, 온보딩, 사내 소통에 쓸 수 있는 언어로 풀어냅니다." },
  },
  {
    id: "product", image: "sphere",
    en: { name: "Product storytelling", title: ["The words", "users need."],
      lead: "We write the prompts, replies and reminders that help people take the next step in your product.",
      detail: "We pair usage data with accounts of everyday use to find where people hesitate. We map the conversation and write the messages that guide them through it." },
    ko: { name: "제품 스토리텔링", title: ["사용자에게", "필요한 한마디."],
      lead: "안내 문구와 챗봇의 답변, 알림 메시지로 사용자가 다음 행동을 쉽게 선택하도록 돕습니다.",
      detail: "이용 데이터와 실제 사용 경험을 함께 살펴 사용자가 망설이는 순간을 찾습니다. 대화의 흐름을 설계하고 각 단계에 필요한 메시지를 씁니다." },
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
