import { Trophy, Medal, PenTool, Database } from "lucide-react";
import styles from "./Profile.module.css";

const colors = {
  hair: ["#252131", "#52445a", "#171727"],
  skin: ["#e29868", "#ffbc83", "#ac6047"],
  shirt: ["#3954ea", "#859aff", "#24329b"],
  cream: ["#fff9e5", "#ffffff", "#d6c9af"],
  gold: ["#ffaf36", "#ffdc82", "#d95c3f"],
};

function Block({ x, y, w, h, d, shade }: {
  x: number; y: number; w: number; h: number; d: number; shade: keyof typeof colors;
}) {
  const [front, top, side] = colors[shade];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0l${d} ${-d / 2}h${w}l${-d} ${d / 2}Z`} fill={top} />
      <path d={`M${w} 0l${d} ${-d / 2}v${h}l${-d} ${d / 2}Z`} fill={side} />
      <rect width={w} height={h} fill={front} />
    </g>
  );
}

function Avatar() {
  return (
    <svg className={styles.avatar} viewBox="0 0 280 205" aria-hidden="true">
      <circle cx="140" cy="102" r="93" fill="#ffda72" />
      <ellipse cx="140" cy="186" rx="98" ry="8" fill="#22203f" opacity=".17" />
      <g className={styles.sparkles} fill="#ff885c" stroke="#191925" strokeWidth="2">
        <path d="M46 27l4 13 13 4-13 5-4 13-4-13-13-5 13-4Z" />
        <path d="M224 66l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fffbee" />
        <path d="M210 19v14m-7-7h14M44 139v16m-8-8h16" stroke="currentColor" strokeWidth="4" />
      </g>
      <Block x={91} y={165} w={81} h={14} d={25} shade="hair" />
      <Block x={81} y={117} w={18} h={52} d={18} shade="shirt" />
      <Block x={95} y={115} w={75} h={57} d={25} shade="shirt" />
      <Block x={162} y={124} w={23} h={36} d={19} shade="shirt" />
      <Block x={119} y={108} w={23} h={15} d={13} shade="skin" />
      <g className={styles.head}>
        <Block x={89} y={48} w={84} h={62} d={22} shade="skin" />
        <Block x={85} y={39} w={85} h={22} d={28} shade="hair" />
        <Block x={98} y={31} w={55} h={11} d={25} shade="hair" />
        <Block x={82} y={51} w={28} h={17} d={9} shade="hair" />
        <Block x={154} y={56} w={19} h={16} d={24} shade="hair" />
        <path fill="#292331" d="M89 71h65v5H89zm0 3h5v15h23V74h5v20H89zm42 0h5v15h21V74h5v20h-31z"/>
        <path className={styles.eyes} fill="#262237" d="M104 78h6v8h-6zm38 0h6v8h-6z" />
        <path fill="#fffbee" d="M119 98h14v4h-14z" />
        <Block x={170} y={68} w={19} h={26} d={10} shade="gold" />
        <Block x={177} y={74} w={10} h={14} d={9} shade="cream" />
        <path d="M179 69V43l-12-14h-48" stroke="#191925" strokeWidth="6" fill="none"/>
      </g>
      <Block x={158} y={159} w={23} h={16} d={11} shade="skin" />
      <path fill="#d6c9af" d="M70 178h115l-12 10H60Z" />
      <path fill="#252131" d="M60 186h113v5H60Z" />
      <path fill="#191925" d="M60 186l-9-55h97l9 55Z" />
      <path fill="#fffbee" d="M63 183l-8-49h90l8 49Z" />
      <path stroke="#304cea" strokeWidth="4" d="M95 153l-7 6 9 6m14-12 9 6-7 6m-8-16-3 20" fill="none"/>
      <g className={styles.bubble}>
        <path fill="#304cea" stroke="#191925" strokeWidth="2" d="M201 104h59v39h-33l-12 10v-10h-14Z"/>
        <path fill="#fffbee" d="M214 121h6v6h-6zm13 0h6v6h-6zm13 0h6v6h-6z"/>
      </g>
    </svg>
  );
}

const awards = [
  {
    icon: Trophy,
    title: "First prize · VNPS 2026",
    detail: "Our AI tool for the National Project Showcase checks nutrition labels against Open Food Facts, explains ingredients and tailors summaries to age and BMI.",
  },
  {
    icon: Medal,
    title: "Second place · TCS Day Hackathon 2026",
    detail: "We built a tool that flags payment requests and mismatched sender domains in internship emails and PDFs.",
  },
  {
    icon: PenTool,
    title: "Finalist · Techblitz 2025",
    detail: "I reached the finals of the UI Design Challenge.",
  },
  {
    icon: Database,
    title: "Codeverse 3.0",
    detail: "I built an ML tool that detects duplicates and structural errors in datasets.",
  },
];

export default function Bio() {
  return (
    <section id="about" className="section section-bordered">
      <span className="eyebrow">05 / About</span>
      <h2>Education &amp; awards<span>.</span></h2>
      <div className={styles.profile}>
        <div className={styles.study}>
          <Avatar />
          <h3>B.E. in Computer Engineering</h3>
          <p>Vidyavardini’s College of Engineering and Technology (VCET)<br />Third year · Expected 2028</p>
          <h3>Diploma in Computer Engineering</h3>
          <p>VIVA College of Diploma Engineering and Technology<br />2022–2025</p>
        </div>
        <div>
          {awards.map(({ icon: Icon, title, detail }) => (
            <article className={styles.award} key={title}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
