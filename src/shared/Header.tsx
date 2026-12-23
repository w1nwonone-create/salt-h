import { dies, letters } from "../art/letterpress";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Language } from "../App";

export function Arrow({ direction = "up-right" }: { direction?: "up-right" | "right" | "left" | "up" | "down" }) {
  return <svg className={"arrow " + direction} aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.55">
    <path d="M2 12h19m-8-8 8 8-8 8" />
  </svg>;
}

export function Brand() {
  return <svg className="brand" role="img" aria-label="SALT-H" viewBox="0 0 3520 700" fill="currentColor">
    {letters.map((key,i) => <path key={key} transform={"translate(" + [304,943,1570,2107,3214][i] + " 350)"} fillRule="evenodd" d={dies[key]}/>)}
    <path d="M2415 253H2855V441H2415Z"/>
  </svg>;
}

function SeoulTime({ lang }: { lang: Language }) {
  const time = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const [now, setNow] = useState(time);
  useEffect(() => {
    const clock = window.setInterval(() => setNow(time()), 15000);
    return () => window.clearInterval(clock);
  }, []);
  return <span className="place">{lang === "ko" ? "서울" : "Seoul"} &nbsp;{now} KST</span>;
}

type Props = { lang: Language; choose: (lang: Language) => void; contact: boolean };
export function Header({ lang, choose, contact }: Props) {
  const ko = lang === "ko";
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const { key } = useLocation();
  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 36);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest("header")) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  const items = [["work", ko ? "작업 사례" : "Work"], ["services", ko ? "서비스" : "Services"], ["process", ko ? "진행 과정" : "Process"]];

  return <header className={(solid || open || contact ? "solid " : "") + (open ? "expanded" : "")}
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (open && event.key === "Escape") { setOpen(false); menu.current?.focus(); }
    }}>
    <div className="bar wrap">
      <div className="identity"><Link className="home" to="/#top" aria-label={ko ? "SALT-H 홈" : "SALT-H home"} onClick={() => { setOpen(false); if (window.location.hash === "#top") window.scrollTo({ top: 0 }); }}><Brand /></Link><SeoulTime lang={lang}/></div>
      <div className="tools">
        <div className="languages" role="group" aria-label={ko ? "언어" : "Language"}>
          {(["en", "ko"] as const).map(code => <button key={code} lang={code} aria-pressed={lang === code}
            aria-label={code === "en" ? "English" : "한국어"} onClick={() => choose(code)}>{code.toUpperCase()}</button>)}
        </div>
        {contact ? <Link className="contact-link" to="/"><Arrow direction="left" />{ko ? "홈" : "Home"}</Link>
          : <Link className="contact-link" to="/contact">{ko ? "프로젝트 문의" : "Contact"}<Arrow /></Link>}
        <button ref={menu} className="menu" aria-label={open ? (ko ? "닫기" : "Close menu") : (ko ? "메뉴" : "Open menu")}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}><span/><span/></button>
      </div>
      <nav id="navigation" aria-label={ko ? "주 메뉴" : "Main"}>
        {items.map(([id, label]) => <Link key={id} to={"/#" + id}
          onClick={() => {
            setOpen(false);
            if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView();
          }}>{label}</Link>)}
      </nav>
    </div>
  </header>;
}
