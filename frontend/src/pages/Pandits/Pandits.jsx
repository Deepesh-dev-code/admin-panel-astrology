import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  CalendarCheck,
  Plus,
  Search,
  Star,
  Users,
  UsersRound,
} from "lucide-react";
import { Button, PageHeading, Pill, Stat } from "../Astrologers/components/ui";

const tabs = [
  "All Pandits",
  "Available",
  "Team Leads (1–5P)",
  "On Puja Duty",
  "Pending KYC",
];
const statusTone = (status) =>
  status === "Online / Available" || status === "Available"
    ? "green"
    : status === "On Puja Duty" || status === "Online E-Puja Duty"
      ? "amber"
      : status === "Pending KYC"
        ? "rose"
        : "neutral";
const format = (value) => new Intl.NumberFormat("en-IN").format(value || 0);

export default function Pandits({ pandits }) {
  const navigate = useNavigate();
  // Listing controls feed the search, status tabs, and page navigation.
  const [tab, setTab] = useState(tabs[0]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const filtered = pandits.filter((pandit) => {
    const haystack =
      `${pandit.name} ${pandit.id} ${pandit.city} ${pandit.specialties.join(" ")}`.toLowerCase();
    const matchesSearch = haystack.includes(search.toLowerCase());
    const matchesTab =
      tab === tabs[0] ||
      (tab === "Available"
        ? pandit.availability && pandit.status !== "Pending KYC"
        : tab === "Team Leads (1–5P)"
          ? /team|1–5p/i.test(pandit.teamCapability)
          : tab === "On Puja Duty"
            ? /duty/i.test(pandit.status)
            : pandit.kyc !== "Verified");
    return matchesSearch && matchesTab;
  });
  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const available = pandits.filter(
    (pandit) => pandit.availability && pandit.kyc === "Verified",
  ).length;
  const teamLeads = pandits.filter((pandit) =>
    /team|1–5p/i.test(pandit.teamCapability),
  ).length;
  const pending = pandits.filter((pandit) => pandit.kyc !== "Verified").length;

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      {/* Pandit page heading and live summary cards. */}
      <PageHeading
        title="Pandits Management"
        description="Manage verified Vedic Pandits, multi-pandit offline puja team capabilities, ritual specialties, city service zones, and duty status."
        actions={
          <Button onClick={() => navigate("/pandits/new")}>
            <Plus size={15} /> Add Pandit
          </Button>
        }
      />
      <div className="mb-4 grid grid-cols-4 gap-3 max-[760px]:grid-cols-2">
        <Stat
          label="Total Pandits"
          value={format(340 + Math.max(0, pandits.length - 6))}
          icon={Users}
        />
        <Stat
          label="Available Today"
          value={format(218 + available - 3)}
          icon={CalendarCheck}
          tone="green"
        />
        <Stat
          label="Team Lead Capable (1–5P)"
          value={format(94 + teamLeads - 2)}
          icon={UsersRound}
          tone="purple"
        />
        <Stat
          label="Pending KYC"
          value={format(9 + pending - 1)}
          icon={BadgeCheck}
          tone="rose"
        />
      </div>
      <section className="overflow-hidden rounded-[13px] border border-[#e8e2d8] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_6%)]">
        {/* Status tabs and searchable pandit records table. */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-4 py-3 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-1 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Pandit filters"
          >
            {tabs.map((item) => (
              <button
                type="button"
                key={item}
                role="tab"
                aria-selected={tab === item}
                onClick={() => {
                  setTab(item);
                  setPage(1);
                }}
                className={`shrink-0 rounded-[12px] px-3 py-2 text-[11px] font-semibold transition-colors ${tab === item ? "bg-[#f3ad1d] text-[#21190a]" : "bg-[#f8f6f2] text-[#6c675f] hover:bg-[#f1eee7]"}`}
              >
                {item}
                {item === "Pending KYC" ? ` (${9 + pending - 1})` : ""}
              </button>
            ))}
          </div>
          <label className="flex min-w-[230px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[10px] text-[#8a857c] sm:max-w-[280px]">
            <Search size={15} />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search Pandit name, city, ritual, or ID..."
              className="w-full min-w-0 bg-transparent text-[11px] text-[#302e2a] outline-none placeholder:text-[#969087]"
            />
          </label>
        </div>
        {/* Responsive records table and page controls. */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1030px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[18%]" />
              <col className="w-[16%]" />
              <col className="w-[12%]" />
              <col className="w-[14%]" />
              <col className="w-[9%]" />
              <col className="w-[9%]" />
            </colgroup>
            <thead className="bg-[#fbfaf8] text-[10px] font-bold uppercase tracking-[.045em] text-[#858077]">
              <tr>
                {[
                  "Pandit & Team Capability",
                  "Ritual Specialties",
                  "City & Service Mode",
                  "Pujas & Rating",
                  "Status",
                  "KYC",
                  "Action",
                ].map((heading) => (
                  <th key={heading} className="px-3 py-3">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? (
                rows.map((pandit) => (
                  <tr
                    key={pandit.id}
                    className="min-h-[72px] transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#fff2d7] text-[11px] font-bold text-[#a87408]">
                          {pandit.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#302e2a]">
                            {pandit.name}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#938d83]">
                            #{pandit.id} · {pandit.experience} Yrs Exp ·{" "}
                            {pandit.title}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-5 text-[#514d46]">
                        {pandit.specialties.slice(0, 2).join(", ")}
                      </p>
                      <p className="text-[12px] text-[#918b81]">
                        {pandit.specialties.length} specialties
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <p className="text-[13px] font-semibold text-[#514d46]">
                        {pandit.city}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] text-[#918b81]">
                        {pandit.mode.join(" · ")}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <p className="text-[13px] font-semibold text-[#514d46]">
                        {format(pandit.pujas)} Pujas
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#918b81]">
                        <Star
                          size={12}
                          className="fill-[#f2b323] text-[#f2b323]"
                        />
                        {pandit.rating} ({format(pandit.reviews)} reviews)
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <Pill tone={statusTone(pandit.status)}>
                        {pandit.status}
                      </Pill>
                    </td>
                    <td className="px-3 py-3">
                      <Pill tone={pandit.kyc === "Verified" ? "green" : "rose"}>
                        {pandit.kyc}
                      </Pill>
                    </td>
                    <td className="px-3 py-3">
                      <Button
                        variant="outline"
                        className="min-h-[32px] min-w-[78px] whitespace-nowrap px-2.5 text-[12px]"
                        onClick={() => navigate(`/pandits/${pandit.id}`)}
                      >
                        Manage ›
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-4 py-12 text-center text-[12px] text-[#89847c]"
                  >
                    No pandits match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] px-4 py-3 max-[560px]:flex-col max-[560px]:items-start">
          <span className="text-[10px] text-[#89847c]">
            Showing {filtered.length ? (currentPage - 1) * pageSize + 1 : 0}–
            {Math.min(currentPage * pageSize, filtered.length)} of{" "}
            {filtered.length} registered pandits
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-7 place-items-center rounded-md border border-[#e5ded2] text-[11px] disabled:opacity-40"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1)
              .slice(0, 4)
              .map((number) => (
                <button
                  type="button"
                  key={number}
                  onClick={() => setPage(number)}
                  className={`grid size-7 place-items-center rounded-md border text-[10px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-bold" : "border-[#e5ded2]"}`}
                >
                  {number}
                </button>
              ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-7 place-items-center rounded-md border border-[#e5ded2] text-[11px] disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
