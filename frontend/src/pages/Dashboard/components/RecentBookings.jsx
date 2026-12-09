import { CalendarDays, ChevronRight } from "lucide-react";
import Badge from "../../../components/common/Badge";
import Card from "../../../components/common/Card";
import SectionHeader from "../../../components/common/SectionHeader";

function RecentBookings({ bookings }) {
  return (
    <Card className="min-h-[264px] p-4 px-[17px] max-[1100px]:p-[14px] max-[560px]:min-h-0 max-[560px]:px-[11px] max-[560px]:py-[13px]">
      {/* Booking heading and horizontally scrollable activity table. */}
      <SectionHeader
        icon={CalendarDays}
        title="Recent Consultations & Puja Bookings"
        action={
          <a
            href="#bookings"
            className="inline-flex items-center gap-0.5 whitespace-nowrap text-[12px] text-[#827d75] no-underline max-[560px]:text-[12px]"
          >
            View All <ChevronRight size={13} />
          </a>
        }
      />
      <div className="w-full overflow-x-auto max-[560px]:-mr-0.5">
        <table className="mt-[11px] w-full border-collapse text-left max-[560px]:min-w-[620px]">
          <thead>
            <tr>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] text-[12px] font-bold text-[#98938b] uppercase">
                Booking ID
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Service / Ritual
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                User & Expert
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Amount
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child_td]:border-b-0">
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="h-[43px] whitespace-nowrap border-b border-[#f0ede8] text-[12px] font-[650] text-[#32302c] last:border-b-0">
                  {booking.id}
                </td>
                <td className="h-[43px] border-b border-[#f0ede8] pl-2 text-[12px] text-[#46433d] last:border-b-0">
                  {booking.service}
                </td>
                <td className="h-[43px] border-b border-[#f0ede8] pl-2 text-[12px] text-[#88837a] last:border-b-0">
                  {booking.expert}
                </td>
                <td className="h-[43px] whitespace-nowrap border-b border-[#f0ede8] pl-2 text-[12px] font-[650] text-[#32302c] last:border-b-0">
                  {booking.amount}
                </td>
                <td className="h-[43px] border-b border-[#f0ede8] pl-2 text-[12px ] last:border-b-0">
                  <Badge tone={booking.tone}>{booking.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default RecentBookings;
