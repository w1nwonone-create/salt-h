import type { Language } from "./App";

type Story = { title: string; lead: string; text: [string | null, ...string[]][] };
type Note = { id: string; service: "brand" | "team" | "product" } & Record<Language, Story>;

export const notes: Note[] = [
  {
    id: "please-understand", service: "brand",
    ko: {
      title: "빵 찾으러 왔는데요",
      lead: "‘금일 재료 소진으로 일찍 문을 닫습니다. 양해 부탁드립니다.’ 이 빵집 안내문을 번역하려면 사장님께 한 가지 물어봐야겠다.",
      text: [
        [null,
          "“오늘 예약하신 분들은 빵 다 찾아가셨어요?”",
          "내가 그 집에 바게트 세 개를 예약한 손님이라면 어떨까. 여섯 시에 찾으러 가기로 했는데 다섯 시 반에 가게 인스타그램에 저 공지가 뜬다. 댓글을 쓰려는데 벌써 누가 물어봤다. ‘저 예약했는데요.’ 그 밑에 ‘저도요.’",
          "가게에선 아침부터 바게트 세 개를 따로 빼서 봉투에 내 이름까지 써 뒀을 텐데, 나는 벌써 근처에 빵집이 또 어디 있나 검색하고 있다.",
          "영어 초안에는 이렇게 썼다. “We’re closing early today. Thank you for your understanding.” 그대로 올렸으면 영어로도 같은 댓글이 달렸겠다.",
          "일곱 시까지 주방에 사람이 있고 골목 쪽 문으로 빵을 내줄 수 있다고 한다. 그럼 가게 계정에는 이렇게 올리자.",
          "오늘은 매장 판매분이 다 나가서 조금 일찍 닫았어요. 오시는 길이었다면 죄송합니다. 예약하신 분들은 저녁 7시까지 골목 쪽 문으로 와 주세요.",
          "We’ve sold out and closed early today. Sorry if you’re already on your way. If you ordered ahead, you can pick up your bread at the side door until 7 pm.",
          "유리문에 붙일 종이에는 사과 대신 방향을 표시한다. 안에서 종이를 붙이다 보면 좌우를 헷갈리기 쉬우니까 화살표는 밖에 나가서 그리기로 한다.",
          "예약하신 빵은 이쪽에서 찾아가세요. 저녁 7시까지\nPick up pre-orders this way until 7 pm →\n\n내일은 아침 8시에 엽니다.\nOpen tomorrow from 8 am."
        ],
      ],
    },
    en: {
      title: "The bakery has two doors",
      lead: "A Korean bakery needs an English version of the notice on its door. Before I translate 양해 부탁드립니다, the polite request for understanding at the end, I want to know who’s due to collect bread tonight.",
      text: [
        [null,
          "Say I’ve paid for three baguettes. I’m picking them up at six. At half past five the bakery posts a notice on Instagram. They’ve run out of ingredients and they’re closing early.",
          "Someone has beaten me to the comments. “What if I have an order?” Underneath, “Me too.”",
          "Meanwhile the baker has probably gone to some trouble to pick out three good baguettes for me. There they are in a bag with my name on it.",
          "My first draft reads “We’re closing early today. Thank you for your understanding.” I can see the same two comments coming in, this time in English.",
          "A call to the kitchen settles it. Someone will be there until seven and they can hand orders out through the side door. Here’s the post I’d put up.",
          "“We’ve sold out and closed early today. Sorry if you’re already on your way. If you ordered ahead, you can pick up your bread at the side door until 7 pm.”",
          "The sign for the window can be shorter. I’d print it with a generous strip of white space along the edge.",
          "Pick up pre-orders this way until 7 pm\nOpen tomorrow from 8 am",
          "The white space is for an arrow. I’d go outside to draw it. It’s surprisingly easy to get left and right mixed up when you’re taping a sign to the inside of a window."
        ],
      ],
    },
  },
  {
    id: "after-the-click", service: "product",
    ko: {
      title: "“잡았어?” “몰라. 카드 고르래.”",
      lead: "엄마가 좋아하는 가수의 목요일 공연 표를 구하는 중이다. 내 화면에는 B열 12번, 친구 화면에는 C열 7번이 떴다. 필요한 표는 한 장이다.",
      text: [
        ["오후 8시 정각",
          "‘예매하기’를 눌렀다. 카드사를 고르란다. 마침 친구한테 전화가 온다.",
          "“나 C열 떴어. 이거 해?”\n“잠깐만. 나 B열이긴 한데.”\n“그럼 나 이거 놓는다?”\n“아니, 잠깐만!”",
          "지금 다른 사람이 B열 12번을 누르면 그 사람한테도 카드사를 고르라고 뜰까?",
          "그 사람 화면에 ‘이미 선택한 좌석입니다’가 뜬다면 내 화면에는 몇 시까지 결제하면 되는지 써 주면 좋겠다. ‘B열 12번을 오후 8시 10분까지 잡아 두었습니다.’ 그럼 친구한테 C열은 놓아도 된다고 할 텐데.",
          "둘 다 결제창에 들어올 수 있고 먼저 결제한 쪽이 표를 가져간다면 얘기가 달라진다. ‘결제를 먼저 마친 분이 이 좌석을 예매합니다.’ 이 안내는 좌석을 고를 때부터 보여 줘야 한다. 친구야, 전화 끊지 마."
        ],
        ["오후 8시 10분",
          "결제 앱을 열었더니 업데이트를 하란다. 비밀번호까지 새로 정하고 돌아오니 그새 10분이 다 갔다.",
          "‘시간이 초과되었습니다.’\n[확인]",
          "확인을 누르기가 겁난다. 좀 전까지 대기 인원이 만 이천 명이었다.",
          "목요일 좌석표로 바로 돌아갈 수 있는 경우라면 버튼에 그렇게 써 주자.",
          "결제 시간이 지나 B열 12번 좌석이 풀렸습니다.\n[목요일 공연 좌석 다시 고르기]"
        ],
      ],
    },
    en: {
      title: "Can my friend let go of row C?",
      lead: "Two of us are trying to get one ticket for my mum. I’ve got B12 on my screen. My friend calls with an offer from row C.",
      text: [
        ["8 pm",
          "“Do you want me to take it?”\n“Hang on. I’ve got a B.”\n“Have you got it or can you see it?”\n“It’s asking me to pick a card.”",
          "If I could get the box office on the line I’d ask what happens when somebody else taps B12 right now. Do they get to pick a card too?",
          "If they see a greyed-out seat, my checkout page could say “We’re holding B12 for you until 8:10 pm.” I can tell my friend to let row C go.",
          "Some ticket desks will happily take us both to checkout. Whoever pays first gets the seat. In that case I’d put “Other people can still buy this seat until you pay” on the seating plan, while I’ve still got my friend on the phone."
        ],
        ["8:10 pm",
          "My banking app insisted on an update. Then it wanted a new password. My ten minutes are up.",
          "“Session expired.”\n[OK]",
          "I’m very reluctant to press OK. There were twelve thousand people ahead of me in the queue.",
          "If the site can take me straight back to the seats for Thursday, I’d appreciate knowing that before I click.",
          "We’ve released B12.\n[Choose another seat for Thursday]"
        ],
      ],
    },
  },
  {
    id: "last-friday", service: "team",
    ko: {
      title: "금요일에 그 버튼 누가 빼자고 했어요?",
      lead: "‘우리 팀은 누구나 자유롭게 의견을 냅니다.’ 이 대목에서 원고가 막혔다면 지난주에 배포한 화면 한 장을 인터뷰 자리에 가져가 보자. 가능하면 전날 시안도 한 장.",
      text: [
        [null,
          "채용 공고를 쓰려고 같은 팀 디자이너 둘을 따로 만났다고 하자. 목요일 시안에는 ‘나중에 할게요’가 있는데 금요일에 배포한 화면에는 그 버튼이 없다.",
          "“그거 제가 빼자고 했어요. 그때 입사한 지 한 달쯤 됐을 때예요.”",
          "먼저 만난 디자이너가 이렇게 말하면 벌써 공고 한 줄이 나온다. ‘입사 한 달 차 디자이너의 제안이 그 주에 바로 제품에 반영됐습니다.’ 일단 메모장에 옮겨 둔다.",
          "두 번째 인터뷰에서 팀장이 목요일 파일을 보더니 반가워한다.",
          "“아, 이거. 제가 전주에 빼 달라고 했는데 옛날 시안으로 개발이 들어간 거예요. 저 친구 아니었으면 그대로 나갈 뻔했죠.”",
          "아까 그 디자이너에게 다시 묻는다. 그때 팀장도 같은 얘기를 했다는 걸 알고 있었냐고.",
          "“네. 회의록은 제가 쓰거든요.”",
          "“회의록은 늘 막내가 써요? 아니면 돌아가면서 써요? 금요일 퇴근 직전에 그런 걸 발견하면 누구한테 얘기해요?”",
          "이 대화가 끝나면 아까 적어 둔 문장은 지우고 ‘입사 첫 달에 할 일’부터 다시 쓰겠다. 예를 들면 이렇다.",
          "“첫 달부터 주 1회 디자인 회의에 참석합니다. 돌아가며 회의록을 쓰는데, 기록을 맡은 주에는 금요일에 테스트 앱을 열어 회의에서 정한 대로 바뀌었는지 확인합니다. 빠진 게 있으면 배포 채널에 화면을 캡처해 올려 주세요. 당일 담당 개발자가 확인합니다.”",
          "면접에서 ‘신입도 자유롭게 의견을 낼 수 있나요?’라고 물으면 십중팔구 된다고 할 테다. 나라면 그 회의록을 한번 보여 달라고 하겠다."
        ],
      ],
    },
    en: {
      title: "Who took the button out on Friday?",
      lead: "The job ad says “Everyone has a say.” For the interviews, bring a screenshot of last Friday’s release and the design file from Thursday. Find something that changed.",
      text: [
        [null,
          "Suppose there’s a “Maybe later” button on Thursday. It’s gone on Friday. You ask the newest designer on the team what happened.",
          "“Oh, I asked them to take it out. I’d only been there a month.”",
          "You can practically hear the recruiter typing. “A month into the job, our new designer suggested a change that shipped that very week.” The dates check out. You have a first-hand account.",
          "Later that afternoon you show the same screens to the design lead.",
          "“I remember that one. I’d asked for it to come out the week before. Engineering had an old file. Good thing she caught it.”",
          "You go back to the designer. Did she know the lead had already asked for the change?",
          "“Yes, I took the minutes.”",
          "Now I want to know about the minutes. Does the newest person always get stuck with them? And where, late on a Friday, can a new designer post a correction that somebody will see in time?",
          "Say you find out the job rotates and whoever takes notes also checks the build. Here’s a paragraph for the section headed “Your first month”.",
          "“You’ll join our weekly design review from week one. We take turns keeping notes. On your week, you’ll also open the test app on Friday and check the changes against the minutes. Post screenshots of anything we missed in the release channel. The engineer on duty will pick them up that afternoon.”",
          "As a candidate, I’d be tempted to ask if I could see a set of those minutes."
        ],
      ],
    },
  },
  {
    id: "four-centimetres", service: "brand",
    ko: {
      title: "바지 길이, 4cm 다 늘릴 수 있어요?",
      lead: "상세 페이지에 ‘밑단 여유분 4cm’라고 썼더니 손님이 ‘그럼 총장 98을 102로 늘려서 보내 주세요’라고 한다. 계산은 맞다. 문제는 새로 단을 박을 천이다.",
      text: [
        [null,
          "바지 한 벌을 뒤집어 놓고 줄자를 댄다. 접힌 선에서 천 끝까지 4cm. 찍어 놓은 사진에도 눈금이 선명하다. 이쯤 되면 구매자가 4cm를 다 쓸 수 있다고 생각할 만하다. 사진을 기장 수선 옵션 바로 옆에 붙여 뒀으니 더 그렇다.",
          "재단사에게 얼마나 늘릴 수 있느냐고 물으면 ‘단은 어떻게 박아 드릴까요?’라는 말부터 들을 수 있다. 원래처럼 접어 박을 때와 안쪽에 다른 천을 덧댈 때 늘릴 수 있는 길이가 다르다.",
          "이럴 땐 ‘최대 몇 센티미터예요?’ 하고 재촉하는 대신 주문서를 한 장 써 보는 편이 빠르다.",
          "검정 26 사이즈 한 벌. 총장 98cm. 지금과 같은 마감으로 100cm까지 늘려 주세요. 추가 비용이 있으면 결제 전에 알려 주세요.",
          "가게에서 “네, 그 바지는 같은 방식으로 단을 박으면 2cm까지 늘릴 수 있어요”라고 답해 왔다고 하자. 이 경우엔 아예 주문할 때 원하는 총장을 고르게 하겠다."
        ],
        ["기장 선택",
          "기본 98cm\n2cm 늘림 100cm",
          "줄자를 댄 사진은 수선 안내 페이지로 옮긴다. 100cm로 늘린 바지도 뒤집어서 똑같이 한 장 찍는다. 두 사진을 나란히 놓으면 손님이 물었던 4cm 중 나머지 2cm가 어디로 갔는지 보인다."
        ],
      ],
    },
    en: {
      title: "Can you let them down the full four centimetres?",
      lead: "The listing says “4 cm hem allowance.” A customer orders a pair of trousers 98 cm long and asks to have them let down to 102. The arithmetic is fine. What do we turn up to finish the new hem?",
      text: [
        [null,
          "There’s a very convincing photograph on this product page. A tape measure runs from the fold to the cut edge. You can read every millimetre. We’ve put it right beside the alterations menu, practically inviting people to add four to their size.",
          "Ask the tailor how far the trousers will go and you may get a question back. “How do you want me to finish them?” Keeping a deep turn-up and sewing in a separate facing are two different jobs.",
          "I’d try placing an order.",
          "“One pair in black, size 26. The length is 98 cm. Could you make it 100 and keep the same finish? Please let me know about any extra charge before I pay.”",
          "Suppose the shop confirms it can do that and two centimetres is as far as this particular finish will stretch. Now we can write the two options."
        ],
        ["Choose a finished length",
          "Standard · 98 cm\nLet down 2 cm · 100 cm",
          "I’d put the tape-measure photograph on the alterations page alongside a matching shot of the 100 cm pair, turned inside out. You can see exactly where the other two centimetres went."
        ],
      ],
    },
  },
  {
    id: "two-orders", service: "product",
    ko: {
      title: "“두 번째 거요.” “컵 말씀하시는 거죠?”",
      lead: "컵은 첫 번째였다. 적어도 손님이 본 목록에서는.",
      text: [
        ["오전 10시 14분",
          "상담봇　어느 주문을 취소할까요?\n① 일요일에 주문한 컵 두 개\n② 토요일에 주문한 접시 한 개",
          "손님　두 번째 거요.",
          "주문 내역에 변동이 없다면 이렇게 답하면 된다.",
          "상담봇　토요일에 주문하신 접시 한 개만 취소할까요? 컵 두 개는 예정대로 보내 드려요.\n[접시만 취소]　[그대로 받기]",
          "그런데 테스트를 할 때는 ‘두 번째 거요’를 바로 보내지 말고 잠깐 기다려 보자. 그동안 다른 창에서 같은 계정으로 수저 한 벌을 주문한다. 새 주문이 맨 위에 뜨는 가게라면 이제 답을 보내도 좋다."
        ],
        ["오전 10시 16분",
          "상담봇　일요일에 주문하신 컵 두 개를 취소할까요?",
          "이상한 건 지금 주문 내역을 열어 보면 정말로 컵이 두 번째라는 점이다. 상담원이 뒤늦게 주문 내역만 보고 답하면 손님과 한참 실랑이를 벌일 수도 있다.",
          "손님이 ‘두 번째’라고 했을 때 기준이 되는 건 10시 14분에 봇이 보낸 말풍선이다. 대본 옆에 그때 보여 준 두 건의 주문 번호를 순서대로 저장해 달라고 적어 둔다. 실제로 취소하기 직전에 배송 상태를 다시 조회한다. 2분 사이에 접시가 출고됐을 수도 있으니까.",
          "테스트를 한 번 더 한다. 이번에는 수저를 주문하는 대신 접시를 출고 처리하고 ‘두 번째 거요’를 보낸다.",
          "상담봇　토요일에 주문하신 접시는 조금 전 출고돼서 지금은 취소할 수 없어요. 받으신 뒤에 반품하실 수 있어요.\n[반품 방법 보기]　[상담원 연결]",
          "이쯤에서 슬쩍 주문 내역을 다시 열어 본다. 컵 두 개가 여전히 배송 준비 중이면 테스트를 끝내도 좋다."
        ],
      ],
    },
    en: {
      title: "“The second one.” “You mean the cups?”",
      lead: "The cups came first. At least they did on the list the customer saw.",
      text: [
        ["10:14 am",
          "Shop   Which order would you like to cancel?\n① Two cups ordered on Sunday\n② One plate ordered on Saturday",
          "Customer   The second one.",
          "Here’s the reply I’d expect on an uneventful morning.",
          "Shop   Cancel just the plate you ordered on Saturday? We’ll still send both cups.\n[Cancel the plate]   [Keep both orders]",
          "For the test, type “The second one” and wait. In a separate window, use the same account to order a set of cutlery. Once that order appears at the top of the list, send the message."
        ],
        ["10:16 am",
          "Shop   Cancel the two cups you ordered on Sunday?",
          "Open the order history now and the cups really do come second. A support agent looking at that screen could spend a long time arguing with a customer who can still see the original list a few lines up.",
          "I’d put a note beside the opening message asking whoever builds the bot to save the order numbers in the sequence shown at 10:14. That tells us which order the customer means. To find out whether we can still cancel it, we need to check the plate’s shipping status at 10:16.",
          "Run it again. This time, instead of ordering cutlery, mark the plate as dispatched before sending the reply.",
          "Shop   The plate you ordered on Saturday has just shipped. It’s too late to cancel it, but you can return it when it arrives.\n[How to return the plate]   [Talk to someone]",
          "An early draft offered to show the customer what else they could cancel. I’d cut that offer and make one last check in the order history. Are both cups still on their way?"
        ],
      ],
    },
  },
  {
    id: "sold-out-again", service: "product",
    ko: {
      title: "일요일 밤에 읽은 ‘방금 입고됐어요’",
      lead: "금요일 아침 아홉 시에 온 메일이었다. 바로 위에 토요일에 같은 가게에서 보낸 메일이 한 통 더 있다. ‘벌써 품절됐어요.’ 대체 뭐가?",
      text: [
        [null,
          "침대에 누워 두 통을 차례로 열어 봤다. 금요일엔 기다리던 검정 필드 재킷이 들어왔다. 토요일에 다 팔린 건 양말이다.",
          "양말 때문에 재킷을 포기할 뻔했다.",
          "이 가게의 발송 일정표를 상상해 본다. 상품명 칸에는 ‘필드 재킷 / 검정 / M’. 그 오른쪽 제목 칸에 ‘방금 입고됐어요’. 두 칸을 붙여서 보면 전혀 이상하지 않다. 승인하는 사람도 아마 그렇게 읽을 거다.",
          "제목을 검토할 때 스프레드시트에서 열 몇 개를 잠시 숨기면 어떨까. 보낸 사람, 제목, 날짜만 두고 최근에 보낸 메일부터 위로 올린다. 오늘 보낼 메일도 맨 위에 끼워 넣는다.",
          "모퉁이 상점　벌써 품절됐어요　토요일\n모퉁이 상점　방금 입고됐어요　금요일\n모퉁이 상점　많이 기다리셨죠?　화요일",
          "이제 상품명 칸을 다시 열고 제목을 고친다.",
          "모퉁이 상점　울 양말은 이번 겨울 판매를 마쳤어요　토요일\n모퉁이 상점　검정 필드 재킷 M이 다시 들어왔어요　금요일\n모퉁이 상점　필드 재킷, 금요일에 입고 예정입니다　화요일",
          "금요일 메일을 열어 본 김에 한 가지 더. 재입고 알림을 신청한 지 두 달쯤 지나면 내가 M을 골랐는지 L을 골랐는지 영 자신이 없다. 제목이 길어서 한 단어를 빼야 한다면 ‘다시’를 빼겠다. M은 그냥 두고."
        ],
      ],
    },
    en: {
      title: "“Just arrived” on Friday. Read on Sunday.",
      lead: "Friday’s email says “Just arrived.” Right above it is Saturday’s message from the same shop. “Sold out already.” What was it?",
      text: [
        [null,
          "Reading my mail in bed on Sunday night, I have to open both messages. The black field jacket I wanted came in on Friday. On Saturday they sold out of socks.",
          "I very nearly gave up on the jacket.",
          "I can picture the shop’s email calendar. One cell says “Field jacket / black / M”. The next cell says “Just arrived”. Read straight across the row and it makes perfect sense. That’s probably how I’d have signed it off too.",
          "Here’s a small change to the review routine. Hide every column except sender, subject and date. Sort the last few sends with the newest first. Insert the proposed email at the top.",
          "Corner Shop   Sold out already   Sat\nCorner Shop   Just arrived   Fri\nCorner Shop   Thanks for waiting   Tue",
          "Unhide the product column long enough to borrow a few words.",
          "Corner Shop   Wool socks sold out for the winter   Sat\nCorner Shop   Black field jacket back in stock in M   Fri\nCorner Shop   Field jackets due on Friday   Tue",
          "I’d make a particular case for keeping that M. It’s been two months since I signed up for the alert. By now I’d be hard pressed to remember which size I wanted."
        ],
      ],
    },
  },
  {
    id: "a-cup-in-four-frames", service: "brand",
    ko: {
      title: "컵을 쥔 손을 다시 찍기로 했다",
      lead: "“손가락 두 개가 넉넉히 들어갑니다.” 사진을 확대해 봤다. 들어가긴 들어갔는데, 컵을 내려놓으면 중지에 자국이 날 것 같다.",
      text: [
        [null,
          "도예 공방에서 의뢰한 사진 네 장짜리 게시물이라고 하자. 첫 시안에서 제일 먼저 지운 단어는 ‘넉넉히’였다. 그러고 보니 사진도 다시 찍어야겠다.",
          "빈 컵에 검지와 중지를 끼우고 잠깐 버티는 정도라면 찍을 수 있는 사진이다. 커피를 부어도 저렇게 들까? 촬영을 부탁할 때 아예 물을 한 잔 따라 달라고 해야겠다. 손가락 몇 개를 넣으라는 말은 빼고."
        ],
        ["촬영 메모",
          "1. 물을 따른 컵을 평소처럼 들어 주세요. 손잡이에 손이 가기 전부터 찍을게요.\n2. 한 모금 마실 때 엄지 쪽을 가까이서 찍습니다.\n3. 컵을 내려놓으면 그 각도에서 손잡이만 한 장 더.\n4. 시험 삼아 빚어 둔 손잡이들을 완성한 컵 옆에 놓아 주세요.",
          "다시 찍은 사진에선 검지만 손잡이 안으로 들어가고 중지는 고리 바깥을 받친다. 엄지는 손잡이 위쪽에 납작하게 누른 자리에 얹혀 있다. 작가에게 두 번째 사진을 보내면서 묻는다. 여기, 처음부터 이렇게 납작했나요?",
          "“아뇨. 처음엔 저기도 동그랬어요. 제가 설거지하고 손을 덜 닦은 채로 커피를 자주 마시는데 엄지가 자꾸 미끄러져서요.”",
          "작가에게 마지막 문장을 그대로 써도 되는지 물어보자. 허락을 받으면 게시물은 이렇게 시작한다."
        ],
        ["게시물에 실을 글",
          "“제가 설거지하고 손을 덜 닦은 채로 커피를 자주 마시는데 엄지가 자꾸 미끄러져서요.”",
          "마지막 사진 맨 왼쪽이 처음 만든 손잡이예요. 위쪽을 둥글게 빚었어요. 지금은 흙이 마르기 전에 그 자리를 엄지로 한 번 눌러 줍니다."
        ],
        ["세 번째 사진의 대체 텍스트",
          "흰 컵을 위에서 내려다본 사진. 손잡이가 컵에 붙는 쪽에 엄지 끝만 한 타원형 홈이 얕게 파여 있다."
        ],
      ],
    },
    en: {
      title: "Could we shoot the hand again?",
      lead: "“Plenty of room for two fingers.” Both fingers do fit through the handle in the photograph. I suspect the photographer will have a dent in her middle finger when she puts the cup down.",
      text: [
        [null,
          "For this exercise, imagine a potter has asked us to edit a post in four photographs. I start by crossing out “plenty”. Then I have second thoughts about the photograph.",
          "You could hold an empty cup like that for the length of an exposure. Would you pick it up that way full of hot coffee? I’d ask for another take, this time with water in the cup. I’d keep quiet about the fingers."
        ],
        ["Notes for the photographer",
          "1. Start shooting just before the potter picks up the full cup.\n2. Move in close on the thumb as she takes a sip.\n3. Once she puts the cup down, shoot the handle from the same angle.\n4. Put the trial handles from the workbench beside the finished cup.",
          "In the new photographs only her index finger goes through. Her middle finger supports the curve from the outside. Her thumb sits in a shallow hollow on top. I’d send the potter the second shot and ask if the handle was always flat there.",
          "“No, it was round to begin with. I tend to make coffee when my hands are still wet from the washing-up and my thumb kept slipping.”",
          "If that came back in an email, I’d ask her permission to run the second sentence as the opening line."
        ],
        ["Caption",
          "“I tend to make coffee when my hands are still wet from the washing-up and my thumb kept slipping.”",
          "In the last photograph you can see the first handle on the far left. I used to round off the top. Now I press my thumb into the clay there before it dries."
        ],
        ["Alt text for the third photograph",
          "A white cup seen from above. There’s a shallow oval dip about the size of a thumbprint where the handle joins the rim."
        ],
      ],
    },
  },
];

export const questions = [
  { en: ["Can you work from a draft we’ve already written?", "Yes. Mark a passage you want to keep and one you’ve argued about. Tell us who has the final say on facts such as prices, product claims and delivery times."],
    ko: ["이미 쓴 원고도 맡길 수 있나요?", "네. 꼭 살리고 싶은 문장과 의견이 갈린 문장에 각각 표시해 주세요. 가격이나 제품 설명, 배송일 같은 사실을 최종 확인할 분도 알려주시면 좋습니다."] },
  { en: ["What if the brief is just a screenshot?", "Send the screen before it and the one after it if you can. One sentence about what the customer was trying to do is enough to start. Remove names, addresses and order details first."],
    ko: ["캡처 한 장밖에 없는데 괜찮을까요?", "고객이 어떤 작업을 하다가 그 화면을 보게 됐는지 알려 주세요. 앞뒤 화면이 있으면 같이 보내주셔도 좋습니다. 이름과 주소, 주문 정보는 미리 가려 주세요."] },
  { en: ["What changes the quote?", "A single line that goes on every package can involve more review than a whole newsletter. We’ll ask how many places the copy will appear, who needs to approve it and whether we need interviews or existing research."],
    ko: ["견적을 낼 때 무엇을 보나요?", "모든 제품에 인쇄할 한 줄이 뉴스레터 한 편보다 검토할 일이 많기도 합니다. 문구가 몇 곳에 실리는지, 누가 승인하는지, 인터뷰가 필요한지, 이미 조사한 자료가 있는지 여쭤봅니다."] },
  { en: ["Our launch date is fixed. What should we send first?", "Include the date the printer or developer needs the final copy. It’s often earlier than the launch. Separate the items due that day from work that can follow."],
    ko: ["오픈 날짜가 정해졌어요. 무엇부터 알려드릴까요?", "인쇄소나 개발팀이 최종 원고를 받아야 하는 날짜를 적어 주세요. 오픈일보다 앞서는 경우가 많습니다. 그날 꼭 필요한 글과 나중에 올려도 되는 글을 구분해 주시면 일정을 잡기 쉽습니다."] },
  { en: ["Can we work remotely?", "Yes. We work from Seoul. Include your time zone and a convenient window for a call. If several people will review the copy, tell us who can collect their comments."],
    ko: ["원격으로 진행할 수 있나요?", "네. 서울을 기준으로 일합니다. 계신 지역의 시간대와 통화하기 편한 시간을 적어 주세요. 여러 부서가 함께 검토한다면 의견을 모아 주실 분도 알려주세요."] },
  { en: ["Can we keep the company name out of the portfolio?", "Tell us at the outset which names, figures and excerpts can be shared. The sample texts on this site were written for the portfolio. The named products and situations in them are fictional."],
    ko: ["회사 이름을 공개하지 않고 진행하고 싶습니다.", "첫 미팅에서 회사명, 수치, 원고 중 어디까지 공개할 수 있는지 알려주세요. 이 사이트의 예시 원고도 포트폴리오를 위해 별도로 썼습니다. 예시 속 상품과 상황은 가상입니다."] },
  { en: ["I opened the draft. Has it gone through?", "There’s one step left. Press Send in your email app. If it didn’t open, copy the draft into webmail and send it to ceo@ai-agentics.kr. We reply within two to three business days of receiving it."],
    ko: ["문의 초안을 열었는데 전송된 건가요?", "메일 앱에서 보내기까지 눌러야 도착합니다. 앱이 열리지 않으면 내용을 복사해 웹메일에서 ceo@ai-agentics.kr로 보내주세요. 메일을 받은 뒤 영업일 기준 2~3일 안에 답변드립니다."] },
];
