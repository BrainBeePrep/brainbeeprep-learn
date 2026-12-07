import { BrainCircuit } from "lucide-react";

export function BrandMark({ className = "" }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true"><BrainCircuit size={23} strokeWidth={1.7} /></span>;
}
