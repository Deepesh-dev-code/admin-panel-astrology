// Reusable section title with optional icon, metadata, and action.
function SectionHeader({ icon: Icon, title, action, meta }) {
  return (
    <div className="flex min-h-[22px] items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2 text-[#34322e]">
        {Icon && (
          <Icon
            size={15}
            strokeWidth={2}
            className="shrink-0"
            aria-hidden="true"
          />
        )}
        <h2 className="m-0 text-[12px] font-[650] leading-[1.35] text-[#302e2a]">
          {title}
        </h2>
        {meta && (
          <span className="flex items-center gap-[5px] whitespace-nowrap text-[9px] text-[#8c877f]">
            {meta}
          </span>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export default SectionHeader;
