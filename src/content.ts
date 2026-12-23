export const email = "ceo@ai-agentics.kr";

export const services = [
  {
    id: "brand",
    en: { name: "Brand language",
      detail: "We interview the people who make and sell the product, then write the company introduction, product pages and a house style guide.",
      context: "A watch repair counter", before: "We offer continued support for discontinued models.", after: "We stopped making the No. 6 in 1984. Most mornings there’s one on our repair bench." },
    ko: { name: "브랜드 언어",
      detail: "제품을 만드는 사람과 파는 사람을 만나 회사 소개와 상품 설명을 씁니다. 직원들이 직접 글을 쓸 때 참고할 수 있도록 용어와 예문도 정리합니다.",
      context: "시계 수리점 창문에 붙일 글", before: "단종 모델도 지속적으로 사후 관리를 지원합니다.", after: "6호 시계는 1984년에 단종됐습니다. 지금도 아침이면 수리대에 올라온 6호의 태엽을 감습니다." },
  },
  {
    id: "team",
    en: { name: "Organisational research",
      detail: "We ask colleagues about the same day at work. Where their accounts differ, we usually have a good second question. The interviews inform careers pages and guides for new starters.",
      context: "A design studio’s job listing", before: "We welcome feedback at every stage.", after: "On Fridays, bring a piece you’re stuck on. A pencil sketch is fine." },
    ko: { name: "조직 리서치",
      detail: "같은 날 있었던 일을 여러 동료에게 따로 묻습니다. 기억이 엇갈리는 대목은 한 번 더 묻고, 그 답을 바탕으로 채용 공고와 신입 사원 안내서를 씁니다.",
      context: "디자인 스튜디오의 채용 공고", before: "작업 단계마다 자유롭게 피드백을 주고받습니다.", after: "금요일엔 작업하다 막힌 걸 하나씩 가져옵니다. 연필로 그린 밑그림도 좋습니다." },
  },
  {
    id: "product",
    en: { name: "Product writing",
      detail: "We write the copy people read while using a product. That includes what a button says, what appears if it fails and what the support team needs to know next.",
      context: "Checking a payment", before: "Something went wrong. Please try again.", after: "We’re still checking your payment. Please don’t pay again. You can follow the status in Orders." },
    ko: { name: "제품 문구 설계",
      detail: "버튼을 누르기 전의 안내부터 오류가 났을 때의 답변까지 씁니다. 상담원에게 넘어갈 때 고객이 어떤 설명을 또 해야 하는지도 살핍니다.",
      context: "결제 결과가 늦게 도착할 때", before: "오류가 발생했습니다. 다시 시도해 주세요.", after: "결제 결과를 확인하고 있어요. 다시 결제하지 마세요. 진행 상황은 주문 내역에서 볼 수 있어요." },
  },
];

export const work = [
  {
    id: "chatbot",
    en: { name: "Chatbot scenarios", metric: "₩4.5B+", caption: "Sales the scenarios contributed to in one year",
      detail: "We mapped the routes through a rules-based chatbot and wrote the prompts, reply options and responses along each one." },
    ko: { name: "챗봇 시나리오", metric: "45억 원+", caption: "1년간 챗봇 시나리오가 기여한 매출",
      detail: "고객이 고른 답에 따라 다음 대화가 달라지는 챗봇을 기획했습니다. 질문과 선택지, 각 선택 뒤에 이어질 대사를 썼습니다." },
  },
  {
    id: "crm",
    en: { name: "CRM copywriting", metric: "+30%", caption: "Increase in click-through rate",
      detail: "We rewrote the messages customers received, making the reason to return clear before they followed the link." },
    ko: { name: "CRM 카피라이팅", metric: "+30%", caption: "문구 개편 후 클릭률 증가",
      detail: "기존 고객에게 보내는 메시지를 고쳤습니다. 링크를 열기 전에도 지난 방문 이후 무엇이 달라졌는지 알 수 있도록 첫 문장을 다시 썼습니다." },
  },
  {
    id: "social",
    en: { name: "Social content", metric: "100K", caption: "Peak following on the largest account we managed",
      detail: "We produced posts and ran brand accounts. Part of the editorial job was deciding which detail was worth returning to in the next post." },
    ko: { name: "소셜 콘텐츠 운영", metric: "10만 명", caption: "운영 계정 중 최대 팔로워 수",
      detail: "브랜드 계정에 올릴 게시물을 기획하고 제작했습니다. 연재물은 회차별로 소재를 나누고 게시 순서를 정했습니다." },
  },
  {
    id: "assets",
    en: { name: "Image production", metric: "90%", caption: "Reduction in production time",
      detail: "A set of reusable prompts and a shared image archive brought the production cycle down from 30 days to three." },
    ko: { name: "이미지 제작 시스템", metric: "90%", caption: "이미지 제작 기간 단축",
      detail: "팀이 함께 쓰는 프롬프트와 이미지 자료실을 만들었습니다. 한 번에 30일 걸리던 제작 기간이 3일로 줄었습니다." },
  },
  {
    id: "founder",
    en: { name: "Founder branding", metric: "Voice", caption: "Personal brands for independent founders",
      detail: "We worked with founders on how to introduce themselves and describe their work in their own words." },
    ko: { name: "퍼스널 브랜딩", metric: "1인 브랜드", caption: "창업자 소개와 브랜드 스토리",
      detail: "창업자가 일하면서 고집하는 게 무엇인지 듣고, 본인의 말투를 살려 브랜드 소개 글을 썼습니다." },
  },
];

export const steps = [
  { en: ["First conversation", "Show us where the words will go and what people keep asking you."], ko: ["첫 미팅", "글이 실릴 곳과 고객이 자주 묻는 질문을 함께 봅니다."] },
  { en: ["Interviews", "We ask the people closest to the work for an example they can remember in detail."], ko: ["인터뷰", "최근에 처리한 주문이나 고객 문의를 예로 들어 담당자에게 당시 상황을 묻습니다."] },
  { en: ["First draft", "We write one representative piece so you can judge the voice in context."], ko: ["첫 원고", "먼저 한 편을 써서 보내드립니다. 평소 고객에게 쓰시는 말투와 잘 맞는지 봐 주세요."] },
  { en: ["Read-through", "You check the facts and flag anything you’d never say to a customer."], ko: ["원고 검토", "사실과 다른 내용이나 어색한 표현을 짚어 주시면 고쳐서 다시 보내드립니다."] },
  { en: ["In place", "We check how the words sit on the page, from a cropped subject line to a button on a phone."], ko: ["화면 검토", "메일 제목이 잘리는 위치와 휴대폰 화면의 버튼 너비까지 확인합니다."] },
  { en: ["Final copy", "We hand over the agreed files and mark the details that need updating later."], ko: ["최종 전달", "약속한 형식으로 원고를 정리하고 나중에 바꿀 부분을 표시해 드립니다."] },
];
