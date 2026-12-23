import type { Language } from "../App";
import { email } from "../content";
import { Arrow, Brand } from "./Header";

export function Footer({ lang }: { lang: Language }) {
  const ko = lang === "ko";
  return <footer>
    <div className="wrap foot">
      <a href="#top" aria-label={ko ? "맨 위로" : "Back to top"}><Brand /></a>
      <span>{ko ? "서울 · 원격 협업 가능" : "Seoul, KR · Available remotely"}</span>
      <a className="line" href={"mailto:" + email}>{email}</a>
      <span>© 2025–{new Date().getFullYear()} SALT-H</span>
      <a className="circle" href="#top" aria-label={ko ? "맨 위로" : "Back to top"}><Arrow direction="up" /></a>
    </div>
  </footer>;
}
