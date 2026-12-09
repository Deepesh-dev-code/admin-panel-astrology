import { BadgeCheck, ChevronRight, CircleHelp, Mic, Tag } from "lucide-react";
import Card from "../../../components/common/Card";
import SectionHeader from "../../../components/common/SectionHeader";

const approvalIcons = { id: BadgeCheck, mic: Mic, tag: Tag, help: CircleHelp };

function PendingApprovals({ approvals }) {
  return (
    <Card className="min-h-[292px] p-4 px-[17px] min-[1500px]:min-h-[320px] max-[1100px]:p-[14px] max-[560px]:min-h-0 max-[560px]:px-[11px] max-[560px]:py-[13px]">
      {/* Approval heading followed by the review queue. */}
      <SectionHeader
        icon={BadgeCheck}
        title="Pending Approvals & Reviews"
        action={
          <a
            href="#approvals"
            className="inline-flex items-center gap-0.5 whitespace-nowrap text-[12px] text-[#827d75] no-underline max-[560px]:text-[12px]"
          >
            Manage <ChevronRight size={13} />
          </a>
        }
      />
      <div className="mt-[14px] grid gap-[7px]">
        {approvals.map((item) => {
          const Icon = approvalIcons[item.icon];
          const iconTone = {
            violet: "bg-[#f0efff] text-[#6253f4]",
            amber: "bg-[#fff7e5] text-[#f0a600]",
            green: "bg-[#eaf7ef] text-[#238a4b]",
            rose: "bg-[#fff0ef] text-[#f04444]",
          };
          return (
            <a
              className="flex min-h-[49px] items-center gap-[9px] rounded-[10px] border border-[#eeeae3] px-[9px] py-[7px] text-inherit no-underline"
              href="#approvals"
              key={item.title}
              onClick={(event) => event.preventDefault()}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-[7px] ${iconTone[item.tone] ?? iconTone.violet}`}
              >
                <Icon size={15} />
              </span>
              <span className="grid min-w-0 flex-1 gap-[3px]">
                <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-[650] text-[#393732]">
                  {item.title}
                </strong>
                <small className="overflow-hidden text-ellipsis whitespace-nowrap text-[12px] text-[#99938b]">
                  {item.description}
                </small>
              </span>
              <ChevronRight size={15} className="shrink-0 text-[#99938b]" />
            </a>
          );
        })}
      </div>
    </Card>
  );
}

export default PendingApprovals;
