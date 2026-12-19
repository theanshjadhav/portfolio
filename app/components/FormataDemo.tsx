import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, FileText, RotateCcw } from "lucide-react";
import type { Project } from "../lib/constants";
import { PixelCat } from "./Characters";

const stages = [
  { label: "Stored", message: "The proposal is ready for review.", action: "Send for review" },
  { label: "In review", message: "The reviewer can now check the proposal.", action: "Approve document" },
  { label: "Approved", message: "Approval recorded. The proposal is complete.", action: "Replay demo" },
];

export default function FormataDemo({ project }: { project: Project }) {
  const [step, setStep] = useState(0);
  const current = stages[step];
  const complete = step === stages.length - 1;

  return (
    <article className="work-card featured-project" id="formata">
      <div className="work-content">
        <span className="eyebrow">Featured project / Web app</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-list">
          {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
          View source <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="demo-stage">
        <div className="demo-window">
          <div className="window-bar">
            <FileText size={17} /> Approval demo
            <span className="window-lights" />
          </div>
          <div className="demo-content">
            <strong>Proposal.pdf</strong>
            <ol aria-label="Document status">
              {stages.map(({ label }, index) => (
                <li key={label} aria-current={step === index ? "step" : undefined}
                    className={index <= step ? "reached" : ""}>
                  <span>{index < step || complete ? <Check size={14} /> : index + 1}</span>
                  {label}
                </li>
              ))}
            </ol>
            <div role="status">
              <span key={step}>{current.message}</span>
            </div>
            <button type="button" onClick={() => setStep((step + 1) % stages.length)}>
              {current.action}
              {complete ? <RotateCcw size={15} /> : <ArrowRight size={15} />}
            </button>
          </div>
          <svg className="demo-cat" viewBox="0 0 100 100" aria-hidden="true">
            <PixelCat />
          </svg>
        </div>
      </div>
    </article>
  );
}
