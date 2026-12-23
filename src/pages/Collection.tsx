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
    {story.text.map(([title,...body])=>{
      const paragraphs = body.map((paragraph,i)=><p key={i} style={{whiteSpace:"pre-line"}}>{paragraph}</p>);
      return title === null
        ? <div key="opening">{paragraphs}</div>
        : <section key={title}><h2>{title}</h2>{paragraphs}</section>;
    })}
    <To path={"/services/"+post.service} text={ko?"관련 서비스 살펴보기":"Explore the related service"}/>
    <Next path={journalPaths[next]} title={notes[next][lang].title} label={ko?"다음 글":"Next essay"}/>
  </>;
}

function Studio({ lang }: Props) {
  const ko = lang==="ko";
  return <>
    <IndexTitle id="studio" lang={lang}/>
    <section><h2>{ko?"상자가 찌그러져 도착한 날":"About that dented box"}</h2>
      <p>{ko?"홈페이지에 나온 가상의 컵 가게로 이런 문의가 왔습니다. ‘컵은 괜찮은데 상자 모서리가 찌그러졌어요. 내일 아침에 선물할 거라서요. 상자만 따로 살 수 있나요?’":"An email to the imaginary shop on our homepage reads, “The cup is fine but one corner of the box is crushed. It’s a gift for tomorrow morning. Could I buy just the box?”"}</p>
      <p>{ko?"기존 답변에는 ‘제품에 이상이 없을 경우 교환이 어렵습니다’라고 적혀 있습니다. 매장에 전화해서 물어봅니다. ‘그 컵에 맞는 상자 하나 빼 둘 수 있어요? 오늘 몇 시까지요? 비용은요?’":"The standard reply says “We can only exchange damaged products.” We’d call the shop. Do they have a spare box in the right size? How late can someone pick it up? What would it cost?"}</p>
      <p>{ko?"매장에서 오늘 새 상자를 무료로 드릴 수 있다고 합니다. 손님께 보낼 답장을 고쳤습니다.":"The shop can supply a box free of charge today. Here’s the revised reply."}</p>
      <p>{ko?"“포장 상자가 찌그러져서 죄송합니다. 오늘 저녁 8시까지 매장에 들르실 수 있으세요? 새 상자를 준비해 두겠습니다. 따로 결제하실 필요는 없어요.”":"“I’m sorry the box arrived crushed. Could you get to the shop by eight tonight? I’ll put a fresh one aside for you. There’s no charge.”"}</p>
      <To path="/work" text={ko?"작업 사례":"See the work"}/>
    </section>
    <section id="process" tabIndex={-1}><h2>{ko?"초안에 의견을 주실 때":"Reading a draft together"}</h2>
      <p>{ko?"‘저희는 이럴 때 상자에 다시 포장까지 해 드려요.’ 초안을 읽다가 이런 생각이 드시면 해당 문장 옆에 적어 주세요. 손님이 오실 때 컵도 가져오시라고 안내할 수 있으니까요.": "“We usually wrap the cup for them, too.” If that occurs to you as you read, put it in the margin. We can let the customer know to bring the cup along."}</p>
      <p>{ko?"입에 잘 안 붙는 표현이 있다면 평소 손님께 하시는 말로 고쳐 주세요. 다음 원고를 쓸 때도 참고하겠습니다.":"If you trip over a phrase when you read it aloud, tell us how you’d say it at the counter. We’ll use your wording in the next draft."}</p>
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
