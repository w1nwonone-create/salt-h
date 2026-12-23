import { dies } from "./letterpress";

// Each print is a typographic interpretation of a discipline, independent of client artwork.
function Motif({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <g transform="translate(320 300) rotate(-13)">
        {[-1, 1].map(sign => <g key={sign} transform={"translate(" + sign * 126 + " 0)"}>
          {Array.from({ length: 19 }, (_, i) =>
            <path key={i} transform={"translate(" + (i * 4 - 36) + " " + (-i * 6 + 54) + ")"}
              stroke="#112ed9" strokeWidth="3" fill="#f5f4ec"
              d="M-101-162H101V8Q101 155 -76 175L-86 112Q10 87 9 36H-101Z"/>)}
        </g>)}
      </g>;
    case 1:
      return <g transform="translate(260 370) rotate(16)">
        {Array.from({length: 17}, (_, i) => <path key={i}
          transform={"translate(" + i * 5 + " " + -i * 8 + ") rotate(" + (i - 8) * 4 + ")"}
          fill={i === 16 ? "#191919" : "#ff552b"} stroke="#191919" strokeWidth="3"
          d="M-203-120 205 0-203 120-139 12 85 0-139-12Z"/>)}
      </g>;
    case 2:
      return <g transform="translate(320 300) rotate(-28)">
        {Array.from({length: 33}, (_, i) => <ellipse key={i} rx="246" ry="103" fill="none"
          stroke="#d8ff4b" strokeWidth="4" transform={"rotate(" + i * 5.45 + ")"}/>)}
        <circle r="73" fill="#d8ff4b"/><path d="M-25 29 29-25M-26-25H29V30" fill="none" stroke="#151515" strokeWidth="14"/>
      </g>;
    case 3:
      return <g transform="translate(320 300)">
        {Array.from({length: 24}, (_, i) => <rect key={i} width="287" height="322" x="-143" y="-161"
          fill={i === 23 ? "#1b1a19" : "#ffc0cf"} stroke="#1b1a19" strokeWidth="3"
          transform={"translate(" + (i - 11) * 7 + " " + (11 - i) * 6 + ") rotate(" + (i - 12) * 4 + ")"}/>)}
        <circle cx="84" cy="-72" r="70" fill="#ffc0cf"/>
      </g>;
    default:
      return <g transform="translate(320 300) scale(.69)">
        {Array.from({length: 15}, (_, i) => <path key={i} d={dies.S} fill="#ffdf91"
          stroke="#561d1f" strokeWidth="5" transform={"rotate(" + (i - 10) * 4 + ")"}/>)}
      </g>;
  }
}

export function Poster({ index }: { index: number }) {
  return <div className="print" aria-hidden="true" style={{ background: ["#112ed9","#ff552b","#181818","#ffc0cf","#ffdf91"][index] }}>
    <svg viewBox="0 0 640 600" fill="none"><Motif index={index}/></svg>
  </div>;
}
