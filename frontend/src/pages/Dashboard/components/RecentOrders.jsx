import { ChevronRight, ShoppingBag } from "lucide-react";
import Badge from "../../../components/common/Badge";
import Card from "../../../components/common/Card";
import SectionHeader from "../../../components/common/SectionHeader";

function RecentOrders({ orders }) {
  return (
    <Card className="min-h-[225px] p-4 px-[17px] max-[1100px]:p-[14px] max-[560px]:min-h-0 max-[560px]:px-[11px] max-[560px]:py-[13px]">
      {/* Order heading and horizontally scrollable order table. */}
      <SectionHeader
        icon={ShoppingBag}
        title="Recent Store & Prasad Orders"
        action={
          <a
            href="#orders"
            className="inline-flex items-center gap-0.5 whitespace-nowrap text-[12px] text-[#827d75] no-underline max-[560px]:text-[8px]"
          >
            View All <ChevronRight size={13} />
          </a>
        }
      />
      <div className="w-full overflow-x-auto max-[560px]:-mr-0.5">
        <table className="mt-[11px] w-full border-collapse text-left max-[560px]:min-w-[470px]">
          <thead>
            <tr>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] text-[12px] font-bold text-[#98938b] uppercase">
                Order ID
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Item Name
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Date
              </th>
              <th className="h-[27px] whitespace-nowrap border-b border-[#eeeae3] pl-2 text-[12px] font-bold text-[#98938b] uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child_td]:border-b-0">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="h-[43px] whitespace-nowrap border-b border-[#f0ede8] text-[12px] font-[650] text-[#32302c] last:border-b-0">
                  {order.id}
                </td>
                <td className="h-[43px] border-b border-[#f0ede8] pl-2 text-[12px] text-[#46433d] last:border-b-0">
                  {order.item}
                </td>
                <td className="h-[43px] whitespace-nowrap border-b border-[#f0ede8] pl-2 text-[12px] text-[#88837a] last:border-b-0">
                  {order.date}
                </td>
                <td className="h-[43px] border-b border-[#f0ede8] pl-2 text-[12px   ] last:border-b-0">
                  <Badge tone={order.tone}>{order.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default RecentOrders;
