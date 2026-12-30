import { FileText } from "lucide-react";
import { profile } from "@/lib/content";

export function ResumeLink({ className = "" }: { className?: string }) {
  return (
    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={className}>
      <FileText size={17} aria-hidden />
      <span>View resume</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
