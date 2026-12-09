// Compact status label; the tone map supplies its Tailwind color pair.
function Badge({ children, tone = "neutral", compact = false }) {
  const tones = {
    green: "bg-[#e8f6ed] text-[#13803b]",
    amber: "bg-[#fff2dc] text-[#bd7000]",
    blue: "bg-[#eaf1ff] text-[#2f67cb]",
    rose: "bg-[#fff0ec] text-[#df5134]",
    neutral: "bg-[#f2f0eb] text-[#777168]",
  };

  return (
    <span
      className={`inline-flex min-h-[18px] items-center justify-center whitespace-nowrap rounded-xl text-[8px] font-semibold leading-[1.2] ${compact ? "gap-[5px] px-2 py-[3px]" : "px-[9px] py-0.5"} ${tones[tone] ?? tones.neutral}`}
    >
      {children}
    </span>
  );
}

export default Badge;
