export const notes = [
  {
    id: "after-the-click", service: "product", glyph: "↗",
    en: {
      title: "Read the screen after the button",
      lead: "A two-word label can make a promise that the next screen immediately breaks.",
      text: [
        ["Start one screen later", "Picture a booking page. You pick a Thursday, choose a seat and press “Book now”. The next screen asks for payment details. Is the seat yours? For how long? The copy has let you reach a point where two reasonable readings disagree."],
        ["Walk the route backwards", "Open the payment screen first. If it says “Your seat is held for ten minutes”, the previous button might say “Hold my seat”. If nothing is reserved yet, “Continue to payment” describes the trip more faithfully. The right label depends on what the system actually did."],
        ["Give the last click its own verb", "Now look at the button that charges the card. “Continue” was useful a moment ago. Here, “Pay £38” gives a reader both the action and the amount before they commit. Small words earn their place by answering the question at that particular step."],
      ],
      test: "Cover the rest of the page. Say the button label out loud, open the next screen and finish the sentence “I thought I had just…”",
    },
    ko: {
      title: "버튼 다음 화면부터 읽기",
      lead: "버튼에 적힌 두 단어가 다음 화면에서 곧바로 깨지는 약속을 만들기도 합니다.",
      text: [
        ["한 화면 뒤에서 시작하기", "목요일 공연을 고르고 좌석까지 정한 뒤 ‘지금 예매하기’를 눌렀습니다. 다음 화면에서 결제 정보를 묻습니다. 이 좌석은 내 것일까요? 언제까지일까요? 누군가는 좌석이 확보됐다고, 누군가는 아직 선택만 했다고 읽을 수 있습니다."],
        ["거꾸로 걸어 보기", "결제 화면을 먼저 엽니다. ‘선택하신 좌석을 10분간 확보했습니다’라고 뜬다면 앞의 버튼은 ‘좌석 확보하기’가 어울립니다. 아직 자리를 잡아 두지 않는다면 ‘결제 화면으로’가 정확합니다. 어떤 동사를 쓸지는 시스템이 실제로 한 일에 달려 있습니다."],
        ["마지막 클릭에만 쓸 동사 남기기", "이제 카드에서 돈이 빠져나가는 버튼을 봅니다. 조금 전까지 유용했던 ‘계속하기’가 여기서는 모호합니다. ‘38,000원 결제하기’라면 누르기 전에 행동과 금액을 모두 확인할 수 있습니다. 짧은 문구일수록 그 순간의 질문에 답해야 합니다."],
      ],
      test: "버튼 외의 부분을 가리고 문구를 소리 내 읽어 보세요. 다음 화면을 연 뒤 ‘나는 방금 무엇을 했다고 생각했지?’에 답해 보세요.",
    },
  },
  {
    id: "last-friday", service: "team", glyph: "“",
    en: {
      title: "Ask about last Friday",
      lead: "A useful interview question gives the other person a place and a time to return to.",
      text: [
        ["The trouble with values", "Ask a manager how their team makes decisions and you may hear “We trust each other”. The sentiment can be entirely sincere. A designer considering a job still needs to know who decides when a deadline is close and the work feels unfinished."],
        ["Find a recent choice", "Try a smaller question. “What was the last thing you chose to leave out of a release?” Ask who spotted the problem, where the conversation happened and what went out the door. Keep the order of events in your notes. The moment someone changed their mind is often where the story starts."],
        ["Read it back", "A vivid anecdote can be an exception. Ask another person who was there to describe the same afternoon. Then ask both people what would normally happen. A hiring page needs to distinguish an everyday habit from a particularly good Friday."],
      ],
      test: "Pick one value from a careers page. Write a question that someone could answer by opening last week’s calendar.",
    },
    ko: {
      title: "지난 금요일에 대해 물어보자",
      lead: "좋은 인터뷰 질문에는 상대가 돌아갈 수 있는 시간과 장소가 있습니다.",
      text: [
        ["가치라는 말의 빈자리", "팀장에게 의사결정 방식을 물으면 ‘우리는 서로를 믿어요’라는 답이 돌아올 수 있습니다. 진심이 담긴 말입니다. 다만 입사를 고민하는 디자이너는 마감이 코앞인데 작업이 덜 끝났을 때 누가 결정을 내리는지도 알고 싶습니다."],
        ["최근의 선택 찾기", "질문을 작게 줄여 봅니다. ‘가장 최근 출시에서 빼기로 한 기능이 뭐였나요?’ 누가 처음 문제를 발견했는지, 어디에서 대화했는지, 결국 무엇을 내보냈는지 묻습니다. 시간순으로 기록해 두세요. 누군가 마음을 바꾼 순간에 이야기가 시작되곤 합니다."],
        ["다시 들려주기", "생생한 일화일수록 예외적인 사건일 수 있습니다. 그 자리에 있던 다른 사람에게 같은 오후를 설명해 달라고 합니다. 그 뒤 두 사람에게 평소에는 어떻게 하는지 따로 물어보세요. 채용 페이지를 쓸 때는 매주 반복되는 습관과 유난히 일이 잘 풀린 금요일을 구별해야 합니다."],
      ],
      test: "채용 페이지에서 핵심 가치 하나를 고르세요. 지난주 달력을 펴면 답할 수 있는 질문으로 바꿔 보세요.",
    },
  },
  {
    id: "four-centimetres", service: "brand", glyph: "4",
    en: {
      title: "Four centimetres of brand voice",
      lead: "A tailor leaves extra fabric inside a hem. A writer has to decide where that detail belongs.",
      text: [
        ["Start at the workbench", "Imagine a tailor who keeps four centimetres of cloth inside every trouser hem. It costs a little more fabric today and makes a later alteration possible. You can see the decision, measure it and ask the tailor why it matters."],
        ["Change the distance", "In a founder interview the tailor might say, “I like to leave room for the next ten years.” On a product page, someone comparing sizes needs the measurement itself. A care label can invite the owner back for a fitting. Each sentence does a different job while pointing to the same practice."],
        ["Look for the cost", "When a brand claims to care about something, ask what it gives up to keep that promise. It might be material, shelf space or an hour of someone’s time. The answer gives a writer a concrete place to begin and the reader something they can check."],
      ],
      test: "Choose one sentence about quality. Replace the adjective with a decision someone made yesterday and one consequence a customer can see.",
    },
    ko: {
      title: "밑단 4cm에 담긴 브랜드의 말투",
      lead: "재단사는 밑단 안쪽에 천을 남깁니다. 작가는 그 이야기를 어디에 쓸지 정합니다.",
      text: [
        ["작업대에서 출발하기", "바지를 지을 때마다 밑단 안쪽에 천 4cm를 남기는 재단사를 떠올려 봅니다. 지금은 원단이 조금 더 들지만 나중에 기장을 늘릴 수 있습니다. 눈으로 보고 자로 잴 수 있는 결정입니다. 재단사에게 그 이유도 물어볼 수 있습니다."],
        ["거리를 바꿔 보기", "창업자 인터뷰에서라면 ‘앞으로 십 년을 위한 자리를 조금 남겨 둡니다’라고 말할 수 있습니다. 사이즈를 비교하는 상품 페이지에서는 정확한 길이가 필요합니다. 관리 라벨에는 다시 치수를 재러 오라는 초대를 남길 수 있습니다. 세 문장은 서로 다른 일을 하면서 같은 습관을 가리킵니다."],
        ["어떤 비용을 치르는지 묻기", "브랜드가 무언가를 중요하게 여긴다고 하면 그 약속을 지키려고 무엇을 내어 주는지 물어봅니다. 재료일 수도, 진열대 한 칸일 수도, 누군가의 한 시간일 수도 있습니다. 그 답은 작가가 글을 시작할 구체적인 장면이자 독자가 직접 확인할 수 있는 단서입니다."],
      ],
      test: "품질을 설명하는 문장 하나를 고르세요. 형용사를 지우고 어제 누군가 내린 결정과 고객이 확인할 수 있는 결과를 써 보세요.",
    },
  },
];

export const questions = [
  { en: ["What if I only have a rough idea?", "Send one example of the problem and the action you want a reader to take. A screenshot with personal information removed is often enough for the first conversation."],
    ko: ["아직 아이디어뿐이어도 문의할 수 있나요?", "문제가 보이는 예시 하나와 독자가 어떤 행동을 하면 좋을지 알려주세요. 개인정보를 가린 화면 캡처 하나로도 첫 대화를 시작할 수 있습니다."] },
  { en: ["What determines the fee and schedule?", "The number of channels, interviews, drafts and review rounds all affect scope. Mention any fixed launch date and a budget range if you have one. We can then discuss which pieces to tackle first."],
    ko: ["비용과 일정은 어떻게 정하나요?", "채널 수와 인터뷰 범위, 필요한 문안과 검토 횟수에 따라 달라집니다. 정해진 출시일이나 예상 예산이 있다면 알려주세요. 우선 작업할 항목부터 함께 정할 수 있습니다."] },
  { en: ["Can we work together remotely?", "Yes. We’re based in Seoul. Include your time zone, preferred meeting times and who will review the work."],
    ko: ["원격으로 진행할 수 있나요?", "네. 서울을 기준으로 일합니다. 계신 지역의 시간대와 편한 미팅 시간, 작업을 검토할 담당자를 알려주세요."] },
  { en: ["How do I send a brief?", "Choose a project or service, then open your draft and send it through your email app. You can also copy it into webmail. We reply within two to three business days of receiving it."],
    ko: ["문의는 어떻게 보내나요?", "작업이나 서비스를 선택한 뒤 문의 초안을 열고 메일 앱에서 전송해 주세요. 웹메일에 복사해 보내셔도 됩니다. 메일을 받은 뒤 영업일 기준 2~3일 안에 답변드립니다."] },
];
