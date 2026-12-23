import { Link } from "react-router-dom";
import type { Language } from "../App";
import { services, steps, work } from "../content";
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
      <To path={projectPaths[i]} text={caseCopy(item.id)[lang].question}/>
    </section>)}
  </>;
}

function CasePage({ lang, index }: Item) {
  const ko = lang==="ko";
  const item = work[index];
  const project = item[lang];
  const data = caseCopy(item.id);
  const study = data[lang];
  const service = services.find(s => s.id === data.service)!;
  const next = (index+1)%work.length;
  return <>
    <Back id="work" lang={lang}/>
    <h1>{project.name}</h1>
    <p><strong>{project.metric}</strong> &nbsp;{project.caption}</p>
    <p>{project.detail}</p>
    <section><h2>{study.question}</h2><p>{study.method}</p></section>
    <section>
      <p className="label">{ko?"설명용 가상 예시":"Illustrative example"}</p>
      <h2>{study.exercise}</h2>
      {study.options.map(([title,example,reason])=><div key={title}><h3>{title}</h3><p><b>“{example}”</b></p><p>{reason}</p></div>)}
    </section>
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
  const note = notes.find(post=>post.service===service.id)!;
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
    <section>
      <h2>{ko?"첫 상담 전에":"What to bring"}</h2><p>{guide.materials}</p>
      <To path={"/contact?project="+service.id} text={ko?"문의 초안 작성":"Prepare a brief"}/>
    </section>
    <Next label={ko?"관련 글":"Related reading"} path={"/journal/"+note.id} title={note[lang].title}/>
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
    {story.text.map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
    <section><h2>{ko?"직접 써 보기":"Try it on your copy"}</h2><p>{story.test}</p>
      <To path={"/services/"+post.service} text={ko?"관련 서비스 살펴보기":"Explore the related service"}/>
    </section>
    <Next path={journalPaths[next]} title={notes[next][lang].title} label={ko?"다음 글":"Next essay"}/>
  </>;
}

function Studio({ lang }: Props) {
  const ko = lang==="ko";
  return <>
    <IndexTitle id="studio" lang={lang}/>
    <section><h2>{ko?"우리가 먼저 읽는 것":"Where we start"}</h2>
      <p>{ko?"홈페이지의 첫 문장과 어제 보낸 고객 답변을 나란히 놓습니다. 한쪽에서는 ‘언제든 도와드리겠습니다’라고 말하고, 다른 쪽에서는 ‘해당 부서에 문의 바랍니다’라고 쓰고 있지는 않은지 살핍니다.":"We put the first line of a homepage next to yesterday’s customer reply. One might say “We’re here whenever you need us.” The other might say “Please contact the relevant department.”"}</p>
      <p>{ko?"어느 쪽을 고쳐야 할지는 현장에서 일하는 사람이 압니다. 고객의 말을 듣고 답을 찾는 과정을 기록해, 다음 사람이 비슷한 상황에서 꺼내 쓸 수 있는 문장과 기준을 남깁니다.":"The person handling the request knows what the company can offer. We follow the question to that person, document the answer and turn it into language the next colleague can use."}</p>
      <To path="/work" text={ko?"작업 사례":"See the work"}/>
    </section>
    <section id="process" tabIndex={-1}><h2>{ko?"진행 과정":"Process"}</h2>
      {steps.map((step,i)=><div key={i}><h3>{i+1}. {step[lang][0]}</h3><p>{step[lang][1]}</p></div>)}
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
