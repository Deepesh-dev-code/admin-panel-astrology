import { useMemo, useState } from "react";
import {
  BadgeCheck,
  BellRing,
  Cake,
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  MailCheck,
  Search,
  X,
  Smartphone,
  MessageCircle,
  RotateCcw,
  Send,
  CheckCircle2,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { birthdayRecords } from "./data/birthdayWishesData";

const PAGE_SIZE = 6;
const DEFAULT_MESSAGE = (record) =>
  `Namaste ${record.astrologer}, your regular client ${record.name} celebrates their birthday today (${record.birthday}). Please send a warm birthday blessing from your AstroMul Partner App!`;

const FILTERS = [
  { label: "Today's Birthdays", key: "Today", count: "142" },
  { label: "Wished by Astrologer", key: "Wished by Astrologer" },
  { label: "Pending Wish", key: "Pending Wish", count: "24" },
  { label: "No Recent Astrologer", key: "No Recent Astrologer" },
  { label: "Past Logs", key: "Past Logs" },
];
const AVATAR_COLORS = [
  "bg-[#ffead9] text-[#995000]",
  "bg-[#e3f2fb] text-[#155b85]",
  "bg-[#e2f4ed] text-[#176b50]",
  "bg-[#fff0d2] text-[#8a5b00]",
  "bg-[#f9e4e7] text-[#a52b43]",
  "bg-[#ece8fb] text-[#5946a5]",
];

function Status({ value }) {
  const styles = {
    "Wished by Astrologer": "bg-[#e8f6ed] text-[#277348] border-[#ccebd8]",
    "Pending Wish": "bg-[#fff3dc] text-[#8a6200] border-[#f4dfb5]",
    "System Auto-Wished": "bg-[#f0edff] text-[#5e4ba8] border-[#ded8fb]",
  };
  const dot =
    value === "Wished by Astrologer"
      ? "bg-[#277348]"
      : value === "Pending Wish"
        ? "bg-[#a77900]"
        : "bg-[#6550b5]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold ${styles[value] || styles["System Auto-Wished"]}`}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      {value}
    </span>
  );
}

function ReminderModal({ record, onClose, onNudge, onAutoWish }) {
  const [appPush, setAppPush] = useState(true);
  const [whatsApp, setWhatsApp] = useState(true);
  const [message, setMessage] = useState(() => DEFAULT_MESSAGE(record));

  if (!record) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#17140f]/45 px-4 py-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="nudge-modal-title"
        className="w-full max-w-[520px] overflow-hidden rounded-[15px] border border-[#eee8dc] bg-white shadow-[0_20px_70px_rgb(0_0_0_/_22%)]"
      >
        <header className="flex items-start justify-between gap-3 border-b border-[#eee9e1] px-5 py-4">
          <div className="flex min-w-0 items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#fff5df] text-[#9b7100]">
              <BellRing size={18} />
            </span>
            <div>
              <h2
                id="nudge-modal-title"
                className="m-0 text-[16px] font-bold text-[#302e2a]"
              >
                Send Birthday Wish Reminder
              </h2>
              <p className="mt-1 text-[11px] leading-[1.5] text-[#89847c]">
                Remind the assigned astrologer to send a personal birthday
                greeting.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close reminder dialog"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-full text-[#89847c] hover:bg-[#f5f3ed]"
          >
            <X size={17} />
          </button>
        </header>

        <div className="grid gap-4 px-5 py-4">
          <div className="rounded-[11px] border border-[#eee9e1] bg-[#faf9f6] p-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[.05em] text-[#89847c]">
                  Birthday User
                </p>
                <div className="flex items-center gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e2f4ed] text-[10px] font-bold text-[#176b50]">
                    {record.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="m-0 truncate text-[11px] font-semibold text-[#302e2a]">
                      {record.name}
                    </p>
                    <p className="mt-0.5 text-[9px] text-[#89847c]">
                      #{record.id} • Born: {record.birthday} • {record.zodiac}
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[.05em] text-[#89847c]">
                  Assigned Astrologer{" "}
                  <span className="ml-1 text-[#278451]">● Online</span>
                </p>
                <p className="m-0 text-[11px] font-semibold text-[#302e2a]">
                  {record.astrologer}
                </p>
                <p className="mt-0.5 text-[9px] text-[#89847c]">
                  Last Consult: {record.lastConsult || "Not available"}
                </p>
              </div>
            </div>
            <div className="mt-3 border-t border-[#eae5dc] pt-2.5 text-[10px] text-[#77736c]">
              <Clock size={12} className="mr-1 inline-block align-[-2px]" />
              Initial Alert Sent: Today at 07:30 AM • Status:{" "}
              <strong className="font-semibold text-[#9a6b00]">
                {record.wishTime === "Awaiting Reply"
                  ? "Awaiting Reply"
                  : record.status}
              </strong>
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[.045em] text-[#77736c]">
              Reminder Channels
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`flex cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-3 ${appPush ? "border-[#e7bd56] bg-[#fffaf0]" : "border-[#e8e2d8] bg-white"}`}
              >
                <input
                  type="checkbox"
                  checked={appPush}
                  onChange={(event) => setAppPush(event.target.checked)}
                  className="accent-[#e5a719]"
                />
                <Smartphone size={15} className="shrink-0 text-[#9a7100]" />
                <span>
                  <strong className="block text-[10px] text-[#302e2a]">
                    Partner App Priority Push
                  </strong>
                  <small className="text-[9px] text-[#89847c]">
                    Instant notification badge
                  </small>
                </span>
              </label>
              <label
                className={`flex cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-3 ${whatsApp ? "border-[#e7bd56] bg-[#fffaf0]" : "border-[#e8e2d8] bg-white"}`}
              >
                <input
                  type="checkbox"
                  checked={whatsApp}
                  onChange={(event) => setWhatsApp(event.target.checked)}
                  className="accent-[#e5a719]"
                />
                <MessageCircle size={15} className="shrink-0 text-[#9a7100]" />
                <span>
                  <strong className="block text-[10px] text-[#302e2a]">
                    WhatsApp Partner Alert
                  </strong>
                  <small className="text-[9px] text-[#89847c]">
                    Direct verified template
                  </small>
                </span>
              </label>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="m-0 text-[10px] font-bold uppercase tracking-[.045em] text-[#77736c]">
                Quick Reminder Message to Astrologer
              </p>
              <button
                type="button"
                onClick={() => setMessage(DEFAULT_MESSAGE(record))}
                className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#9a7100] hover:underline"
              >
                <RotateCcw size={11} /> Reset to Default
              </button>
            </div>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={3}
              className="w-full resize-y rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-2.5 text-[11px] leading-[1.55] text-[#4d4942] outline-none focus:border-[#e5ad2b] focus:ring-2 focus:ring-[#f3ad1d]/20"
            />
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e1] px-5 py-3.5">
          <button
            type="button"
            onClick={onAutoWish}
            className="text-left text-[10px] font-medium text-[#89847c] underline underline-offset-2 hover:text-[#5e584e]"
          >
            Send System Auto-Wish Instead
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[34px] rounded-[9px] border border-[#e5ded2] bg-white px-3.5 text-[11px] font-semibold text-[#625d55] hover:bg-[#faf8f3]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!message.trim() || (!appPush && !whatsApp)}
              onClick={() => onNudge({ appPush, whatsApp, message })}
              className="inline-flex min-h-[35px] items-center gap-1.5 rounded-[9px] border border-[#e8a719] bg-[#f3ad1d] px-3.5 text-[11px] font-semibold text-[#21190a] hover:bg-[#e8a00c] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send size={12} /> Send Reminder Now
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}

export default function BirthdayWishes() {
  const [records, setRecords] = useState(birthdayRecords);
  const [activeFilter, setActiveFilter] = useState("Today");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return records.filter((record) => {
      const matchesFilter =
        activeFilter === "Today"
          ? record.group === "Today"
          : activeFilter === "Wished by Astrologer" ||
              activeFilter === "Pending Wish"
            ? record.status === activeFilter
            : record.group === activeFilter;
      const searchable = [
        record.name,
        record.id,
        record.astrologer,
        record.birthday,
        record.zodiac,
        record.status,
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter && searchable.includes(term);
    });
  }, [activeFilter, search, records]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const first = filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(currentPage * PAGE_SIZE, filtered.length);
  const setFilter = (key) => {
    setActiveFilter(key);
    setPage(1);
  };
  const setQuery = (value) => {
    setSearch(value);
    setPage(1);
  };

  const updateRecord = (id, updates) => {
    setRecords((current) =>
      current.map((record) =>
        record.id === id ? { ...record, ...updates } : record,
      ),
    );
  };
  const sendNudge = ({ appPush, whatsApp, message }) => {
    updateRecord(selectedRecord.id, {
      alert: `Nudge Sent • ${[appPush && "App Push", whatsApp && "WhatsApp"].filter(Boolean).join(" + ")}`,
      lastNudgeMessage: message,
    });
    setSelectedRecord(null);
    setNotice("Birthday reminder sent to the assigned astrologer.");
  };
  const sendAutoWish = () => {
    updateRecord(selectedRecord.id, {
      status: "System Auto-Wished",
      wishTime: "Just now",
      alert: "System Greeting Sent",
    });
    setSelectedRecord(null);
    setNotice("System birthday wish marked as sent.");
  };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="Birthday Wishes"
        description="Track daily user birthdays, automated alerts sent to their recent astrologers, and personal birthday greetings delivered."
        actions={
          <button
            type="button"
            disabled
            title="Birthday alert settings are not available yet"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a] opacity-75 disabled:cursor-not-allowed"
          >
            <BellRing size={16} /> Alert Settings
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
        <Stat label="Birthdays Today" value="142" icon={Cake} tone="amber" />
        <Stat
          label="Alerts Sent to Astrologers"
          value="138"
          icon={BellRing}
          tone="green"
        />
        <Stat
          label="Wishes Sent by Astrologers"
          value="114"
          icon={BadgeCheck}
          tone="purple"
        />
        <Stat
          label="Pending Astrologer Action"
          value="24"
          icon={Clock}
          tone="rose"
        />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#eee9e1] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <div
            className="flex max-w-full gap-1.5 overflow-x-auto pb-0.5"
            role="tablist"
            aria-label="Birthday filters"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.key}
                onClick={() => setFilter(filter.key)}
                className={`shrink-0 rounded-[10px] border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${activeFilter === filter.key ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625d55] hover:bg-[#efede6]"}`}
              >
                {filter.label}
                {filter.count ? ` (${filter.count})` : ""}
              </button>
            ))}
          </div>
          <label className="flex min-w-[190px] max-w-[310px] flex-1 items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
            <Search size={15} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search user name, astrologer, or ID..."
              className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
            />
          </label>
        </div>

        <div className="overflow-x-auto px-5 pt-3 max-[560px]:px-3">
          <table className="w-full min-w-[1080px] overflow-hidden rounded-[12px] border border-[#eee9e1] text-left">
            <thead className="bg-[#f8f6f1] text-[11px] font-bold uppercase tracking-[.035em] text-[#77736c]">
              <tr>
                {[
                  "User & Birthday",
                  "Recent Astrologer Assigned",
                  "Astrologer Alert",
                  "Wish Sent Time",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`border-b border-[#eee9e1] px-5 py-3 ${heading === "Action" ? "text-center" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? (
                rows.map((item, index) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-[36px] shrink-0 place-items-center rounded-full text-[12px] font-semibold ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`}
                        >
                          {item.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="m-0 text-[13px] font-semibold text-[#302e2a]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-[1.5] text-[#89847c]">
                            #{item.id} • Born: {item.birthday} • {item.zodiac}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p
                        className={`m-0 text-[13px] font-medium ${item.astrologer === "No Prior Consultation" ? "italic text-[#89847c]" : "text-[#302e2a]"}`}
                      >
                        {item.astrologer}
                      </p>
                      {item.lastConsult && (
                        <p className="mt-0.5 text-[11px] text-[#89847c]">
                          Last Consult: {item.lastConsult}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-start gap-2 text-[12px] leading-[1.5] text-[#625d55]">
                        {item.alert.startsWith("System") ? (
                          <MailCheck
                            size={16}
                            className="mt-0.5 shrink-0 text-[#8a6800]"
                          />
                        ) : (
                          <Flag
                            size={16}
                            className="mt-0.5 shrink-0 text-[#f0ad20]"
                          />
                        )}
                        <span>{item.alert}</span>
                      </div>
                    </td>
                    <td
                      className={`px-5 py-3.5 text-[12px] ${item.wishTime === "Awaiting Reply" ? "italic text-[#89847c]" : "text-[#625d55]"}`}
                    >
                      {item.wishTime}
                    </td>
                    <td className="px-5 py-3.5">
                      <Status value={item.status} />
                    </td>
                    <td className="px-5 py-3.5 text-center align-middle">
                      <button
                        type="button"
                        onClick={() =>
                          item.status === "Pending Wish"
                            ? setSelectedRecord(item)
                            : setNotice(
                                "Birthday wish details page is not available yet.",
                              )
                        }
                        className={`inline-flex min-h-[36px] min-w-[100px] items-center justify-center gap-1 rounded-[9px] border px-3 text-[12px] font-semibold transition-colors ${item.status === "Pending Wish" ? "border-[#e8b63d] bg-[#fffaf0] text-[#302e2a] hover:bg-[#fff3d9]" : "border-[#dedbd3] bg-white text-[#302e2a] hover:bg-[#faf8f3]"}`}
                      >
                        {item.status === "Pending Wish"
                          ? "Send Reminder"
                          : "View Details"}{" "}
                        <span className="text-[17px] leading-none">›</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-[12px] text-[#89847c]"
                  >
                    No birthday records match this filter or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] bg-white px-5 py-4 max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {first}–{last}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {filtered.length}
            </strong>{" "}
            users{" "}
            {activeFilter === "Today" ? "celebrating today" : "in this view"}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[34px] place-items-center rounded-[9px] border border-[#e5ded2] bg-white text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  aria-current={currentPage === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-[34px] place-items-center rounded-[9px] border text-[12px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] bg-white text-[#625e57] hover:bg-[#f7f5ef]"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-[34px] place-items-center rounded-[9px] border border-[#e5ded2] bg-white text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {notice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[90] flex max-w-[min(92vw,420px)] items-center gap-2 rounded-[11px] border border-[#cfe8d7] bg-white px-4 py-3 text-[12px] font-medium text-[#286d45] shadow-lg"
        >
          <CheckCircle2 size={17} />
          {notice}
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
            className="ml-2 text-[#89847c]"
          >
            <X size={14} />
          </button>
        </div>
      )}
      {selectedRecord && (
        <ReminderModal
          record={selectedRecord}
          onClose={() => setSelectedRecord(null)}
          onNudge={sendNudge}
          onAutoWish={sendAutoWish}
        />
      )}
    </main>
  );
}
