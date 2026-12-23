import type { Language } from "./App";

type Story = { title: string; lead: string; text: [string, ...string[]][] };
type Note = { id: string; service: "brand" | "team" | "product" } & Record<Language, Story>;

export const notes: Note[] = [
  {
    id: "please-understand", service: "brand",
    ko: {
      title: "‘양해 부탁드립니다’를 영어로 옮기기 전에",
      lead: "‘금일 재료 소진으로 일찍 문을 닫습니다. 양해 부탁드립니다.’ 빵집 유리문에 붙은 종이 한 장을 번역해 본다.",
      text: [
        ["유리문 앞", "영어 초고는 이렇다. “We’ve run out of ingredients and will be closing early today. Thank you for your understanding.” 두 문장이 원문과 나란히 들어맞는다. 다만 그 문을 밀어 본 손님에게는 이상한 시제다. 문은 벌써 잠겨 있다.",
        "빵이 다 팔렸고 내일 아침 여덟 시에 다시 연다는 사실을 주인에게 확인했다면 이렇게 쓰겠다. “Sold out for today. Back at 8 tomorrow morning.” 퇴근길에 들른 손님에게는 내일의 여덟 시가 오늘의 사정보다 요긴하다."],
        ["버스를 타고 오는 길", "같은 가게의 인스타그램이라면 사정이 달라진다. 문이 잠겼다는 사실을 아직 모르는 사람이 이 글을 읽는다. “We’ve sold our last loaf and closed early today. Sorry if you’re already on your way.” 여기서는 사과를 남겼다. 이미 출발한 사람이 있기 때문이다.",
        "한국어도 같이 고친다. ‘오늘 빵이 모두 나가 조금 일찍 문을 닫았습니다. 오시는 길이었다면 죄송합니다. 내일 아침 여덟 시에 뵐게요.’ ‘금일’과 ‘재료 소진’을 덜어내고 나니 주인이 문 앞에서 할 법한 말에 가까워진다."],
        ["한 봉지는 남아 있다", "예약한 빵까지 다 팔렸다고 읽히면 곤란하다. 예약 손님이 옆문에서 찾아갈 수 있는 가게라면 유리문에는 한 줄이 더 필요하다. “Pre-orders are ready at the side door.”",
        "번역을 맡기면서 사진을 한 장만 보낼 수 있다면, 종이를 바짝 당겨 찍기보다 옆문까지 나오게 두어 걸음 물러서서 찍어 주시면 좋겠다."],
      ],
    },
    en: {
      title: "The bakery has two doors",
      lead: "A note on translating the Korean phrase 양해 부탁드립니다, usually rendered as “Thank you for your understanding.”",
      text: [
        ["At the window", "A bakery puts up a notice. A close translation reads, “We’ve run out of ingredients and will be closing early today. Thank you for your understanding.” The meaning comes across. The tense feels peculiar to the person tugging at an already locked door.",
        "Suppose the baker confirms that every loaf has sold and the shop opens again at eight. We’d put this in the window. “Sold out for today. Back at 8 tomorrow morning.” The person who stopped by after work now has a reason to come back before work."],
        ["On the bus", "The same bakery posts on Instagram. Someone reading the post may be halfway across town, carrying a tote bag full of everything for supper except the bread. “We’ve sold our last loaf and closed early today. Sorry if you’re already on your way.” Here the apology has someone to address.",
        "We’d change the Korean too. The formal request for understanding becomes 오시는 길이었다면 죄송합니다. A baker could say it to someone arriving just as the key turned in the lock."],
        ["One bag left", "There’s a complication. A few customers paid in advance. If those loaves are waiting by the side entrance, the sign needs another line. “Pre-orders are ready at the side door.”",
        "If you’re sending a translator one photograph of a sign, take two steps back. Try to get the other door in the picture."],
      ],
    },
  },
  {
    id: "after-the-click", service: "product",
    ko: {
      title: "B열 12번은 언제부터 내 자리일까",
      lead: "친구 둘이 각자 휴대폰으로 공연 표를 예매한다. 한 명이 ‘나 잡았어’라고 말한다. 다른 한 명은 지금 손을 떼도 될까?",
      text: [
        ["19시 59분 58초", "날짜는 목요일 저녁, 좌석은 B열 12번. 화면에 ‘지금 예매하기’가 뜬다. 누르자 결제 정보를 입력하라는 창이 열린다. 친구에게 ‘잡았다’고 쓰다가 지운다. 그 사이에도 좌석 배치도에서 파란 점이 하나씩 사라진다."],
        ["버튼보다 먼저 읽어 볼 한 줄", "다음 화면에 ‘이 좌석을 10분간 확보했습니다’가 뜬다면 앞의 버튼은 ‘좌석 확보하기’로 쓸 수 있다. 결제가 끝날 때까지 다른 사람도 같은 자리를 고를 수 있다면 ‘결제 화면으로’가 더 정확하다.",
        "두 문구를 놓고 회의를 한다면 예매 담당자에게 딱 한 가지를 묻고 싶다. ‘제가 여기서 휴대폰을 내려놓으면, 지금 다른 사람이 B열 12번을 살 수 있나요?’"],
        ["20시 10분", "좌석을 잡아 두는 시간이 끝났다. ‘유효 시간이 만료되었습니다’라는 문구를 읽은 손님은 처음부터 날짜를 골라야 하는지, 결제만 다시 하면 되는지 모른다.",
        "‘B열 12번의 임시 예약이 풀렸습니다. 목요일 공연의 남은 좌석을 확인해 주세요.’ 버튼은 ‘남은 좌석 보기’. 날짜를 그대로 들고 돌아갈 수 있을 때 쓰는 안내다."],
        ["친구에게 보낼 문자", "‘자리 10분 잡아 뒀어. 결제하고 다시 연락할게.’ 화면을 읽은 사람이 이만큼 정확하게 친구에게 전할 수 있다면, 그 버튼은 제 몫을 했다."],
      ],
    },
    en: {
      title: "When is seat B12 mine?",
      lead: "Two friends are trying to buy tickets on separate phones. One texts “Got it.” Is it safe for the other to stop trying?",
      text: [
        ["7:59:58 pm", "Thursday evening. Row B, seat 12. I tap “Book now” and a form asks for my card details. I type “Got it” and delete it. Blue dots keep disappearing from the seating plan on my friend’s screen."],
        ["One question for the box office", "If the next page says “We’re holding this seat for ten minutes”, the previous button can say “Hold my seat”. If another customer can buy it until my payment clears, “Continue to payment” describes the trip more faithfully.",
        "In a meeting about those two labels, I’d ask the person running ticket sales a single question. “If I put my phone down at this point, can somebody else buy B12?”"],
        ["8:10 pm", "Time’s up. “Session expired” tells me very little about how much work I’ve just lost. Do I have to choose a date again? Is my card still being processed?",
        "If the site has kept my date and released the seat, I’d like to read “We’ve released B12. You can still check seats for Thursday evening.” Put “See available seats” on the button and take me straight to Thursday."],
        ["The text I’d send", "“I’ve got ten minutes to pay. I’ll let you know when it goes through.” If the screen gives me enough information to write that text, the wording holds up."],
      ],
    },
  },
  {
    id: "last-friday", service: "team",
    ko: {
      title: "면접에서 못 물어본 지난 금요일",
      lead: "‘서로의 판단을 존중합니다.’ 채용 페이지의 이 문장을 읽고도 지원자가 알고 싶은 것은 남는다. 마감 날 오후 다섯 시, 시안을 다시 그리자고 말할 수 있는 사람은 누구일까.",
      text: [
        ["질문지에서 한 단어 빼기", "‘평소에 어떻게 의견을 나누세요?’에서 가장 까다로운 말은 ‘평소’다. 상대가 최근 석 달의 일을 떠올려 평균을 낸 다음, 회사 밖 사람에게 들려줄 수 있는 말로 다듬어야 한다. 꽤 고된 일을 부탁하는 셈이다.",
        "‘지난 금요일에 마지막으로 고친 게 뭐였어요?’라고 물으면 달력을 열거나 파일을 뒤져 볼 수 있다. 한동안 말이 없어도 기다린다. 방금 전까지 인터뷰하던 사람이 자기 일을 다시 보고 있는 중이다."],
        ["같은 파일을 열어 놓고", "가령 디자이너가 ‘그날 버튼을 다시 그렸어요’라고 답했다고 하자. 다음 질문은 ‘누가 시켰어요?’보다 ‘그 전 버전도 잠깐 볼 수 있을까요?’가 낫다. 두 화면을 나란히 놓으면 상대가 제 손으로 달라진 부분을 짚는다. 그제야 무엇 때문에 바뀌었고 누가 반대했는지도 묻기 쉽다."],
        ["공고에 실을 수 있는 범위", "그날 대표가 자리를 비웠기에 막내가 결정한 것이라면 ‘직급에 관계없이 결정합니다’라고 쓰기엔 무리가 있다. 대신 부재 시 누가 승인하는지, 평소에는 어느 회의에서 이견을 내는지 더 알아볼 만하다.",
        "지원자에게 건넬 수 있는 답은 이런 모양이다. ‘첫 달에는 선임 디자이너와 함께 시안을 냅니다. 출시 전날까지 의견이 갈리면 담당 디자이너가 두 안을 정리해 제품 책임자에게 보냅니다.’ 이 두 줄을 얻으려면 지난 금요일 말고도 몇 번의 금요일이 더 필요하다."],
      ],
    },
    en: {
      title: "Tell me about last Friday",
      lead: "“We respect each other’s judgement.” A designer reading the job listing still has a question. At five on the day of a deadline, who can ask for another draft?",
      text: [
        ["One word to drop", "The hard word in “How do you usually share feedback?” is “usually”. It asks someone to scan three months of work, arrive at a fair average and put it in terms a stranger can hear. Quite a task for the first minute of an interview.",
        "“What was the last thing you changed on Friday?” gives them a reason to open a calendar or go looking for a file. Let the silence run. Your interviewee has gone back to work for a moment."],
        ["Open the earlier file", "Suppose the designer says, “I redrew the button.” There’s a temptation to ask who told them to. Try asking to see the previous version. With both drafts open, a person can point to the difference. Now there’s something specific to disagree about, and a much easier way into the conversation about who did."],
        ["How much can the listing claim?", "The junior designer may have made the call because the director was away. That Friday alone would be thin evidence for “Everyone has an equal say”. It does give us two promising questions. Who signs off when the director is away? Where would a junior normally raise an objection?",
        "Here’s the kind of answer a candidate can use. “In your first month you present work with a senior designer. If the team is split the day before release, the designer on the job takes both options to the product lead.” It might take a few more Fridays to earn those two sentences."],
      ],
    },
  },
  {
    id: "four-centimetres", service: "brand",
    ko: {
      title: "바지 밑단을 4cm 남기는 집",
      lead: "‘오래 입는 옷을 만듭니다’라는 문장을 고치려다가 바지 한 벌을 뒤집어 본다.",
      text: [
        ["가위가 멈춘 자리", "재단사가 바지 밑단에 천을 4cm 남긴다고 해 보자. 어차피 안으로 접어 박을 천이다. 바지를 입고 거울 앞에 서면 보이지 않는다. 이 집에서 오래 입는 옷을 만들겠다는 생각에 얼마만큼의 원단을 더 쓰는지, 옷을 뒤집고서야 보인다.",
        "소개 글을 쓰는 사람이라면 여기서 ‘4cm까지 늘려 드립니다’라는 문장이 탐날 것이다. 잠깐, 늘린 뒤에도 단을 접어 박을 천이 있어야 한다. 재단사에게 물어볼 일이 하나 더 생겼다."],
        ["손님이 묻는 길이", "소개 페이지에는 이런 말을 쓸 수 있다. ‘기장을 줄이러 온 손님이 몇 해 뒤 다시 늘리러 오는 일이 있습니다. 그래서 밑단을 조금 넉넉히 남깁니다.’",
        "반면 이번 주에 신을 구두를 옆에 두고 사이즈를 재는 사람은 몇 센티미터까지 늘어나는지 알고 싶다. 확인하기 전이라면 상품 페이지에는 ‘밑단 안쪽 여유분 4cm. 늘릴 수 있는 길이는 마감 방식에 따라 달라집니다’까지 적는다."],
        ["뒤집어 보면 보이는 것", "자기 일을 오래 해 온 사람은 이런 이야기를 소개 글에 넣자고 좀처럼 먼저 말하지 않는다. 바지를 만들다 보면 당연히 하는 일이라서다. 인터뷰 끝에 ‘다른 곳에서 수선을 맡으면 맨 먼저 어디를 보세요?’라고 물어볼 이유다. 그 사람이 뒤집어 보는 자리에 다음 글감이 있다."],
      ],
    },
    en: {
      title: "Four centimetres inside a hem",
      lead: "An attempt to edit “We make clothes that last” begins with a pair of trousers turned inside out.",
      text: [
        ["Where the scissors stop", "Imagine a tailor who leaves four centimetres of cloth inside every trouser hem. Folded up and stitched in place, it disappears. You can stand in front of a mirror in those trousers all afternoon without seeing what the shop spends on longevity.",
        "A writer might be tempted to offer “Four extra centimetres whenever you need them.” Hold the copy. Even a longer pair of trousers will need a finished edge. We have another question for the tailor."],
        ["Two kinds of length", "On the shop’s About page, there’s room for a memory. “People who come in to have their trousers shortened sometimes come back years later to have them let down. So we leave a little cloth to work with.”",
        "Someone comparing sizes with a pair of shoes beside them needs a different answer. Until the tailor confirms the usable length, the product page can say “Four centimetres of cloth inside the hem. How much we can let down depends on the finish.”"],
        ["The last interview question", "A person who’s been doing this for years may never volunteer the detail. To them it’s just how you make trousers. At the end of an interview, try asking, “When someone brings in a pair made by another shop, where do you look first?” Watch which part they turn inside out."],
      ],
    },
  },
  {
    id: "two-orders", service: "product",
    ko: {
      title: "‘두 번째 거요’라는 답을 대본에 쓰는 법",
      lead: "챗봇이 주문 두 건을 보여준다. 손님이 ‘두 번째 거요’라고 답한다. 그 짧은 대답을 이해하려면 그 직전 화면을 기억해야 한다.",
      text: [
        ["대본에는 없는 손가락", "가게에서는 손으로 가리키면 그만이다. ‘이거 말고 그 옆의 거요.’ 점원이 상품을 반대로 들었다면 손님이 고쳐 줄 수도 있다. 채팅창에서는 말이 오가는 동안 목록의 순서가 바뀌어도 알아차리기 어렵다."],
        ["짧은 대본 한 편", "상담봇　어느 주문을 취소할까요?\n① 토요일에 주문한 컵 두 개\n② 일요일에 주문한 접시 한 개",
        "손님　두 번째 거요.\n상담봇　일요일에 주문한 접시 한 개를 취소할까요? 컵 두 개는 그대로 보내 드립니다.",
        "두 번째 답변에서 접시만 확인해도 대화는 성립한다. 그런데 컵이 그대로 온다는 말까지 들으면 손님은 취소 범위를 한 번에 검토할 수 있다. 이 줄을 남긴 이유다."],
        ["목록이 바뀐 경우", "대화 도중 일요일 주문이 출고됐다면? ‘두 번째’를 방금 새로 불러온 목록의 두 번째 칸에 연결하면 엉뚱한 주문을 건드릴 수 있다. 따라서 고객에게 보여 준 순서와 주문을 묶어 두고, 실행 직전에 그 주문의 상태를 다시 본다.",
        "먼저 보여 준 목록을 기억할 수 없는 채널에서는 한 번 더 물어야 한다. 그때 ‘다시 선택하세요’라고만 쓰면 손님은 방금 무엇을 잘못했는지 생각하게 된다. ‘그사이 주문 상태가 바뀌었어요. 아래 두 건 중 어느 주문인지 다시 확인해 주세요.’ 이유를 밝히는 데 한 줄이면 된다."],
      ],
    },
    en: {
      title: "Writing for “the second one”",
      lead: "A chatbot shows two orders. The customer replies, “The second one.” Three words that depend entirely on the previous screen.",
      text: [
        ["The missing finger", "At a counter you can point. “That one. No, the one beside it.” If the shopkeeper picks up the wrong piece, you can correct them. In a chat, an order list can quietly rearrange itself between two messages."],
        ["A short script", "Shop   Which order would you like to cancel?\n① Two cups ordered on Saturday\n② One plate ordered on Sunday",
        "Customer   The second one.\nShop   Cancel the plate you ordered on Sunday? We’ll still send both cups.",
        "The exchange makes sense if the last reply mentions only the plate. Keeping the cups in the sentence lets the customer check both halves of the decision in a single glance."],
        ["When the list changes", "What if the plate ships during the conversation? Applying “second” to a fresh list could pick an entirely different order. Keep a record of which order occupied each position when the customer saw it. Check the state of that order again just before acting.",
        "Some channels can’t keep the earlier list. Asking again is reasonable. “Select again” leaves a customer wondering what they did wrong. “One of your orders has changed since we last checked. Could you pick the order again from this list?” A line about the delay saves the reader a little self-doubt."],
      ],
    },
  },
  {
    id: "sold-out-again", service: "product",
    ko: {
      title: "‘방금’의 유효기간",
      lead: "금요일 아침에 보낸 메일을 일요일 밤에 열었다. 제목은 ‘방금 입고됐어요’였다.",
      text: [
        ["금요일 오전 9시", "창고에 상자가 들어온 지 10분 만에 쓴 문장이라면 ‘방금’은 꽤 정직한 표현이다. 발송을 예약하는 순간부터 이 단어는 서서히 낡는다. 메일은 글쓴이의 시계를 차고 독자의 집까지 간다."],
        ["일요일 밤 11시", "수신함에 같은 가게가 보낸 메일이 두 통 있다. 먼저 온 건 ‘방금 입고됐어요’, 나중에 온 건 ‘벌써 마감 임박’. 두 제목을 연달아 읽은 손님은 무얼 팔았는지 알아보려면 하나는 열어 봐야 한다. 다음 주에 같은 가게의 검은색 재킷 소식을 찾으려 해도 검색창에 넣을 말이 없다.",
        "다시 쓴 제목은 ‘검은색 필드 재킷, 12월 18일 입고’. 한 주 뒤에는 도착한 날짜가 그 옷을 찾는 단서가 된다. 날짜까지 쓸 자리가 없다면 일단 재킷 이름을 살린다."],
        ["남겨도 좋은 ‘방금’", "공연장 매표소 직원이 좌석표를 보고 ‘방금 두 자리가 났어요’라고 한다. 이때의 방금은 반갑다. 나도 직원도 같은 좌석표를 내려다보고 있다. 두 사람이 같은 시계를 보는 자리라면 이 짧은 말의 쓸모가 돌아온다."],
      ],
    },
    en: {
      title: "The shelf life of “just”",
      lead: "I opened Friday morning’s email late on Sunday. The subject line said, “Just arrived.”",
      text: [
        ["Friday, 9 am", "Ten minutes after a box lands at the warehouse, “just” is an honest little word. It begins to age the moment someone schedules the send. An email wears the writer’s watch all the way to the reader’s house."],
        ["Sunday, 11 pm", "Two messages from the same shop sit together in the inbox. “Just arrived” has already been followed by “Almost gone”. I’ll have to open one of them to find out what I missed. If I want to look up that black jacket next week, there’s precious little in either subject line to search for.",
        "A more durable subject line might read “Black field jacket, 18 December delivery”. A week from now the date can help me find the right batch. If space is tight, I’d keep the name of the jacket."],
        ["Where I’d keep it", "The woman at the box office looks at the seating plan and says, “Two seats have just opened up.” I’m delighted. We’re looking at the same seating plan. For a few seconds we’re even wearing the same watch."],
      ],
    },
  },
  {
    id: "a-cup-in-four-frames", service: "brand",
    ko: {
      title: "컵 사진 네 장에 붙일 글은 몇 줄이면 될까",
      lead: "카메라는 고정해 두고 컵만 조금씩 돌려 보자. 사진 네 장에 설명을 다 붙이고 나면 어디부터 지울까.",
      text: [
        ["첫 장", "‘손잡이가 참 편안한 컵입니다.’ 손잡이를 잡아 본 사람은 촬영자뿐이다. 보는 사람에게 그 판단을 맡길 방법이 없을까. 컵을 쥔 손을 프레임에 넣었다. 검지와 중지가 나란히 손잡이 안으로 들어간다. 첫 줄이 바뀐다. ‘손가락 두 개가 들어가면 좋겠다는 주문에서 시작했습니다.’"],
        ["둘째 장과 셋째 장", "옆모습과 뒷모습이다. 옆에서 보면 둥글게 붙은 것 같던 손잡이 위쪽이 뒤에서 보니 살짝 납작하다. 엄지가 놓이는 자리다. 두 사진 사이에 ‘엄지손가락은 어디에 둘까요?’라고 적었다가 지운다. 바로 다음 사진에서 답을 보여주는데 미리 손을 잡아끌 필요가 있나 싶었다.",
        "대신 사진을 넘겨 보기 어려운 독자를 위해 각 장의 대체 텍스트에 차이를 적는다. ‘컵 뒷면. 손잡이가 몸통에 닿는 윗면을 엄지 너비만큼 평평하게 눌렀다.’"],
        ["마지막 장", "컵을 뒤집어 바닥의 숫자를 보여준다. ‘열두 번째로 만든 손잡이입니다.’ 몇 번을 고쳤는지는 사진만으로 알기 어렵다. 공방의 작업 노트에서 확인한 사실이 있다면 여기가 그 자리가 된다.",
        "이 가상 촬영에서 본문에 남은 문장은 결국 두 줄이다. 첫 문장은 누가 무엇을 부탁했는지, 마지막 문장은 그 부탁을 듣고 얼마나 오래 손을 보았는지 알려준다."],
      ],
    },
    en: {
      title: "Four photographs of a cup, two lines of copy",
      lead: "Leave the camera on its tripod. Turn the cup a little between shots. Now try writing a caption that earns its space.",
      text: [
        ["Frame one", "“A comfortable handle.” So far the only person who’s tried it is the photographer. How could a reader judge for themselves? Put a hand in the frame. Two fingers slip through the opening side by side. A first line suggests itself. “It began with a request for a handle wide enough for two fingers.”"],
        ["Frames two and three", "A side view, then the back. From the side, the handle looks round all the way up. From behind, a little flat ledge appears at the top. A place for the thumb. I put “And where does the thumb go?” between the shots, then take it out. The next photograph is a perfectly good answer to a question nobody needs me to ask.",
        "The distinction still belongs in the image descriptions. For the third frame, I’d write “Back of the cup. The top of the handle has been pressed flat to the width of a thumb where it meets the body.”"],
        ["Frame four", "Turn the cup over to show a number on the base. “This was handle number twelve.” How many versions it took is something a photograph can’t quite tell us. If the workshop notebook confirms it, here’s a place for that detail.",
        "Two lines survive this imaginary shoot. One tells us what someone asked for. The other tells us how long the maker stayed with the request."],
      ],
    },
  },
];

export const questions = [
  { en: ["Can you work from a draft we’ve already written?", "Yes. Mark a passage you want to keep and one you’ve argued about. Tell us who has the final say on facts such as prices, product claims and delivery times."],
    ko: ["이미 쓴 원고도 맡길 수 있나요?", "네. 꼭 살리고 싶은 문장과 의견이 갈린 문장에 각각 표시해 주세요. 가격이나 제품 설명, 배송일 같은 사실을 최종 확인할 분도 알려주시면 좋습니다."] },
  { en: ["What if the brief is just a screenshot?", "Send the screen before it and the one after it if you can. One sentence about what the customer was trying to do is enough to start. Remove names, addresses and order details first."],
    ko: ["캡처 한 장밖에 없는데 괜찮을까요?", "고객이 무엇을 하려던 중이었는지 한 줄만 덧붙여 주세요. 앞뒤 화면이 있으면 같이 보내주셔도 좋습니다. 이름과 주소, 주문 정보는 미리 가려 주세요."] },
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
