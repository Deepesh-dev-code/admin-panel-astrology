import { CalendarDays, Clock3, Sparkles, Users } from "lucide-react";
import Card from "../../../components/common/Card";

const statIcons = {
  users: Users,
  sparkles: Sparkles,
  calendar: CalendarDays,
  clock: Clock3,
};
const iconTones = {
  amber: "bg-[#fff7e5] text-[#f0a600]",
  violet: "bg-[#f0efff] text-[#6253f4]",
  green: "bg-[#eaf7ef] text-[#238a4b]",
  stone: "bg-[#f4f1eb] text-[#8e887e]",
};

function StatsCards({ stats }) {
  return (
    // Utility classes here define the responsive four-to-two-column card grid.
    <div className="grid grid-cols-4 gap-[13px] max-[820px]:grid-cols-2 max-[560px]:gap-[9px]">
      {stats.map((stat) => {
        const Icon = statIcons[stat.icon];
        return (
          <Card
            className="flex min-h-[90px] items-center justify-between gap-[10px] p-[15px_16px] min-[1500px]:min-h-[102px] min-[1500px]:p-[18px_20px] max-[560px]:min-h-[82px] max-[560px]:p-3 max-[560px]:px-[10px]"
            key={stat.label}
          >
            <div>
              <p className="mb-2 max-w-[180px] text-[13px] font-bold leading-[1.5] text-[#88837a] uppercase max-[560px]:max-w-[130px] max-[560px]:text-[8px]">
                {stat.label}
              </p>
              <strong className="text-[21px] font-[650] tracking-[-.45px] text-[#282724] max-[560px]:text-lg">
                {stat.value}
              </strong>
            </div>
            <span
              className={`grid size-[34px] shrink-0 place-items-center rounded-[9px] max-[560px]:size-[29px] ${iconTones[stat.tone] ?? iconTones.stone}`}
            >
              <Icon size={20} strokeWidth={2} />
            </span>
          </Card>
        );
      })}
    </div>
  );
}

export default StatsCards;
