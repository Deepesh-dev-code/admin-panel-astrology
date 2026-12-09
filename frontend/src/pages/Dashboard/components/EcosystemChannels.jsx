import { Globe2, Landmark, Smartphone, UserRound } from "lucide-react";
import { ChevronRight } from "lucide-react";
import Badge from "../../../components/common/Badge";
import Card from "../../../components/common/Card";
import SectionHeader from "../../../components/common/SectionHeader";

const channelIcons = {
  phone: Smartphone,
  user: UserRound,
  globe: Globe2,
  temple: Landmark,
};

function EcosystemChannels({ channels }) {
  return (
    <Card className="min-h-[291px] p-4 px-[17px] max-[1100px]:p-[14px] max-[560px]:min-h-0 max-[560px]:px-[11px] max-[560px]:py-[13px] max-[820px]:row-start-1">
      {/* Channel card heading and active channel rows. */}
      <SectionHeader
        title="Ecosystem Channels"
        meta={
          <>
            <span className="inline-block size-[7px] rounded-full bg-[#178340]" />{" "}
            4 Online
          </>
        }
      />
      <div className="mt-[14px] grid gap-[7px]">
        {channels.map((channel) => {
          const Icon = channelIcons[channel.icon];
          return (
            <div
              className="flex min-h-[50px] items-center gap-2 rounded-[10px] border border-[#eeeae3] px-2 py-[7px]"
              key={channel.title}
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-[9px] bg-[#f5f2ec] text-[#6d6962]">
                <Icon size={16} />
              </span>
              <span className="grid min-w-0 flex-1 gap-0.5 text-[14px] leading-[1.35] text-[#383631]">
                <strong className="font-semibold">{channel.title}</strong>
                <small className="text-[12px]">{channel.detail}</small>
              </span>
              <Badge tone="green" compact>
                <span className="inline-block size-[5px] rounded-full bg-current" />
                Active
              </Badge>
              <ChevronRight size={13} className="hidden text-[#99938b]" />
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default EcosystemChannels;
