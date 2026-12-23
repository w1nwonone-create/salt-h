import { Link } from "react-router-dom";
import type { Language } from "../App";
import { services, work } from "../content";
import { caseCopy, projectPaths, serviceCopy, servicePaths, sections } from "../editorial";
import { notes, questions } from "../journal";
import { Arrow } from "../shared/Header";

type Props = { lang: Language };
type Item = Props & { index: number };
type Section = keyof typeof sections;
const journalPaths = notes.map(note => "/journal/" + note.id);

function IndexTitle({ id, lang }: Props & { id: Section }) {
  const [name,lead] = sections[id][lang];
  return <><h1>{name}</h1><p>{lead}</p></>;
}
function To({ path, text }: {path:string; text:string}) {
  return <Link className="line" to={path}>{text}<Arrow/></Link>;
}
function Back({ id, lang }: Props & { id: Section }) {
  return <Link to={"/"+id} className="line"><Arrow direction="left"/>{sections[id][lang][0]}</Link>;
}
function Next({ path, title, label }: {path:string; title:string; label:string}) {
  return <section><p className="label">{label}</p><To path={path} text={title}/></section>;
}

function WorkIndex({ lang }: Props) {
  return <>
    <IndexTitle id="work" lang={lang}/>
    {work.map((item,i)=><section key={item.id}>
      <h2><Link to={projectPaths[i]}>{item[lang].name} <Arrow/></Link></h2>
      <p><b>{item[lang].metric}</b> &nbsp;{item[lang].caption}</p>
      <To path={projectPaths[i]} text={caseCopy(item.id)[lang].title}/>
    </section>)}
  </>;
}

function CasePage({ lang, index }: Item) {
  const ko = lang==="ko";
  const item = work[index];
  const project = item[lang];
  const data = caseCopy(item.id);
  const study = data[lang];
  const note = notes.find(post => post.id === data.note)!;
  const service = services.find(s => s.id === data.service)!;
  const next = (index+1)%work.length;
  return <>
    <Back id="work" lang={lang}/>
    <h1>{project.name}</h1>
    <p><strong>{project.metric}</strong> &nbsp;{project.caption}</p>
    <p>{project.detail}</p>
    <section>
      <p className="label">{ko?"이해를 돕기 위해 새로 쓴 가상 원고":"Fictional writing sample"}</p>
      <h2>{study.title}</h2><p>{study.intro}</p>
      {study.copy.map(([title,example,reason])=><div key={title}><h3>{title}</h3><p><b>“{example}”</b></p><p>{reason}</p></div>)}
    </section>
    <section><h2>{study.margin[0]}</h2><p>{study.margin[1]}</p></section>
    <Next label={ko?"관련 글":"Related reading"} path={"/journal/"+note.id} title={note[lang].title}/>
    <section><To path={"/services/"+service.id} text={service[lang].name}/>
      <To path={"/contact?project="+item.id} text={ko?"이 유형으로 문의하기":"Discuss a similar project"}/></section>
    <Next path={projectPaths[next]} title={work[next][lang].name} label={ko?"다음 작업":"Next project"}/>
  </>;
}

function ServiceIndex({ lang }: Props) {
  return <>
    <IndexTitle id="services" lang={lang}/>
    {services.map((item,i)=><section key={item.id}>
      <h2><Link to={servicePaths[i]}>{item[lang].name} <Arrow/></Link></h2>
      <p>{serviceCopy(item.id)[lang].fit}</p><To path={servicePaths[i]} text={lang==="ko"?"작업 범위와 예시 보기":"See scope and sample"}/>
    </section>)}
  </>;
}

function ServicePage({ index, lang }: Item) {
  const ko = lang === "ko";
  const service = services[index];
  const copy = service[lang];
  const guide = serviceCopy(service.id)[lang];
  const next = (index+1)%services.length;
  const reading = notes.filter(post => post.service === service.id);
  return <>
    <Back id="services" lang={lang}/>
    <h1>{copy.name}</h1><p>{guide.fit}</p><p>{copy.detail}</p>
    <section><h2>{ko?"함께 정할 작업 범위":"Possible deliverables"}</h2>
      {guide.scope.map(([title,detail])=><div key={title}><h3>{title}</h3><p>{detail}</p></div>)}
    </section>
    <section>
      <p className="label">{ko?"가상 예시":"Illustrative edit"} &nbsp;/&nbsp; {copy.context}</p>
      <p><del>{copy.before}</del></p><p><b>{copy.after}</b></p><p>{guide.why}</p>
    </section>
    <section><h2>{guide.extension[0]}</h2><p><b>{guide.extension[1]}</b></p><p>{guide.extension[2]}</p></section>
    <section>
      <h2>{ko?"첫 메일에 담을 내용":"Your first email"}</h2><p>{guide.materials}</p>
      <h3>{ko?"문의 예시":"Sample enquiry"}</h3>
      <p>“{guide.prompt}”</p>
      <To path={"/contact?project="+service.id} text={ko?"문의 초안 작성":"Prepare a brief"}/>
    </section>
    <section><p className="label">{ko?"관련 글":"Related reading"}</p>
      {reading.map(post=><To key={post.id} path={"/journal/"+post.id} text={post[lang].title}/>)}
    </section>
    <Next path={servicePaths[next]} title={services[next][lang].name} label={ko?"다음 서비스":"Next service"}/>
  </>;
}

function JournalIndex({lang}:Props) {
  return <><IndexTitle id="journal" lang={lang}/>
    {notes.map((post,i)=><section key={post.id}>
      <p className="label">{services.find(s=>s.id===post.service)![lang].name}</p>
      <h2><Link to={journalPaths[i]}>{post[lang].title} <Arrow/></Link></h2><p>{post[lang].lead}</p>
    </section>)}
  </>;
}

function Essay({ index, lang }: Item) {
  const ko = lang==="ko";
  const post = notes[index];
  const story = post[lang];
  const next = (index+1)%notes.length;
  return <>
    <Back id="journal" lang={lang}/>
    <h1>{story.title}</h1><p>{story.lead}</p>
    {story.text.map(([title,...body])=><section key={title}><h2>{title}</h2>
      {body.map((paragraph,i)=><p key={i} style={{whiteSpace:"pre-line"}}>{paragraph}</p>)}
    </section>)}
    <To path={"/services/"+post.service} text={ko?"관련 서비스 살펴보기":"Explore the related service"}/>
    <Next path={journalPaths[next]} title={notes[next][lang].title} label={ko?"다음 글":"Next essay"}/>
  </>;
}

function Studio({ lang }: Props) {
  const ko = lang==="ko";
  return <>
    <IndexTitle id="studio" lang={lang}/>
    <section><h2>{ko?"상자가 찌그러져 도착한 날":"About that dented box"}</h2>
      <p>{ko?"첫 화면에 쓴 상자 이야기를 조금 더 해 볼까요. 선물용으로 주문한 컵이 도착했습니다. 다행히 컵은 멀쩡한데 상자 모서리가 푹 꺼져 있습니다. 내일 아침에 만날 사람에게 줄 선물입니다.":"Take the box on our homepage. There’s a cup inside. It’s intact, but one corner of the box has caved in. The person who ordered it is giving it to a friend tomorrow morning."}</p>
      <p>{ko?"‘제품에 이상이 없을 경우 교환이 어렵습니다.’ 이 문장에 ‘고객님’을 넣을지, ‘죄송하지만’을 붙일지 오래 고민할 수 있습니다. 그러다 매장에 전화 한 통을 해 봅니다. 빈 상자가 남아 있나요? 오늘 몇 시까지 찾으러 갈 수 있나요?":"We could spend an afternoon trying to soften “We can only exchange damaged products.” We’d sooner call the shop. Are there spare boxes? How late can someone pick one up today?"}</p>
      <p>{ko?"매장에 여분이 있고 저녁 여덟 시까지 맡아 줄 수 있다면 이렇게 답할 수 있습니다. ‘선물하실 건데 상자가 찌그러져서 난감하셨겠어요. 오늘 저녁 여덟 시까지 매장에 오실 수 있을까요? 새 상자를 하나 빼 두겠습니다.’":"If the shop has a spare and can keep it until eight, the reply could read, “I’m sorry the box arrived crushed, especially as it’s a gift. Could you get to the shop by eight tonight? I’ll put a fresh one aside for you.”"}</p>
      <p>{ko?"이 가상의 가게에서 글을 맡는다면, 마지막으로 직원이 볼 메모를 하나 더 쓰겠습니다. ‘답장을 보내기 전에 상자를 빼 두고 손님 이름을 붙여 주세요.’":"There’s one more line we’d write for this imaginary shop. It goes behind the counter. “Before you send the reply, put the customer’s name on the box.”"}</p>
      <To path="/work" text={ko?"작업 사례":"See the work"}/>
    </section>
    <section id="process" tabIndex={-1}><h2>{ko?"검토할 때 남겨 주실 말":"Reading a draft together"}</h2>
      <p>{ko?"‘조금 더 따뜻하게’라는 의견을 받으면 어느 대목이 차갑게 들렸는지 되묻습니다. ‘첫 줄부터 교환이 안 된다고 해서 손님이 무안할 것 같아요’라고 알려 주시면 첫 줄부터 다시 쓸 수 있습니다.": "When a comment says “a little warmer”, we’ll ask where the chill set in. “The first line refuses an exchange before the customer has asked for one” tells us exactly where to start the rewrite."}</p>
      <p>{ko?"또 하나, 맞는 말인데 평소에는 절대 그렇게 말하지 않을 것 같은 대목에 표시해 주세요. 옆에 평소 쓰시는 말을 한 줄만 적어 주시면 다음 원고를 쓸 때도 참고하겠습니다.":"Mark any sentence that’s accurate but sounds strange in your mouth. A few words in the margin about how you’d say it over the counter will help with the next draft too."}</p>
      <To path="/#process" text={ko?"전체 진행 과정":"Project stages"}/>
    </section>
    <section id="faq" tabIndex={-1}><h2>{ko?"자주 묻는 질문":"Before we begin"}</h2>
      {questions.map((q,i)=><div key={i}><h3>{q[lang][0]}</h3><p>{q[lang][1]}</p></div>)}
    </section>
    <Next path="/contact" title={ko?"프로젝트 문의":"Start a project"} label={ko?"연락하기":"Contact"}/>
  </>;
}
export function Missing({ lang }: Props) {
  return <div className="wrap subpage missing"><h1>{lang==="ko"?"페이지를 찾을 수 없습니다.":"Page not found."}</h1><To path="/" text={lang==="ko"?"홈으로":"Back home"}/></div>;
}

export function collection(lang: Language) {
  const index = (id:Section, element: JSX.Element) => ({ path:"/"+id,title:sections[id][lang][0],desc:sections[id][lang][1],element });
  return [
    index("work",<WorkIndex lang={lang}/>),
    ...work.map((item,i)=>({path:projectPaths[i],title:item[lang].name,desc:item[lang].detail,element:<CasePage key={item.id} index={i} lang={lang}/>})),
    index("services",<ServiceIndex lang={lang}/>),
    ...services.map((item,i)=>({path:servicePaths[i],title:item[lang].name,desc:item[lang].detail,element:<ServicePage index={i} lang={lang}/>})),
    index("journal",<JournalIndex lang={lang}/>),
    ...notes.map((item,i)=>({path:journalPaths[i],title:item[lang].title,desc:item[lang].lead,element:<Essay index={i} lang={lang}/>})),
    index("studio",<Studio lang={lang}/>),
  ];
}
