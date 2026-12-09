import { CalendarDays } from "lucide-react";

function WelcomeSection({ date }) {
  return (
    <section className="flex min-h-16 items-center justify-between gap-5 max-[560px]:items-start max-[560px]:flex-col max-[560px]:gap-[11px]">
      {/* Dashboard title and date details. */}
      <div className="min-w-0">
        <div className="flex items-center gap-[9px] max-[560px]:flex-wrap max-[560px]:gap-1.5">
          <h1 className="m-0 text-[24px] font-[650] tracking-[-.55px] text-[#302e2a] max-[560px]:text-[17px]">
            Welcome to AstroMul Dashboard
          </h1>
          <span className="rounded-xl border border-[#f0bd4d] bg-[#fffaf0] px-[9px] py-[3px] text-[9px] font-semibold text-[#99680a]">
            Admin
          </span>
        </div>
        <p className="mt-[7px] max-w-[640px] text-[14px] leading-[1.5] text-[#77736c] max-[560px]:text-[9px]">
          Manage users, astrologers, pandits, temples, orders, and platform
          operations from one unified platform.
        </p>
      </div>
      <div className="flex min-w-[224px] items-center gap-[9px] rounded-[9px] border border-[#ede9e2] bg-white px-3 py-2 text-[14px] text-[#44413b] max-[560px]:min-w-0 max-[560px]:px-[10px] max-[560px]:py-[7px]">
        <CalendarDays size={15} className="text-[#8d877d]" aria-hidden="true" />
        <span>Today: {date}</span>
        <span className="text-[#aaa49a]">•</span>
        <span className="leading-[1.5] text-[#89847c]">
          Kartik Shukla
          <br />
          Saptami
        </span>
      </div>
    </section>
  );
}

export default WelcomeSection;
