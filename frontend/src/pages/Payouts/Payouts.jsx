import { useMemo, useState } from "react";
import {
  BadgeCheck, Banknote, ChevronLeft, ChevronRight, Download,
  Hourglass, Search, ShieldCheck, Wallet,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { payoutRecords } from "./data/payoutData";

const FILTERS = [
  { label: "All Payouts", key: "All", count: "448" },
  { label: "Pending Approval", key: "Pending Approval", count: "24" },
  { label: "Astrologers", key: "Astrologers" },
  { label: "Pandits", key: "Pandits" },
  { label: "Temples", key: "Temples" },
  { label: "Settled", key: "Settled" },
];
const PAGE_SIZE = 6;
const inr = (amount) => `₹${new Intl.NumberFormat("en-IN").format(amount)}`;

function exportPayouts(rows) {
  const headers = ["Payout ID", "Date", "Partner / Provider", "Provider ID", "Role", "Cycle", "Net Payout", "Bank / UPI Account", "Status"];
  const csv = [headers, ...rows.map((item) => [
    item.id, item.date, item.provider, item.providerId, item.role, item.cycle,
    item.amount, item.account, item.status,
  ])].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "astromul-partner-provider-payouts.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function Status({ value }) {
  const styles = value === "Pending Approval"
    ? "bg-[#ffe4b7] text-[#795600]"
    : value === "On Hold (KYC)"
      ? "bg-[#fbdedb] text-[#b42318]"
      : "bg-[#e8e6e1] text-[#625e57]";
  const dot = value === "On Hold (KYC)" ? "bg-[#c52b23]" : value === "Pending Approval" ? "bg-[#a77900]" : "bg-[#77736c]";
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles}`}><span className={`size-1.5 rounded-full ${dot}`} />{value}</span>;
}

export default function Payouts() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return payoutRecords.filter((item) => {
      const matchesFilter = activeFilter === "All" || item.type === activeFilter || item.status === activeFilter;
      const text = [item.id, item.date, item.provider, item.providerId, item.role, item.cycle, item.account, item.status].join(" ").toLowerCase();
      return matchesFilter && text.includes(term);
    });
  }, [activeFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const first = filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(currentPage * PAGE_SIZE, filtered.length);
  const setFilter = (key) => { setActiveFilter(key); setPage(1); };
  const setQuery = (value) => { setSearch(value); setPage(1); };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Partner & Provider Payouts"
        description="Review and disburse net earnings to Astrologers, Pandits, and Partner Temples with automated commission & TDS logs."
        actions={
          <button type="button" disabled title="Batch payout processing is not available yet" className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a] opacity-70 disabled:cursor-not-allowed">
            <Banknote size={16} /> Disburse Batch Payouts
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
        <Stat label="Total Disbursed (MTD)" value={inr(3412800)} icon={Wallet} />
        <Stat label="Pending Payouts" value={inr(468500)} icon={Hourglass} tone="amber" />
        <Stat label="Completed Settlements" value="412" icon={BadgeCheck} tone="green" />
        <Stat label="Hold / KYC Verification" value={inr(32400)} icon={ShieldCheck} tone="rose" />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#eee9e1] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5" role="tablist" aria-label="Payout filters">
            {FILTERS.map((filter) => (
              <button key={filter.key} type="button" role="tab" aria-selected={activeFilter === filter.key} onClick={() => setFilter(filter.key)}
                className={`shrink-0 rounded-[10px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625d55] hover:bg-[#efede6]"}`}>
                {filter.label}{filter.count ? ` (${filter.count})` : ""}
              </button>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 max-[900px]:w-full">
            <label className="flex min-w-[190px] max-w-[310px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
              <Search size={15} aria-hidden="true" />
              <input value={search} onChange={(event) => setQuery(event.target.value)} placeholder="Search Payout ID, provider name, or UTR..." className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]" />
            </label>
            <button type="button" onClick={() => exportPayouts(filtered)} className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-[#e5ded2] bg-white px-3 py-[9px] text-[12px] font-semibold text-[#302e2a] transition-colors hover:bg-[#faf8f3]"><Download size={14} /> Export Payouts</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-left">
            <thead className="bg-[#f8f6f1] text-[11px] font-bold uppercase tracking-[.035em] text-[#77736c]">
              <tr>
                {["Payout ID & Date", "Partner / Provider", "Role & Cycle", "Net Payout", "Bank / UPI Account", "Status", "Action"].map((heading) => (
                  <th key={heading} className={`border-b border-[#eee9e1] px-5 py-3 ${heading === "Action" ? "text-center" : ""}`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? rows.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-[#fffdf9]">
                  <td className="px-5 py-3.5">
                    <p className="m-0 text-[14px] font-bold text-[#302e2a]">#{item.id}</p>
                    <p className="mt-1 text-[11px] text-[#89847c]">{item.date}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className={`grid size-[34px] shrink-0 place-items-center rounded-full text-[12px] font-semibold ${item.status === "On Hold (KYC)" ? "bg-[#fbdedb] text-[#a51d18]" : item.status === "Pending Approval" ? "bg-[#ffe4b7] text-[#795600]" : "bg-[#e9e7e1] text-[#514d46]"}`}>{item.initials}</span>
                      <div className="min-w-0">
                        <p className="m-0 whitespace-nowrap text-[12px] font-semibold text-[#302e2a]">{item.provider}</p>
                        <p className="mt-0.5 text-[11px] text-[#89847c]">#{item.providerId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="m-0 text-[12px] font-medium text-[#302e2a]">{item.role} • {item.cycle}</p>
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-[14px] font-bold text-[#302e2a]">{inr(item.amount)}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-[12px] text-[#77736c]">{item.account}</td>
                  <td className="px-5 py-3.5"><Status value={item.status} /></td>
                  <td className="px-5 py-3.5 text-center align-middle">
                    <button type="button" disabled title={`${item.action || (item.status === "Pending Approval" ? "Approve" : item.status === "Settled" ? "Receipt" : "Review")} action is not available yet`} className="inline-flex min-h-[34px] min-w-[84px] items-center justify-center gap-1 rounded-[9px] border border-transparent bg-[#f7f5ef] px-3 text-[13px] font-medium text-[#302e2a] opacity-75 disabled:cursor-not-allowed">
                      {item.status === "Pending Approval" ? "Approve" : item.status === "Settled" ? "Receipt" : "Review"} <ChevronRight size={16} strokeWidth={2.5} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={7} className="px-4 py-12 text-center text-[12px] text-[#89847c]">No payout records match this filter or search.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] bg-white px-5 py-3.5 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">Showing <strong className="font-semibold text-[#302e2a]">{first}–{last}</strong> of <strong className="font-semibold text-[#302e2a]">{filtered.length}</strong> partner payout records</span>
          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <button key={number} type="button" aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)} className={`grid size-[34px] place-items-center rounded-[9px] border text-[12px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625e57] hover:bg-[#efede6]"}`}>{number}</button>
            ))}
            <button type="button" aria-label="Next page" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={16} /></button>
          </div>
        </div>
      </section>
    </main>
  );
}
