const colorMap = {
  applied: "bg-slate-100 text-slate-700",
  under_review: "bg-sky-100 text-sky-700",
  shortlisted: "bg-emerald-100 text-emerald-700",
  interview_scheduled: "bg-amber-100 text-amber-700",
  selected: "bg-green-100 text-green-700",
  rejected: "bg-rose-100 text-rose-700"
};

export default function StatusBadge({ value }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        colorMap[value] || "bg-slate-100 text-slate-700"
      }`}
    >
      {String(value || "").replaceAll("_", " ")}
    </span>
  );
}
