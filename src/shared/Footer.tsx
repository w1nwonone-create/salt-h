import { Link, useLocation } from "react-router-dom";
import type { Language } from "../App";
import { email } from "../content";
import { Arrow, Brand } from "./Header";

export function Footer({ lang }: { lang: Language }) {
  const { pathname, search } = useLocation();
  const ko = lang === "ko";
  return <footer>
    <div className="wrap foot">
      <Link to="/#top" aria-label={ko ? "SALT-H 홈" : "SALT-H home"}><Brand /></Link>
      <span>{ko ? "서울 · 원격 협업 가능" : "Seoul, KR · Available remotely"}</span>
      <a className="line" href={"mailto:" + email}>{email}</a>
      <span>© 2025–{new Date().getFullYear()} SALT-H</span>
      <Link className="circle" to={pathname + search + "#top"} aria-label={ko ? "맨 위로" : "Back to top"}><Arrow direction="up" /></Link>
    </div>
  </footer>;
}
