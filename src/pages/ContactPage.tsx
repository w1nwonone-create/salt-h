import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Language } from "../App";
import { email, services, work } from "../content";
import { serviceCopy } from "../editorial";
import { Arrow } from "../shared/Header";

const options = [...services, ...work];

export function ContactPage({ lang }: { lang: Language }) {
  const ko = lang === "ko";
  const [params] = useSearchParams();
  const [project, setProject] = useState(params.get("project") || "");
  const [name, setName] = useState("");
  const [reply, setReply] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState<"compose" | "copied" | "manual" | "long" | null>(null);

  const type = options.find(item => item.id === project)?.[lang].name;
  const brief = services.some(service => service.id === project)
    ? serviceCopy(project)[lang].prompt
    : ko ? "다음 달에 온라인 숍을 엽니다. 공방에서 손님께 설명하던 내용을 상품 열 개의 소개 글로 옮기고 싶어요." : "We’re opening an online shop next month. Could you turn the way we talk to customers in the workshop into ten product descriptions?";
  const subject = "[SALT-H] " + (ko ? "프로젝트 문의" : "Project enquiry") + (name.trim() ? " — " + name.trim() : "");
  const body = [
    name.trim(),
    reply.trim(),
    type && (ko ? "프로젝트 유형: " : "Project: ") + type,
    budget.trim() && (ko ? "예산: " : "Budget: ") + budget.trim(),
  ].filter(Boolean).join("\r\n") + "\r\n\r\n" + message.trim().replace(/\r?\n/g, "\r\n");
  const draft = [subject, body.trim()].join("\n\n");
  const status = {
    compose: ko ? "메일 앱에서 내용을 확인하고 전송해 주세요. 앱이 열리지 않으면 문의 내용을 복사해 주세요." : "Review and send in your mail app. If it didn’t open, use “Copy enquiry”.",
    copied: ko ? "문의 내용을 복사했어요. 메일에 붙여 넣고 위 주소로 보내주세요." : "Enquiry copied. Paste it into an email and send it to the studio address.",
    manual: ko ? "아래 내용을 직접 복사해 주세요." : "Select and copy the draft below.",
    long: ko ? "긴 문의는 아래 내용을 복사해 직접 메일로 보내주세요." : "This draft is too long for a mail link. Copy the text below into an email.",
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setNotice("copied");
    } catch {
      setNotice("manual");
    }
  }

  return <section className="wrap contact reveal">
    <div>
      <p className="label">{ko ? "프로젝트 문의" : "Contact"}</p>
      <h1>{ko ? "어디에 쓸 글인가요?" : "Write to us."}</h1>
      <p>{ko ? "쓰다 만 원고 한 단락도 좋습니다. 어디에 실을지, 누가 읽을지 함께 알려주세요. 메일을 받으면 영업일 기준 2~3일 안에 답변드립니다." : "A half-written paragraph is welcome. Tell us where it will appear and who’ll read it. We reply within two to three business days of receiving your email."}</p>
      <a className="line" href={"mailto:" + email}>{email}<Arrow/></a>
    </div>
    <form onChange={() => setNotice(null)} onSubmit={event => {
      event.preventDefault();
      const url = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (url.length > 1900) { setNotice("long"); return; }
      setNotice("compose");
      window.location.href = url;
    }}>
      <label>{ko ? "이름 또는 회사명" : "Name or company"}
        <input autoComplete="name" required maxLength={100} pattern=".*\S.*" value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label>{ko ? "답변받을 이메일" : "Email"}
        <input autoComplete="email" required type="email" value={reply} onChange={event => setReply(event.target.value)} />
      </label>
      <label>{ko ? "프로젝트 유형" : "Project type"}
        <select value={project} onChange={event => setProject(event.target.value)}>
          <option value="">{ko ? "기타 / 아직 미정" : "Other / not sure yet"}</option>
          {options.map(item => <option key={item.id} value={item.id}>{item[lang].name}</option>)}
        </select>
      </label>
      <label>{ko ? "예산 (선택)" : "Budget (optional)"}
        <input placeholder={ko ? "원화 또는 달러" : "USD or KRW"} maxLength={100} value={budget} onChange={event => setBudget(event.target.value)}/>
      </label>
      <label className="wide">{ko ? "어떤 도움이 필요하신가요?" : "What can we help with?"}
        <textarea required rows={5} value={message} onChange={event => {
          event.target.setCustomValidity(event.target.value.trim() ? "" : (ko ? "내용을 입력해 주세요." : "Please describe the project."));
          setMessage(event.target.value);
        }} placeholder={(ko ? "예시 · " : "Example · ") + brief}/>
      </label>
      <div className="wide actions">
        <button className="ink" type="submit">{ko ? "메일 앱에서 열기" : "Open email draft"}<Arrow/></button>
        <button className="line" type="button" onClick={copy}>{ko ? "문의 내용 복사" : "Copy enquiry"}</button>
      </div>
      <p className="wide" role="status">{notice ? status[notice] : ko ? "메일 앱에서 전송을 완료해 주세요. 메일 앱이 없다면 문의 내용을 복사해 직접 보내실 수 있습니다." : "Send the draft from your email app, or copy it to send from webmail."}</p>
      {(notice === "manual" || notice === "long") && <textarea className="wide" rows={7} aria-label={ko ? "문의 초안" : "Email draft"} value={draft} readOnly onFocus={event => event.target.select()}/>}
    </form>
  </section>;
}
