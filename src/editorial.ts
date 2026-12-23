import { services, work } from "./content";
import type { Language } from "./App";

type Study = {
  title:string;
  intro:string;
  copy:[string,string,string][];
  margin:[string,string];
};

export const cases = {
  chatbot: {
    service: "product", note: "two-orders",
    en: {
      title: "Two parcels, one old address",
      intro: "A customer writes, “I’ve moved.” A perfectly polite bot asks for the new address, checks the order, then announces that it’s too late to change anything. We’d give that conversation a different opening. First, find out which parcel is still within reach.",
      copy: [
        ["Choose the order", "Which parcel is going to the wrong address? The lamp left yesterday. The bulbs are still here.", "Both items were bought together. Showing only an order number would make the customer solve a distinction that exists in the warehouse."],
        ["The bulbs", "We can still change where the bulbs go. Enter the new address for this parcel. Your saved address will stay the same.", "The last sentence settles a second question. Someone sending a single gift may have good reason to leave their account alone."],
        ["The lamp", "The carrier has the lamp. I can show you their delivery options or pass the tracking number to our support team.", "At this point there’s no reason to collect a new street address. The carrier decides which changes are possible."],
        ["Both", "Let’s change the bulbs first, while they’re still here. Then we’ll come back to the lamp.", "Once the shop offers “Both”, the bot owes the customer a second answer. It should bring up the lamp again without waiting to be asked."],
      ],
      margin: ["A line to put in the script margin", "If the warehouse releases the bulbs while the customer is typing, check again before confirming. A successful form submission and a successful change of address are two separate events."],
    },
    ko: {
      title: "전구는 아직 창고에 있고, 조명은 어제 떠났다",
      intro: "‘이사했는데 배송지 좀 바꿔 주세요.’ 챗봇이 새 주소를 묻습니다. 길고 복잡한 도로명 주소를 다 넣고 나니 이미 출고돼 변경할 수 없답니다. 첫 질문의 순서를 바꿔 봤습니다. 아직 손쓸 수 있는 물건부터 찾습니다.",
      copy: [
        ["주문 확인", "어느 물건의 배송지를 바꿀까요? 조명은 어제 출발했고, 전구는 아직 창고에 있어요.", "한꺼번에 산 물건입니다. 주문 번호만 보여주고 고르라고 하면 고객이 창고 사정을 알아내야 합니다."],
        ["전구를 고르면", "전구는 지금 배송지를 바꿀 수 있어요. 이번에 받을 주소를 입력해 주세요. 기본 배송지는 그대로 둘게요.", "선물을 보내려고 이번 한 번만 주소를 바꾸는 손님도 있습니다. 어느 주소까지 바뀌는지 미리 짚었습니다."],
        ["조명을 고르면", "조명은 택배사에 넘어갔어요. 택배사에서 변경 가능한 항목을 볼까요? 원하시면 운송장 번호를 상담원에게 전달할게요.", "이 단계에서는 새 주소를 먼저 물을 이유가 없습니다. 택배사가 어디까지 바꿔 줄 수 있는지부터 확인해야 합니다."],
        ["둘 다 고르면", "아직 출고 전인 전구부터 바꿀게요. 그다음 조명 배송을 같이 확인해요.", "‘둘 다’라는 선택지를 만들었으니 전구의 배송지를 바꾸고 나서 챗봇이 먼저 조명 이야기를 꺼내야 합니다."],
      ],
      margin: ["대본 여백에 남길 메모", "주소를 쓰는 사이에 전구도 출고될 수 있습니다. ‘변경됐어요’라는 말은 창고 쪽에서 새 배송지를 확인한 뒤에 띄웁니다. 입력을 마쳤다는 사실만으로는 부족합니다."],
    },
  },
  crm: {
    service: "product", note: "sold-out-again",
    en: {
      title: "A restock email for one particular jacket",
      intro: "Someone asked to hear when a particular size came back. A week later, “A little something for you” arrives in their inbox. It could be a birthday coupon or a survey. The shop has the one piece of news worth opening the email for, and it’s buried below the photograph.",
      copy: [
        ["Subject", "Ink-blue jacket, size M. Back in stock.", "If a narrow inbox cuts the line short, the reader still sees which item the shop is writing about."],
        ["Preview", "You asked us to let you know. We haven’t put one aside.", "A notification can sound very much like a reservation. Settle that before the customer makes a trip."],
        ["Button", "View the jacket in M", "Use this line if the link opens with medium selected. If the link goes to a general product page, shorten it to “View jacket”."],
        ["If the last one sells", "Size M has sold out again. Want us to write when the next batch arrives?", "Keep the size visible on the destination page. The person who clicked has already told us what they want."],
      ],
      margin: ["What the number tells us", "The reported change concerns clicks. To tell whether a restock email helped people buy the jacket, we’d also want to know which sizes were still available at the moment each person arrived."],
    },
    ko: {
      title: "재입고 알림을 신청한 손님에게 보낼 메일",
      intro: "손님이 M 사이즈가 다시 나오면 알려 달라고 했습니다. 일주일 뒤 받은 메일 제목은 ‘고객님을 위한 작은 선물’. 생일 쿠폰인지 설문 조사인지 열기 전에는 알 길이 없습니다. 손님이 기다린 소식은 커다란 사진 아래에 있었습니다.",
      copy: [
        ["메일 제목", "잉크 블루 재킷 M 사이즈가 다시 들어왔어요", "휴대폰에서 제목 뒷부분이 잘려도 어떤 옷 때문에 온 메일인지 압니다."],
        ["받은편지함 미리보기", "요청하신 재입고 소식입니다. 상품을 따로 보관해 두지는 않아요.", "입고 알림을 예약으로 받아들일 수 있습니다. 매장까지 헛걸음하기 전에 그 차이를 알려줍니다."],
        ["버튼", "M 사이즈 재킷 보기", "누르면 M이 선택된 화면으로 갈 때 쓸 문구입니다. 상품의 기본 화면이 열린다면 ‘재킷 보기’로 줄입니다."],
        ["다시 품절됐을 때", "M 사이즈가 다시 품절됐어요. 다음 입고 때도 알려 드릴까요?", "도착한 페이지에 손님이 고른 사이즈를 남깁니다. 원하는 물건을 처음부터 다시 찾게 할 이유가 없습니다."],
      ],
      margin: ["클릭률을 읽을 때", "위의 수치는 메시지를 누른 비율의 변화입니다. 재입고 메일로 실제 구매가 얼마나 늘었는지 알아보려면 고객이 페이지에 도착했을 때 해당 사이즈가 남아 있었는지도 함께 봐야 합니다."],
    },
  },
  social: {
    service: "brand", note: "a-cup-in-four-frames",
    en: {
      title: "A week with one blue cup",
      intro: "A potter opens the kiln on Monday. There are forty cups on the shelf and one new glaze. A single launch post could cover the lot. For a weekly series, we’d save the most interesting photograph for Wednesday.",
      copy: [
        ["Monday · Short film", "Turn the sound up for the last cup.", "Open on a hand tapping each rim. Let the final note ring over the cut to black. Keep the music out of this one."],
        ["Wednesday · Three photographs", "Same bucket of glaze, three shelves in the kiln. Watch the blue at the base of the handle.", "Photograph all three cups from the same angle, in the same light. Now a swipe changes only the colour."],
        ["Friday · A question", "Which cup do you reach for with your eyes half shut?", "Show a cupboard with a gap in the front row. Give the regulars a chance to talk about their own kitchens."],
        ["Sunday · Shop note", "The darkest blue is on the left. Each cup is numbered underneath, so the one you pick is the one we’ll pack.", "This caption needs a matching order process. If the shop packs at random, photograph the range of possible colours instead."],
      ],
      margin: ["The photograph to keep", "Save one wide shot of the whole kiln. Six weeks later, a second firing gives the first picture an entirely new job. Now it’s the opening frame of a comparison."],
    },
    ko: {
      title: "파란 컵 하나로 일주일을 편성한다면",
      intro: "월요일에 가마를 엽니다. 선반에 놓인 컵은 마흔 개, 새로 쓴 유약은 한 종류입니다. 신제품 공지 한 장으로도 충분한 소식입니다. 일주일 동안 연재한다면 가장 신기한 사진은 수요일까지 아껴 두겠습니다.",
      copy: [
        ["월요일 · 짧은 영상", "마지막 컵에서 소리를 조금 키워 보세요.", "손가락으로 컵 가장자리를 차례로 두드립니다. 화면이 까맣게 닫힌 뒤에도 마지막 울림이 잠깐 남도록 편집합니다. 배경 음악은 뺐습니다."],
        ["수요일 · 사진 세 장", "같은 통에 담긴 유약을 발랐어요. 가마에서 놓인 층만 달랐습니다. 손잡이 아랫부분의 파랑을 봐 주세요.", "빛과 각도를 고정한 채 컵만 바꿔 찍습니다. 사진을 한 장씩 넘길 때 색만 달라져 보이도록요."],
        ["금요일 · 댓글을 여는 질문", "눈도 다 못 뜬 아침에 제일 먼저 손이 가는 컵은 어떤 건가요?", "맨 앞줄 한 자리가 빈 찬장을 보여줍니다. 이날은 단골들이 자기 집 부엌 이야기를 들려줄 차례입니다."],
        ["일요일 · 판매 공지", "맨 왼쪽이 가장 짙은 파랑입니다. 바닥에 번호를 매겼어요. 고르신 컵을 그대로 포장해 드립니다.", "주문할 때 번호를 고를 수 있는 공방에서만 쓸 수 있는 글입니다. 임의로 발송한다면 받아 볼 수 있는 색의 범위를 한 장에 담습니다."],
      ],
      margin: ["남겨 둘 한 컷", "가마 전체가 보이는 사진도 한 장 찍어 둡니다. 여섯 주 뒤 같은 유약으로 다시 가마를 열면 그때는 지난번 사진이 비교 영상의 첫 장면이 됩니다."],
    },
  },
  assets: {
    service: "brand", note: "a-cup-in-four-frames",
    en: {
      title: "The file called final, and the other seven",
      intro: "An editor needs the autumn bottle shot in a wide crop by noon. The folder has eight files named “final”. One has the right light, another has the approved label, and a third has enough space for the headline. The useful record is the one that tells the next maker which decisions are still open.",
      copy: [
        ["Reference", "Amber bottle on pale limestone. Keep the shadow of the window frame across the lower left corner.", "The window shadow is doing most of the work. “Warm autumn mood” alone leaves a second maker guessing."],
        ["Approved element", "Use the supplied label artwork, revision 03. The old label has a full stop after the name.", "A single punctuation mark makes a better version check than the date a file was last downloaded."],
        ["Newsletter crop", "Bottle on the right. Leave the left half clear for two lines of live text.", "Keep the title editable. Next month the same image might need to carry a longer headline."],
        ["Archive entry", "Autumn / Amber / Email / Wide / Label 03. Approved for newsletter. Square cover still in review.", "Approval belongs to a particular use. A channel editor can now see exactly which file is ready to go."],
      ],
      margin: ["A five-minute handover test", "Give the folder to someone who missed the shoot. Ask them to find the published version and prepare a square brief. Every question they have to send back is a missing note."],
    },
    ko: {
      title: "‘최종’이라는 이름의 파일이 여덟 개",
      intro: "정오까지 가을 캠페인의 갈색 병 사진이 가로로 필요합니다. 폴더 안에는 ‘최종’이 여덟 개 있습니다. 이 파일은 빛이 좋고, 저 파일은 라벨이 맞고, 제목이 들어갈 자리가 있는 건 또 다른 파일입니다. 일을 넘겨받은 사람에게 가장 필요한 건 어디까지 바꿔도 되는지 알려 주는 메모입니다.",
      copy: [
        ["기준이 되는 사진", "밝은 석회석 위에 갈색 병 하나. 왼쪽 아래로 창틀 그림자가 비스듬히 지나가야 합니다.", "이 사진의 분위기를 만드는 건 창틀 그림자입니다. ‘따뜻한 가을 느낌’이라고만 남기면 다음 사람이 다시 추측해야 합니다."],
        ["확정한 요소", "라벨은 전달한 03번 원본을 씁니다. 이전 버전은 제품명 뒤에 마침표가 있습니다.", "다운로드한 날짜보다 마침표 하나가 버전을 구별하는 데 더 쓸모 있습니다."],
        ["뉴스레터용 구도", "병은 오른쪽으로 옮기고 왼쪽 절반은 제목 두 줄이 들어가도록 비워 둡니다.", "제목은 사진과 따로 편집하게 둡니다. 다음 달 같은 사진에 더 긴 제목이 들어갈 수 있습니다."],
        ["자료실 기록", "가을 / 앰버 / 메일 / 가로 / 라벨 03. 뉴스레터용 승인 완료. 정사각형 표지는 검토 중.", "승인을 받은 매체까지 적었습니다. 이제 담당자는 오늘 바로 내보낼 수 있는 파일을 구분할 수 있습니다."],
      ],
      margin: ["인수인계에 5분을 더 쓴다면", "촬영에 참여하지 않은 동료에게 폴더만 건네고, 발행한 사진을 찾아 정사각형 표지 작업을 요청해 보세요. 동료가 메신저로 되묻는 항목이 자료실에서 빠진 정보입니다."],
    },
  },
  founder: {
    service: "brand", note: "four-centimetres",
    en: {
      title: "The piano tuner who asks for a song",
      intro: "A tuner arrives at a house and asks the owner to play something. On paper, his credentials take up half a page. In conversation, the first thing you remember is that he’d rather hear you play badly than hear himself play well.",
      copy: [
        ["A line for the homepage", "Play me the bit that sounds wrong.", "Seven words are enough to put the owner on the stool. We can give the tuner’s training and years in the trade their own space just below."],
        ["Booking confirmation", "Before I come, mark the bar that’s been bothering you. If you don’t read music, a recording on your phone is perfect.", "The first line now has a practical consequence. It gives the owner a way to prepare."],
        ["An introduction for a recital programme", "He begins each home visit by listening to the owner play. Sometimes the entire appointment turns on one chord.", "The programme editor needs third person. The habit survives the change of narrator."],
      ],
      margin: ["The sentence we cut", "“Every piano tells a story.” It would fit the shop selling the instrument, the school teaching the child and the removal firm carrying it upstairs. Only one of them is coming over to listen for that chord."],
    },
    ko: {
      title: "한 곡만 쳐 달라는 조율사",
      intro: "집으로 찾아온 조율사가 피아노 주인에게 한 곡만 쳐 달라고 합니다. 종이에 옮기면 약력이 반 페이지나 되는 사람입니다. 그런데 이야기를 나누고 나면 이 말이 제일 오래 남습니다. ‘제가 잘 치는 것보다 손님이 틀리면서 치는 걸 듣는 게 낫거든요.’",
      copy: [
        ["홈페이지 첫 줄", "이상하게 들리는 데까지만 한번 쳐 보세요.", "첫 줄을 읽으면 손님이 피아노 의자에 앉는 장면이 그려집니다. 조율사가 어디서 배웠고 몇 년 일했는지는 그 아래에 놓았습니다."],
        ["예약 확인 문자", "제가 가기 전에 자꾸 귀에 걸리는 마디에 표시해 두세요. 악보가 없으면 휴대폰에 녹음해 두셔도 좋고요.", "첫 줄에서 들은 말을 예약한 손님이 집에서 해 볼 수 있는 일로 옮겼습니다."],
        ["연주회 책자에 실릴 약력", "그는 가정집을 방문하면 먼저 피아노 주인의 연주를 듣는다. 어떤 날은 화음 하나에 그날의 작업이 달려 있다.", "연주회 책자에서는 편집자가 조율사를 소개합니다. 화자를 바꾸고도 그 사람의 습관은 남길 수 있습니다."],
      ],
      margin: ["지운 문장", "‘모든 피아노에는 저마다의 이야기가 있습니다.’ 피아노를 파는 가게도, 아이를 가르치는 학원도, 이삿날 피아노를 옮기는 업체도 쓸 수 있는 말입니다. 그 화음을 들으러 집까지 오는 사람은 조율사 한 명입니다."],
    },
  },
} satisfies Record<string, {service:string;note:string} & Record<Language,Study>>;

export const guides = {
  brand: {
    en: {
      fit: "You can explain the business to a customer in a minute. The About page has taken six weeks.",
      scope: [
        ["An interview with the people who sell it", "We start with a question that comes up across the counter. We listen for the point where a customer stops asking what the product is and starts asking whether it would suit them."],
        ["An introduction in two lengths", "A paragraph for the homepage and a longer piece for the About page or a buyer’s deck. We decide which dates, names and product details deserve space in each."],
        ["House style, with examples", "What to call a repair, how to write a price, when to use a first name. Each entry includes a line your team can use and a note about when it would sound wrong."],
      ],
      why: "The watch on the bench gives the shop its history. The sentence still leaves a customer with an obvious question. Will the shop take my watch? We’d put the answer on the reverse of the card.",
      extension: ["The reverse of the card", "“Bring the watch in, or send us a photo of the number on the back. We’ll check the parts drawer before you make the trip.”", "The year and the model belong to this fictional shop. For a real sign we’d check the repair log, then ask the person at the counter what they can identify from a photo."],
      materials: "Send a link to the page people struggle with and one answer you often give in person. A rough transcript is plenty.",
      prompt: "We’re opening a second shop. New staff need a short introduction to the workshop and a way to explain which repairs we take on. We have old catalogues and can arrange an interview with the owner.",
    },
    ko: {
      fit: "손님 앞에선 1분이면 설명하는 가게인데, 홈페이지 소개 글은 여섯 주째 고치고 있습니다.",
      scope: [
        ["매장에서 나누는 대화", "카운터에서 하루에도 몇 번씩 듣는 질문부터 묻습니다. 손님이 ‘이게 뭔가요?’에서 ‘저도 쓸 수 있을까요?’로 넘어갈 때 직원이 무슨 말을 했는지 듣습니다."],
        ["길이가 다른 소개 글 두 편", "홈페이지 첫 화면에 들어갈 한 문단과 회사 소개 페이지나 바이어용 제안서에 실을 긴 원고를 씁니다. 연혁과 인물, 제품 이야기를 어디까지 넣을지 각각 정합니다."],
        ["다음 사람이 쓸 문체 가이드", "수선이라고 쓸지 수리라고 쓸지, 가격은 어떻게 읽힐지, 이름을 불러도 되는 때는 언제인지 정리합니다. 바로 쓸 수 있는 문장 옆에 그 표현이 어색해지는 상황도 적습니다."],
      ],
      why: "수리대 위의 시계가 가게의 역사를 들려줍니다. 그래도 손님에게는 한 가지 질문이 남습니다. ‘그럼 내 시계도 받아 주나?’ 그 답은 안내 카드 뒷면에 씁니다.",
      extension: ["카드 뒷면", "“시계를 들고 오셔도 좋고, 뒷면 번호가 보이게 사진을 찍어 보내셔도 좋습니다. 오시기 전에 부품 서랍부터 찾아볼게요.”", "연도와 모델명은 가상의 설정입니다. 실제 가게라면 수리 대장을 펼쳐 연도를 확인하고, 사진만으로 어디까지 알 수 있는지 수리 담당자에게 묻습니다."],
      materials: "몇 번을 고쳐도 마음에 걸리는 페이지와 손님에게 말로 자주 해 주는 설명을 보내주세요. 대화하듯 적어 주셔도 좋습니다.",
      prompt: "두 번째 매장을 엽니다. 새 직원들이 공방을 짧게 소개하고 어디까지 수리할 수 있는지 설명해야 합니다. 예전 카탈로그가 있고 대표 인터뷰도 가능합니다.",
    },
  },
  team: {
    en: {
      fit: "A candidate asks who gets the final word on a design. Three people on the interview panel start to answer.",
      scope: [
        ["Interviews around one decision", "We ask the person who drew the first version and the one who approved the last to walk us through the same piece of work. We collect dates, drafts and the reasons a version changed."],
        ["A record for the team", "The internal version distinguishes ordinary practice from exceptions and flags points people remember differently. Where a survey is available, we compare the accounts with the wider team’s answers."],
        ["Copy for candidates and new colleagues", "A candidate may want to know how critique works. A new colleague needs the meeting time, the file location and the name of the person who can sign off. We write the two pieces separately."],
      ],
      why: "“A pencil sketch is fine” answers a private worry. If I show up with a rough idea, will I be the only one without a polished deck?",
      extension: ["The note a new starter gets on Thursday", "“Tomorrow at ten, pin your sketch to the wall by the lift. Write one question underneath it. You’ll have five minutes to tell us where you got stuck.”", "A meeting can be memorable and still be a one-off. We’d check the last few Fridays with recent hires before presenting this as a studio routine."],
      materials: "Send the role description and the question that keeps coming up in interviews. Tell us which parts of the discussion may appear in public.",
      prompt: "We’re hiring our first junior designer. Our job listing says “independent”, and candidates worry they’ll be left on their own. Could you interview two designers and write a section on how work gets reviewed?",
    },
    ko: {
      fit: "지원자가 ‘시안은 최종적으로 누가 고르세요?’라고 묻자 면접관 세 명이 동시에 입을 엽니다.",
      scope: [
        ["결정 하나를 따라가는 인터뷰", "첫 시안을 그린 사람과 최종안을 승인한 사람에게 같은 작업의 과정을 듣습니다. 언제 어느 시안이 바뀌었고 그때 어떤 이유가 있었는지 기록합니다."],
        ["팀이 먼저 읽는 기록", "평소에도 그렇게 하는 일과 그날만 예외였던 일을 나눕니다. 서로 다르게 기억하는 부분은 표시해 두고, 설문 결과가 있으면 다른 구성원의 답과 대조합니다."],
        ["지원자와 입사자가 읽을 글", "지원자는 어떤 분위기에서 합평하는지 궁금합니다. 입사자에게는 회의 시각, 파일 위치, 최종 확인을 받을 사람의 이름이 필요합니다. 채용 공고와 첫 주 안내서는 따로 씁니다."],
      ],
      why: "‘연필로 그린 밑그림도 좋습니다’는 지원자가 차마 묻지 못한 질문에 답합니다. 나만 덜 끝낸 작업을 가져가는 건 아닐까?",
      extension: ["입사 첫 주 목요일에 받을 안내", "“내일 열 시까지 엘리베이터 옆 벽에 밑그림을 붙이고 그 아래 질문을 하나 적어 주세요. 어디서 막혔는지 설명할 시간은 각자 5분입니다.”", "한 번 잘된 회의가 기억에 오래 남기도 합니다. 공고에 매주 하는 일로 소개하기 전에 최근 입사자에게 지난 몇 주 금요일의 일정을 확인합니다."],
      materials: "직무 설명과 면접 때마다 나오는 질문을 보내주세요. 인터뷰 내용 중 외부에 공개해도 되는 범위도 알려주세요.",
      prompt: "첫 주니어 디자이너를 뽑습니다. 공고에 ‘독립적으로 일한다’고 썼더니 혼자 다 맡는 거냐는 질문을 많이 받습니다. 디자이너 두 명을 인터뷰해 작업을 검토하는 과정을 소개하고 싶습니다.",
    },
  },
  product: {
    en: {
      fit: "The payment screen says “Try again”. The customer’s phone has just buzzed with a message from the bank.",
      scope: [
        ["A walk through the screens", "We follow one task from entry to receipt. We mark where the interface asks a customer to remember something, repeat something or guess whether an action worked."],
        ["Copy for each outcome", "We write the screen, notification and support reply for each state the product can tell apart. If two outcomes look identical to the system, we flag the question for engineering."],
        ["A copy sheet for implementation", "Each line sits beside its trigger, destination and any values supplied by the product. A designer can see the longest version. A developer can see exactly when to display it."],
      ],
      why: "A slow response can look like a declined card. Telling a customer to try again while the first payment is pending could prompt a second attempt. The words have to wait for the same evidence as the customer.",
      extension: ["Two possible follow-ups", "“Payment received. Your order number is 1048.” If the payment has definitively failed and no charge was made, “Your card wasn’t charged. Choose another payment method.”", "Before either line ships, confirm which event distinguishes the outcomes, whether Orders shows pending payments and how long a customer should wait before contacting support."],
      materials: "Share a short recording or screenshots of one complete task, including any error screens. Please hide customer names, contact details and payment information.",
      prompt: "Customers sometimes pay twice when checkout takes a while. We have screenshots of three payment states and the emails sent afterwards. We’d like to review those screens and emails together.",
    },
    ko: {
      fit: "결제창에는 ‘다시 시도해 주세요’가 떴는데, 휴대폰에는 카드 승인 문자가 왔습니다.",
      scope: [
        ["화면을 따라 읽은 기록", "진입 화면부터 영수증까지 한 가지 일을 끝까지 해봅니다. 고객이 기억을 더듬거나, 같은 내용을 다시 쓰거나, 처리가 됐는지 짐작해야 하는 곳을 표시합니다."],
        ["처리 결과에 따른 문구", "제품이 구분할 수 있는 상태마다 화면과 알림, 상담 답변을 씁니다. 결과가 다른데 시스템에서는 똑같이 보인다면 개발팀에 확인할 질문으로 남깁니다."],
        ["화면에 옮길 문안표", "문장 옆에 노출 조건과 버튼을 누른 뒤의 목적지, 주문 번호처럼 매번 바뀌는 값을 붙입니다. 디자이너는 가장 긴 문장을, 개발자는 각 문장이 뜨는 조건을 확인할 수 있습니다."],
      ],
      why: "응답이 늦는 상황과 카드가 거절된 상황은 고객 눈에 비슷해 보입니다. 첫 결제의 결과가 나오기도 전에 다시 시도하라고 쓰면 두 번 결제할 수 있습니다.",
      extension: ["결과가 확인된 뒤의 두 문장", "“결제가 끝났습니다. 주문 번호는 1048번입니다.” 반대로 결제가 실패했고 청구되지 않은 사실까지 확인됐다면 “결제된 금액은 없습니다. 다른 결제 수단을 선택해 주세요.”", "어떤 신호로 두 상태를 구별하는지, 확인 중인 결제도 주문 내역에 뜨는지, 얼마나 기다린 뒤에 고객센터에 문의해야 하는지 먼저 확인합니다."],
      materials: "개인정보와 결제 정보를 가린 화면 녹화나 캡처를 보내주세요. 오류 화면이 있다면 그 앞뒤 화면도 한 장씩 있으면 좋습니다.",
      prompt: "결제가 오래 걸릴 때 두 번 결제하는 분들이 있습니다. 결제 상태 세 가지를 캡처해 두었고, 이후에 발송되는 메일도 있습니다. 화면과 메일 문구를 함께 검토하고 싶습니다.",
    },
  },
};

export function caseCopy(id: string) { return cases[id as keyof typeof cases]; }
export function serviceCopy(id: string) { return guides[id as keyof typeof guides]; }

export const sections = {
  work: { en: ["Work","Our clients asked to stay anonymous. Each entry opens with the work and its reported outcome. The writing samples that follow are original exercises for this site."], ko: ["작업 사례","고객 요청에 따라 브랜드명은 공개하지 않습니다. 각 글 앞부분에 맡은 일과 성과를 적었습니다. 이어지는 예시는 이 사이트를 위해 새로 쓴 원고입니다."] },
  services: { en: ["Services","A shop opening its second location, a studio hiring its first junior and a team untangling checkout copy. Here’s how we’d approach each brief."], ko: ["서비스","두 번째 매장을 여는 가게, 첫 신입을 뽑는 스튜디오, 결제 화면을 고치는 제품 팀. 세 곳의 의뢰를 예로 들어 어떤 일을 맡길 수 있는지 풀었습니다."] },
  journal: { en: ["Journal","Essays and working notes on words that have to fit somewhere, sometimes in the space of a single button."], ko: ["저널","문장에는 저마다 들어갈 자리가 있습니다. 때로는 버튼 한 칸입니다. 글을 쓰고 고치다가 오래 붙들게 되는 문제들을 기록합니다."] },
  studio: { en: ["Studio","SALT-H is a writing studio based in Seoul. We work with founders and the people who write for their customers, from the product team to the shop floor."], ko: ["스튜디오","SALT-H는 서울에서 브랜드의 글을 씁니다. 창업자와 제품 기획자, 매일 손님을 만나는 직원에게 이야기를 듣습니다."] },
};
export const projectPaths = work.map(item => "/work/" + item.id);
export const servicePaths = services.map(item => "/services/" + item.id);
