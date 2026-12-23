import { useLayoutEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { MainPage } from "./pages/MainPage";
import { ContactPage } from "./pages/ContactPage";
import { Header } from "./shared/Header";
import { collection, Missing } from "./pages/Collection";
import { Footer } from "./shared/Footer";

export type Language = "en" | "ko";
const preference = "salt-h.language";

function initialLanguage(): Language {
  try {
    return localStorage.getItem(preference) === "ko" ? "ko" : "en";
  } catch {
    return "en";
  }
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const { pathname, hash, key, search } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const pages = collection(lang);
  const current = pages.find(page => page.path === path);
  const journal = current && (path === "/journal" || path.startsWith("/journal/"));
  const missing = !current && path !== "/" && path !== "/contact";
  const contact = pathname.replace(/\/$/, "") === "/contact";
  const ko = lang === "ko";
  const title = current ? current.title + " — SALT-H" : missing ? "404 — SALT-H" : contact
    ? ko ? "프로젝트 문의 — SALT-H" : "Start a project — SALT-H"
    : ko ? "SALT-H — 브랜드 언어 스튜디오" : "SALT-H — Brand Language Studio";
  const desc = current?.desc ?? (contact
    ? ko ? "어디에 실을 글인지, 누가 읽을지 알려주세요. 영업일 기준 2~3일 안에 답변드립니다." : "Tell SALT-H about your brand, team or product and the project you have in mind."
    : ko ? "서울의 브랜드 언어 스튜디오 SALT-H. 회사 소개와 채용 공고, 챗봇 대본, 고객 메일을 씁니다." : "SALT-H is a brand language studio in Seoul. We write brand stories, chatbot dialogue, emails and product copy.");
  const url = "https://salt-h.com" + path;

  function chooseLanguage(next: Language) {
    setLang(next);
    try { localStorage.setItem(preference, next); } catch { /* Private browsing */ }
  }

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);

  return (
    <>
      <Helmet>
        {missing && <meta name="robots" content="noindex" />}
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={url} />
        <meta property="og:locale" content={ko ? "ko_KR" : "en_US"} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
      </Helmet>
      <Link className="skip" to={pathname + search + "#main"}>{ko ? "본문으로 이동" : "Skip to content"}</Link>
      <Header lang={lang} choose={chooseLanguage} contact={contact} />
      <main id="main" tabIndex={-1} className={journal ? "journal-page" : undefined}>
        <Routes>
          <Route path="/contact" element={<ContactPage lang={lang} />} />
          <Route path="/" element={<MainPage lang={lang} />} />
          {pages.map(page => <Route caseSensitive key={page.path} path={page.path} element={<div className="wrap subpage">{page.element}</div>} />)}
          <Route path="*" element={<Missing lang={lang} />} />
        </Routes>
      </main>
      <Footer lang={lang} />
    </>
  );
}
