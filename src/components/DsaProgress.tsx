import { ArrowUpRight, Award, Flame, Target } from "lucide-react";
import { dsaProfile } from "@/lib/content";

export function DsaProgress() {
  return (
    <div className="dsa-panel mt-5 border-t border-white/10 pt-5">
      <p className="project-label">Striver A2Z DSA progress</p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-white">{dsaProfile.solved}</span>
        <span className="font-mono text-xs text-gray-400">/ {dsaProfile.total} problems</span>
      </div>
      <div className="mt-4 space-y-3">
        {dsaProfile.levels.map(level => (
          <div key={level.name}>
            <div className="mb-1 flex justify-between font-mono text-xs text-gray-400">
              <span>{level.name}</span><span>{level.solved} / {level.total}</span>
            </div>
            <div className="dsa-bar" role="progressbar" aria-label={level.name}
              aria-valuemin={0} aria-valuemax={level.total} aria-valuenow={level.solved}>
              <span style={{ width: `${level.solved / level.total * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {[
          { icon: Target, label: "Contributions", value: dsaProfile.contributions },
          { icon: Flame, label: "Active days", value: dsaProfile.activeDays },
          { icon: Flame, label: "Best streak", value: dsaProfile.bestStreak },
          { icon: Award, label: "Badges", value: dsaProfile.badges },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-xl border border-white/10 bg-white/[.02] p-3">
            <Icon size={15} className="text-violet-300" />
            <p className="mt-1 text-lg font-bold">{value}</p>
            <p className="font-mono text-[10px] text-gray-400">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 font-mono text-xs uppercase text-cyan-300">Topics solved</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {dsaProfile.topics.map(topic => <li key={topic.name} className="chip">{topic.name} × {topic.solved}</li>)}
      </ul>
      <p className="mt-4 text-xs text-gray-500">Public profile snapshot · contributions cover 12 months.</p>
      <a href={dsaProfile.url} target="_blank" rel="noreferrer" className="btn-quiet mt-4">
        TakeUForward profile <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
