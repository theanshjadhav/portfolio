import { CheckCircle2, type LucideIcon } from "lucide-react";
import { PixelCat, Rover } from "./Characters";

interface ScreenProps {
  icon: LucideIcon;
  label: string;
  steps: string[];
  cat: boolean;
}

export default function ProjectScreen({ icon: Icon, label, steps, cat }: ScreenProps) {
  return (
    <div className="app-window" aria-hidden="true">
      <div className="window-bar">
        <Icon size={16} /> {label}
        <span className="window-lights" />
      </div>
      <div className="window-body">
        {steps.map((step) => (
          <div className="window-step" key={step}>
            <CheckCircle2 size={14} /> {step}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 100 100" className="companion">
        {cat ? <PixelCat /> : <Rover />}
      </svg>
    </div>
  );
}
