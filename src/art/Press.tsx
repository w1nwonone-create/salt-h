import { useEffect, useRef, useState } from "react";
import { dies, letters, printLetter, rest, type Letter } from "./letterpress";
import type { Language } from "../App";

export function Press({ lang }: { lang: Language }) {
  const ko = lang === "ko";
  const [letter, setLetter] = useState<Letter>("H");
  const [paused, setPaused] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useRef({ angle: 0, x: 0, y: 0, drag: -1, origin: 0, previous: 0, wake: () => {} });
  const reduced = useRef(paused);

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    function sync() {
      if (!preference) return;
      setPaused(preference.matches);
      reduced.current = preference.matches;
      motion.current.wake();
    }
    preference?.addEventListener?.("change", sync);
    return () => preference?.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    if (!el || typeof Path2D === "undefined") return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const shape = new Path2D(dies[letter]);
    const m = motion.current;
    let frame = 0, clock = 0, last = 0, visible = true;
    let turn = m.angle, x = 0, y = 0, scroll = 0;
    const queue = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
    };
    const render = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const still = reduced.current;
      if (!still && m.drag < 0 && now - last < 25) { queue(); return; }
      const dt = Math.min(50, now - last);
      last = now;
      if (!still) clock += dt / 1000;
      const k = still ? 1 : 1 - Math.exp(-dt / (m.drag >= 0 ? 48 : 138));
      turn += (m.angle - turn) * k;
      x += (m.x - x) * k;
      y += (m.y - y) * k;
      scroll += (Math.min(1, window.scrollY / window.innerHeight) - scroll) * k;
      const spread = still ? 0 : scroll;
      const intro = still ? 0 : Math.pow(Math.max(0, 1 - clock / 1.12), 3);
      const wave = still ? 0 : Math.sin(clock * .84);
      printLetter(ctx, shape, {
        yaw: rest.yaw + turn + x * .36 + wave * .088 - intro * .84 + spread * .78,
        pitch: rest.pitch + y * .32 + wave * .04,
        roll: rest.roll + x * .1 + intro * .38 - spread * .6,
        depth: rest.depth - intro * 235 + 132 * spread + wave * 28,
        twist: rest.twist + wave * .094 + .55 * spread + intro * .7,
        gleam: clock * .63 + turn + x,
      }, el.width);
      if (!still) queue();
    };
    const resize = () => {
      const px = Math.max(1, Math.min(1440, Math.round(el.clientWidth * Math.min(2, window.devicePixelRatio))));
      if (el.width !== px) el.width = el.height = px;
      queue();
    };
    const size = new ResizeObserver(resize);
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
    });
    view.observe(el);
    m.wake = queue;
    document.addEventListener("visibilitychange", queue);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", queue);
      m.wake = () => {};
    };
  }, [letter]);

  const m = motion.current;
  function choose(next: Letter) {
    m.angle = m.x = m.y = 0;
    canvas.current?.setAttribute("aria-valuenow", "0");
    setLetter(next);
    m.wake();
  }
  function turn(delta: number) {
    m.angle += delta;
    m.wake();
  }
  function release() {
    m.drag = -1;
    m.x = m.y = 0;
    m.wake();
  }
  const hint = ko ? "드래그로 회전" : "Drag to rotate";
  return <div className="press">
    <div className="model">
      <canvas ref={canvas} width="960" height="960"
        tabIndex={0} role="slider" aria-label={ko ? letter + " 회전 각도" : "Rotate " + letter}
        aria-valuemin={0} aria-valuemax={359} aria-valuenow={0}
        onKeyDown={event => {
          if (event.key === "Home") choose(letter);
          else if (event.key === "End") turn(359 * Math.PI / 180 - m.angle);
          else if (["ArrowRight","ArrowUp"].includes(event.key)) turn(Math.PI / 8);
          else if (["ArrowLeft","ArrowDown"].includes(event.key)) turn(-Math.PI / 8);
          else return;
          event.preventDefault();
          event.currentTarget.setAttribute("aria-valuenow", String((Math.round(m.angle * 180 / Math.PI) % 360 + 360) % 360));
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          const el = event.currentTarget;
          el.setPointerCapture(event.pointerId);
          m.drag = event.pointerId;
          m.origin = event.clientX;
          m.previous = m.angle;
        }}
        onPointerMove={event => {
          if (!event.isPrimary) return;
          const el = event.currentTarget;
          const r = el.getBoundingClientRect();
          if (m.drag === event.pointerId) {
            m.angle = m.previous + (event.clientX - m.origin) / r.width * Math.PI * 2;
            el.setAttribute("aria-valuenow", String((Math.round(m.angle * 180 / Math.PI) % 360 + 360) % 360));
          } else if (!reduced.current && event.pointerType === "mouse") {
            m.x = (event.clientX - r.left) / r.width - .5;
            m.y = (event.clientY - r.top) / r.height - .5;
          }
          m.wake();
        }}
        onLostPointerCapture={release}
        onPointerLeave={() => { if (m.drag < 0) release(); }}
        onDoubleClick={() => choose(letter)}
      >{letter}</canvas>
    </div>
    <div className="panel">
      <button className="motion" aria-label={paused ? (ko ? "재생" : "Play motion") : (ko ? "일시 정지" : "Pause motion")}
        onClick={() => { reduced.current = !paused; setPaused(!paused); m.wake(); }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M3 1L15 8L3 15Z" : "M3 1H6V15H3ZM10 1H13V15H10Z"}/>
        </svg>
      </button>
      <span className="hint">{hint}</span>
      <div className="alphabet" role="group" aria-label={ko ? "입체 글자 선택" : "Choose letter"}>
        {letters.map(key => <button key={key} aria-pressed={key === letter} onClick={() => choose(key)}>{key}</button>)}
      </div>
    </div>
  </div>;
}
