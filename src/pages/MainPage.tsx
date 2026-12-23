import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Language } from "../App";
import { services, steps, work } from "../content";
import { Arrow } from "../shared/Header";

type Props = { lang: Language };
const number = (i: number) => String(i + 1).padStart(2, "0");

function Hero({ lang, select }: Props & { select: (i: number) => void }) {
  const ko = lang === "ko";
  const [slide, setSlide] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = services[slide][lang];
  const move = (delta: number) => setSlide(i => (i + delta + services.length) % services.length);

  return <section className="hero" aria-label={ko ? "스튜디오 소개" : "Studio introduction"}
    onTouchStart={event => {
      const point = event.touches[0];
      start.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
    }}
    onTouchEnd={event => {
      if (!start.current) return;
      const x = event.changedTouches[0].clientX - start.current.x;
      const y = event.changedTouches[0].clientY - start.current.y;
      if (Math.abs(x) > Math.max(54, Math.abs(y) * 1.6)) move(x > 0 ? -1 : 1);
      start.current = null;
    }}
    onTouchCancel={() => { start.current = null; }}
    onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
    <div className="landscape" aria-hidden="true">
      {services.map(({ image }, i) => <img key={image} alt="" src={"/" + image + ".webp"}
        className={i === slide ? "visible" : ""} decoding="async" loading={i ? "lazy" : "eager"} />)}
    </div>
    <div className="wrap hero-inner">
      <div className="intro">
        <p className="label dash">{ko ? "브랜드 언어 스튜디오" : "Brand language studio"}</p>
        <div aria-live="polite" aria-atomic="true">
          <div key={slide} className="reveal">
            <h1>{current.title[0]}<br/><em>{current.title[1]}</em></h1>
            <p className="lead">{current.lead}</p>
          </div>
        </div>
        <a href="#work" className="pill fill">{ko ? "작업 사례 보기" : "Explore work"}<Arrow direction="down"/></a>
      </div>
      <div className="hero-bottom">
        <div className="controls">
          <button className="circle" onClick={() => move(-1)} aria-label={ko ? "이전 장면" : "Previous slide"}><Arrow direction="left"/></button>
          <button className="circle" onClick={() => move(1)} aria-label={ko ? "다음 장면" : "Next slide"}><Arrow direction="right"/></button>
          <span className="counter">{number(slide)}<span className="track"><i style={{ transform: "translateX(" + slide * 100 + "%)" }}/></span>03</span>
        </div>
        <a className="focus-link" onClick={() => select(slide)} href="#services">{current.name}<Arrow direction="down"/></a>
      </div>
    </div>
  </section>;
}

function Work({ lang }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const ko = lang === "ko";
  return <section id="work" tabIndex={-1} className="wrap section">
    <div className="heading">
      <h2>{ko ? "주요 작업" : <>Selected <em>work</em></>}</h2>
      <p>{ko ? "고객 요청에 따라 모두 익명으로 소개합니다." : "Client names withheld by request."}</p>
    </div>
    {work.map((item, i) => {
      const { name, metric, caption, detail } = item[lang];
      const active = open === item.id;
      return <article key={item.id}>
        <h3>
          <button className="case" aria-expanded={active} aria-controls={item.id} onClick={() => setOpen(active ? null : item.id)}>
            <span className="index">{number(i)}</span><span>{name}</span>
            <span className="result"><strong>{metric}</strong><small>{caption}</small></span>
            <span className="plus" aria-hidden="true"/>
          </button>
        </h3>
        <div hidden={!active} className="detail reveal" id={item.id}>
          <p>{detail}</p>
          <Link className="line" to={"/contact?project=" + item.id}>{ko ? "이 유형으로 문의하기" : "Discuss a similar project"}<Arrow/></Link>
        </div>
      </article>;
    })}
  </section>;
}

function Services({ lang, selected, setSelected }: Props & { selected: number; setSelected: (i: number) => void }) {
  const ko = lang === "ko";
  return <section id="services" tabIndex={-1} className="services">
    <div className="wrap section split">
      <div className="plate" aria-hidden="true"><img className="reveal" key={selected} src={"/" + services[selected].image + ".webp"} alt="" loading="lazy" /></div>
      <div>
        <h2>{ko ? "서비스" : <>What we <em>do</em></>}</h2>
        {services.map((service, i) => <article key={service.id}>
          <h3><button className="service" onClick={() => setSelected(i)} aria-expanded={selected === i} aria-disabled={selected === i} aria-controls={service.id}>
            <span className="index">{number(i)}</span>{service[lang].name}<span className="plus" aria-hidden="true"/>
          </button></h3>
          <div hidden={selected !== i} id={service.id} className="reveal">
            <p>{service[lang].detail}</p>
            <Link className="line" to={"/contact?project=" + service.id}>{ko ? "서비스 문의" : "Enquire about this service"}<Arrow/></Link>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function MainPage({ lang }: Props) {
  const [selected, setSelected] = useState(0);
  const ko = lang === "ko";
  return <>
    <Hero lang={lang} select={setSelected}/>
    <Work lang={lang}/>
    <Services lang={lang} selected={selected} setSelected={setSelected}/>
    <section id="process" tabIndex={-1} className="wrap section">
      <h2>{ko ? "진행 과정" : <>Our <em>process</em></>}</h2>
      <ol>{steps.map((step, i) => <li key={step.en[0]}>
        <span className="index">{number(i)}</span>
        <h3>{step[lang][0]}</h3>
        <p>{step[lang][1]}</p>
      </li>)}</ol>
    </section>
    <section className="closing">
      <div className="wrap section">
        <h2>{ko ? "어떤 이야기를 전하고 싶으세요?" : <>What’s <em>your</em> story?</>}</h2>
        <Link className="pill fill" to="/contact">{ko ? "프로젝트 문의" : "Start a project"}<Arrow/></Link>
      </div>
    </section>
  </>;
}
