import { useState } from "react";
import { Link } from "react-router-dom";
import type { Language } from "../App";
import { services, steps, work } from "../content";
import { Arrow } from "../shared/Header";
import { Press } from "../art/Press";
import { Poster } from "../art/Posters";

type Props = { lang: Language };
const number = (i: number) => String(i + 1).padStart(2, "0");

function Hero({ lang }: Props) {
  const ko = lang === "ko";
  return <section className="hero wrap">
    <div className="intro">
      <h1 key={lang}>
        {(ko ? ["브랜드", "언어", "스튜디오"] : ["Brand", "language", "studio"]).map((line, i) =>
          <span key={line}><b>{line}{i === 2 && <i>.</i>}</b>{" "}</span>)}
      </h1>
      <p>{ko ? "챗봇의 첫인사부터 고객이 다시 찾아오게 만드는 메일까지, 브랜드의 목소리로 씁니다." : "From a chatbot’s first reply to the email that brings a customer back, we write in your brand’s voice."}</p>
    </div>
    <Press lang={lang}/>
    <Link className="jump" to="/#work">
      <span><Arrow direction="down"/></span>{ko ? "작업 사례" : "Selected work"}<sup>05</sup>
    </Link>
  </section>;
}

function Work({ lang }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [print, setPrint] = useState(0);
  const ko = lang === "ko";
  return <section id="work" className="wrap section" tabIndex={-1}>
    <div className="heading">
      <h2>{ko ? "작업 사례" : "Selected work"}</h2>
      <p>{ko ? "고객 요청으로 브랜드명은 공개하지 않습니다." : "Client names withheld by request."}</p>
    </div>
    <Link className="line" to="/work">{ko ? "전체 작업 보기" : "All projects"}<Arrow/></Link>
    <div className="archive">
      <div className="gallery"><Poster key={print} index={print}/></div>
      <div>
        {work.map((item, i) => {
          const { name, metric, caption, detail } = item[lang];
          const active = open === item.id;
          return <article key={item.id}>
            <h3><button className="case" aria-expanded={active} aria-controls={item.id}
              onPointerEnter={e => { if (e.pointerType === "mouse") setPrint(i); }}
              onFocus={() => setPrint(i)}
              onClick={() => { setPrint(i); setOpen(active ? null : item.id); }}>
              <span className="index">{number(i)}</span><span className="name">{name}</span>
              <span className="result">{metric} <small>{caption}</small></span>
              <span className="plus" aria-hidden="true"/>
            </button></h3>
            <div hidden={!active} className="detail reveal" id={item.id}>
              {active && <Poster index={i}/>}
              <p>{detail}</p>
              <Link className="line" to={"/work/" + item.id}>{ko ? "상세 사례 읽기" : "Read case study"}<Arrow/></Link><br/>
              <Link className="line" to={"/contact?project=" + item.id}>{ko ? "이 유형으로 문의하기" : "Discuss a similar project"}<Arrow/></Link>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function Services({ lang }: Props) {
  const [index, setIndex] = useState(0);
  const [revised, setRevised] = useState(true);
  const ko = lang === "ko";
  const selected = services[index];
  const sample = selected[lang];

  return <section id="services" tabIndex={-1}>
    <div className="wrap section">
      <h2>{ko ? "서비스" : "Services"}</h2>
      <div className="edit">
        <div>
          <div className="service-list" role="group" aria-label={ko ? "서비스 선택" : "Choose a service"}>
            {services.map((item, i) => <button className="service" key={item.id} aria-pressed={i === index}
              onClick={() => { setIndex(i); setRevised(true); }}>
              {item[lang].name}<Arrow direction="right"/>
            </button>)}
          </div>
          <p>{sample.detail}</p>
          <Link className="line" to={"/services/" + selected.id}>{ko ? "작업 범위와 예시" : "Scope and sample"}<Arrow/></Link><br/>
          <Link className="line" to={"/contact?project=" + selected.id}>{ko ? "서비스 문의" : "Enquire about this service"}<Arrow/></Link>
        </div>
        <div className="sample">
          <p>{ko ? "가상 예시" : "Writing sample"} &nbsp;/&nbsp; {sample.context}</p>
          <div aria-live="polite"><blockquote key={selected.id + revised + lang} className={revised ? "revision" : "draft"}>
            {revised ? sample.after : sample.before}
          </blockquote></div>
          <div className="swap">
            <button aria-pressed={!revised} onClick={() => setRevised(false)}>{ko ? "초안" : "First draft"}</button>
            <Arrow direction="right"/>
            <button aria-pressed={revised} onClick={() => setRevised(true)}>{ko ? "수정안" : "Our edit"}</button>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

export function MainPage({ lang }: Props) {
  const ko = lang === "ko";
  return <>
    <Hero lang={lang}/>
    <Work lang={lang}/>
    <Services lang={lang}/>
    <section id="process" tabIndex={-1} className="wrap section">
      <h2>{ko ? "진행 과정" : "Process"}</h2>
      <ol>{steps.map((step, i) => <li key={step.en[0]}>
        <span className="index">{number(i)}</span>
        <h3>{step[lang][0]}</h3>
        <p>{step[lang][1]}</p>
      </li>)}</ol>
      <Link className="line" to="/studio#faq">{ko ? "자주 묻는 질문" : "Project FAQ"}<Arrow/></Link>
    </section>
    <Link className="closing" to="/contact">
      <span className="wrap">{ko ? "프로젝트 문의" : "Start a project"}<Arrow/></span>
    </Link>
  </>;
}
