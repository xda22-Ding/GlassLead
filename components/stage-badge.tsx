import { leadStageLabelMap, type LeadStage } from "@/lib/constants";

const stageClassMap: Record<LeadStage, string> = {
  New: "border-amber-200 bg-amber-100 text-amber-900",
  Contacted: "border-sky-200 bg-sky-100 text-sky-900",
  Quoted: "border-violet-200 bg-violet-100 text-violet-900",
  Won: "border-emerald-200 bg-emerald-100 text-emerald-900",
  Lost: "border-stone-200 bg-stone-200 text-stone-700",
};

type StageBadgeProps = {
  stage: LeadStage;
};

export function StageBadge({ stage }: StageBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${stageClassMap[stage]}`}
    >
      {leadStageLabelMap[stage]}
    </span>
  );
}
