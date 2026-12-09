import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  FileText,
  GraduationCap,
  Info,
  MapPin,
  MessageSquare,
  Phone,
  Mail,
  Star,
  Users,
  Video,
  X,
  Award,
} from "lucide-react";
import { Button, Panel, Pill } from "../Astrologers/components/ui";

const ledger = [
  {
    id: "PUJ-8910",
    ritual: "Rudrabhishek",
    devotee: "Ananya Patel (Home Visit)",
    mode: "Offline • 3 Pandits Team",
    dakshina: 5500,
    split: "₹4,400 Pandit / ₹1,100 Admin",
    status: "Completed & Settled",
  },
  {
    id: "PUJ-8842",
    ritual: "Maha Mrityunjaya Havan",
    devotee: "Rajesh Sharma",
    mode: "Offline • 5 Pandits Master",
    dakshina: 9000,
    split: "₹7,200 Pandit / ₹1,800 Admin",
    status: "Completed & Settled",
  },
  {
    id: "PUJ-8795",
    ritual: "Satyanarayan Katha",
    devotee: "Priya Nair",
    mode: "Online E-Puja Video",
    dakshina: 2100,
    split: "₹1,680 Pandit / ₹420 Admin",
    status: "Completed & Settled",
  },
  {
    id: "PUJ-8710",
    ritual: "Griha Pravesh",
    devotee: "Vikram Singh",
    mode: "Offline • 1 Pandit Solo",
    dakshina: 2500,
    split: "₹2,000 Pandit / ₹500 Admin",
    status: "Completed & Settled",
  },
];

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onChange}
      className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors ${checked ? "bg-[#efb323]" : "bg-[#d8d4cc]"}`}
    >
      <span
        className={`absolute top-[3px] size-4 rounded-full bg-white shadow transition-transform ${checked ? "left-[21px]" : "left-[3px]"}`}
      />
    </button>
  );
}

function Detail({ label, value, icon: Icon }) {
  return (
    <div className="min-w-0 rounded-[10px] bg-[#f7f5ef] px-3 py-2.5">
      <p className="text-[11px] font-bold uppercase tracking-[.02em] text-[#77736b]">
        {label}
      </p>
      <p className="mt-1 flex min-w-0 items-center gap-1.5 break-words text-[13px] font-semibold leading-[1.45] text-[#282722]">
        {Icon && <Icon size={12} className="shrink-0 text-[#77736b]" />}
        {value}
      </p>
    </div>
  );
}

export default function PanditProfile({ pandits, setPandits }) {
  const { panditId } = useParams();
  const navigate = useNavigate();
  const pandit = pandits.find((item) => item.id === panditId);
  // Local profile tab, availability dispatch, and feedback state.
  const [tab, setTab] = useState("Recent Pujas");
  const [dispatchOpen, setDispatchOpen] = useState(false);
  const [dispatchMode, setDispatchMode] = useState("Home Visit Puja");
  const [dispatchDate, setDispatchDate] = useState("2026-12-10");
  const [notice, setNotice] = useState("");
  // Persist field changes to the independent pandit collection.
  function updatePandit(id, updates) {
    setPandits((current) =>
      current.map((pandit) =>
        pandit.id === id ? { ...pandit, ...updates } : pandit,
      ),
    );
  }
  if (!pandit)
    return (
      <main className="p-8">
        <p className="text-sm text-[#625d55]">Pandit not found.</p>
        <Button onClick={() => navigate("/pandits")}>Back to Pandits</Button>
      </main>
    );
  const update = (values) => updatePandit(pandit.id, values);
  const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;
  const serviceModes = pandit.mode || [];
  const filteredLedger = ledger.filter(
    (item) =>
      tab === "Recent Pujas" ||
      tab === "Payout History" ||
      (tab === "Offline Team Pujas"
        ? item.mode.includes("Offline")
        : item.mode.includes("E-Puja")),
  );

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#faf9f6] px-[26px] pb-7 pt-[18px] max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-3">
      {/* Profile heading, availability actions, and notification message. */}
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to="/pandits"
            className="mb-2 inline-flex items-center gap-1 text-[13px] font-medium text-[#77736c] no-underline hover:text-[#a96f00]"
          >
            <ArrowLeft size={13} /> Back to Pandits
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[23px] font-bold tracking-[-.45px] text-[#26251f] max-[560px]:text-[18px]">
              Pandit Profile & Dispatch Controls
            </h1>
            <Pill tone="amber">Admin</Pill>
          </div>
          <p className="mt-1 max-w-[650px] text-[13px] leading-[1.5] text-[#77736c]">
            Manage multi-pandit offline team dispatch, ritual specialties, KYC
            verification, and dakshina payout split.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() =>
              setNotice("Message composer is ready for this Pandit.")
            }
          >
            <MessageSquare size={13} /> Send Message
          </Button>
          <Button
            variant={pandit.availability ? "danger" : "outline"}
            onClick={() =>
              update({
                availability: !pandit.availability,
                status: !pandit.availability ? "Available" : "Offline",
              })
            }
          >
            {pandit.availability ? "Suspend" : "Reactivate"}
          </Button>
          <Button
            onClick={() =>
              setNotice("Pandit profile changes saved in this preview session.")
            }
          >
            <Check size={13} /> Save Changes
          </Button>
        </div>
      </header>
      {notice && (
        <div className="mb-3 flex items-center justify-between rounded-[9px] border border-[#e9dfc7] bg-[#fff9e9] px-3 py-2 text-[13px] text-[#8a681c]">
          {notice}
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Profile identity and operational summary metrics. */}
      <section className="mb-4 flex flex-wrap items-center justify-between gap-5 rounded-[12px] border border-[#eeeae2] bg-white px-5 py-4 shadow-[0_2px_6px_rgb(0_0_0_/_3%)] max-[600px]:px-3">
        <div className="flex min-w-[250px] flex-1 items-center gap-3">
          <span className="grid size-[54px] shrink-0 place-items-center rounded-full bg-[#fff0cf] text-[17px] font-bold text-[#33230b]">
            {pandit.initials}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-[22px] font-bold tracking-[-.3px] text-[#24231f]">
                {pandit.name}
              </h2>
              <Pill tone={pandit.availability ? "green" : "neutral"}>
                {pandit.availability ? "Online / Available" : "Offline"}
              </Pill>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] text-[#77736c]">
              <Pill tone="purple">
                {pandit.teamCapability || pandit.title || "Solo Pandit"}
              </Pill>
              <span className="font-semibold text-[#33312b]">#{pandit.id}</span>
              <span>•</span>
              <span>{pandit.experience + 1} Yrs Experience</span>
              <span>•</span>
              <span>
                {pandit.city},{" "}
                {pandit.state === "Uttar Pradesh" ? "UP" : pandit.state}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[#817b72]">
              Joined {pandit.joined}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-5 max-[760px]:grid-cols-2 max-[760px]:gap-x-8 max-[560px]:w-full">
          <div>
            <p className="text-[11px] font-bold uppercase text-[#77736b]">
              Base Dakshina
            </p>
            <strong className="mt-1 block text-[19px] text-[#26251f]">
              {money(pandit.rate)}{" "}
              <span className="text-[11px] font-normal text-[#817b72]">
                / puja
              </span>
            </strong>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-[#77736b]">
              Rating & Reviews
            </p>
            <strong className="mt-1 flex items-center gap-1 text-[19px] text-[#26251f]">
              <Star size={13} className="fill-[#efb323] text-[#efb323]" />
              {pandit.rating}{" "}
              <span className="text-[11px] font-normal text-[#817b72]">
                ({pandit.reviews})
              </span>
            </strong>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-[#77736b]">
              Total Pujas
            </p>
            <strong className="mt-1 block text-[19px] text-[#26251f]">
              {pandit.pujas} Pujas
            </strong>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase text-[#77736b]">
              Net Earnings
            </p>
            <strong className="mt-1 block text-[19px] text-[#26251f]">
              {money(pandit.earnings)}
            </strong>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 items-start gap-4 max-[900px]:grid-cols-1">
        <div className="grid min-w-0 gap-4">
          {/* Credentials, ritual experience, and payout configuration. */}
          <Panel
            title="▣  Profile, Rituals & KYC Documents"
            subtitle="Read-only verified profile information and approved credentials"
          >
            <div className="grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
              <Detail
                label="Mobile Number"
                value={pandit.mobile}
                icon={Phone}
              />
              <Detail label="Email Address" value={pandit.email} icon={Mail} />
            </div>
            <div className="mt-3 rounded-[10px] bg-[#f7f5ef] p-3">
              <p className="text-[11px] font-bold uppercase text-[#77736b]">
                Ritual Specialties
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {(pandit.specialties || []).map((item) => (
                  <span
                    key={item}
                    className="rounded-[6px] bg-white px-2 py-1 text-[12px] font-medium text-[#38362f]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3 rounded-[10px] bg-[#f7f5ef] p-3">
              <p className="text-[11px] font-bold uppercase text-[#77736b]">
                Languages Spoken
              </p>
              <p className="mt-1.5 text-[13px] font-semibold text-[#282722]">
                {(pandit.languages || []).join(", ")}
                {pandit.languages?.includes("Sanskrit") ? " (Fluent)" : ""}
              </p>
            </div>
            <div className="mt-3">
              <p className="mb-2 text-[11px] font-bold uppercase text-[#77736b]">
                Verified Credentials
              </p>
              <div className="grid gap-1.5">
                {(pandit.documents || []).map((document, index) => (
                  <div
                    key={`${document}-${index}`}
                    className="flex min-w-0 items-center gap-2 rounded-[9px] bg-[#f7f5ef] px-2.5 py-2"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-white text-[#94721b]">
                      {index === 0 ? (
                        <FileText size={14} />
                      ) : (
                        <GraduationCap size={14} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-bold text-[#34322c]">
                        {document}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#817b72]">
                        {index === 0
                          ? "Govt Issued ID • 1.8 MB"
                          : "Sampradaya Sanskrit Vishwavidyalaya • 3.2 MB"}
                      </p>
                    </div>
                    <Pill tone={pandit.kyc === "Verified" ? "green" : "amber"}>
                      {pandit.kyc}
                    </Pill>
                    <button
                      type="button"
                      onClick={() => setNotice(`Previewing ${document}`)}
                      className="rounded-[7px] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#49463f] hover:bg-[#fff1d0]"
                    >
                      View
                    </button>
                  </div>
                ))}
                {!pandit.documents?.length && (
                  <p className="text-[12px] text-[#918b81]">
                    No documents uploaded yet.
                  </p>
                )}
              </div>
            </div>
          </Panel>

          <Panel
            title="♟  Offline Team Capability & Service Modes"
            subtitle="Authorized team operations and ritual fulfilment"
          >
            <div className="rounded-[10px] bg-[#f4f0fa] p-3">
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-[7px] bg-white text-[#7b65a9]">
                  <Users size={15} />
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[#5d4b82]">
                    {pandit.teamCapability || pandit.title || "Solo Pandit"}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-[1.4] text-[#777087]">
                    Authorized to orchestrate grand offline anushthan teams,
                    assign assistants, and manage yagya logistics.
                  </p>
                </div>
              </div>
            </div>
            <p className="mb-2 mt-3 text-[11px] font-bold uppercase text-[#77736b]">
              Authorized Service Modes
            </p>
            <div className="grid grid-cols-3 gap-1.5 max-[560px]:grid-cols-1">
              {["Home Visit Puja", "Temple Rituals", "Online E-Puja"].map(
                (mode) => (
                  <div
                    key={mode}
                    className="flex items-center gap-1.5 rounded-[8px] bg-[#f7f5ef] px-2 py-2"
                  >
                    <span
                      className={`grid size-4 shrink-0 place-items-center rounded-[4px] ${serviceModes.includes(mode) ? "bg-[#efb323] text-white" : "bg-[#e8e5de] text-[#aaa49a]"}`}
                    >
                      <Check size={11} />
                    </span>
                    <span className="text-[11px] font-semibold text-[#4b4841]">
                      {mode}
                    </span>
                  </div>
                ),
              )}
            </div>
            <div className="mt-3 rounded-[10px] bg-[#f7f5ef] p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase text-[#77736b]">
                  Dakshina Payout Split
                </p>
                <strong className="text-[12px] text-[#34322c]">
                  {pandit.share}% Pandit • {pandit.adminShare}% Admin
                </strong>
              </div>
              <div className="mt-2 flex h-[6px] overflow-hidden rounded-full bg-[#e5e1d8]">
                <span
                  className="bg-[#efb323]"
                  style={{ width: `${pandit.share}%` }}
                />
                <span
                  className="bg-[#6c6254]"
                  style={{ width: `${pandit.adminShare}%` }}
                />
              </div>
              <p className="mt-2 flex items-start gap-1 text-[11px] leading-[1.4] text-[#817b72]">
                <Info size={11} className="mt-[1px] shrink-0" />
                Automatic Dakshina ledger settlement credited upon ritual
                completion confirmation.
              </p>
            </div>
          </Panel>
        </div>

        <div className="grid min-w-0 gap-4">
          {/* Dispatch availability and discovery visibility controls. */}
          <Panel
            title="▣  Dispatch & Availability Status"
            subtitle="Manage real-time service availability"
            action={
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-[#34322c]">
                  Available for Dispatch
                </span>
                <Switch
                  checked={Boolean(pandit.availability)}
                  label="Available for dispatch"
                  onChange={() =>
                    update({
                      availability: !pandit.availability,
                      status: !pandit.availability ? "Available" : "Offline",
                    })
                  }
                />
              </div>
            }
          >
            <div className="rounded-[10px] bg-[#f7f5ef] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase text-[#77736b]">
                  Current Status
                </p>
                <span className="flex items-center gap-1.5 text-[12px] font-bold text-[#39754a]">
                  <span className="size-1.5 rounded-full bg-[#39754a]" />
                  {pandit.availability
                    ? "Ready for Assignment"
                    : "Not Available for Dispatch"}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-[11px] font-bold uppercase text-[#77736b]">
                  Recent Duty Record
                </p>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#34322c]">
                  {pandit.lastDuty || "No recent duty record"}
                </p>
              </div>
              <div className="mt-3">
                <p className="text-[11px] font-bold uppercase text-[#77736b]">
                  Assigned Operational Zone
                </p>
                <p className="mt-1 flex items-center gap-1 text-[12px] leading-[1.5] text-[#34322c]">
                  <MapPin size={12} />
                  {pandit.city} Metropolitan & Outskirts (Within 30 km radius)
                </p>
              </div>
              <div className="mt-3 border-t border-[#eae6dc] pt-2.5">
                <p className="text-[11px] font-bold uppercase text-[#77736b]">
                  Next Available Slot
                </p>
                <p className="mt-1 flex items-center gap-1 text-[12px] text-[#34322c]">
                  <CheckCircle2 size={12} className="text-[#39754a]" />
                  {pandit.nextSlot || "Not scheduled"}
                </p>
              </div>
            </div>
            <Button
              block
              variant="soft"
              className="mt-3 w-full"
              onClick={() => setDispatchOpen(true)}
            >
              <CalendarDays size={13} /> Assign Direct Offline Dispatch
            </Button>
          </Panel>

          <Panel
            title="✥  Achievement Labels & Visibility"
            subtitle="Platform discovery flags and recognition"
          >
            <div className="mb-3 flex items-center justify-between gap-2 rounded-[9px] bg-[#fff3d9] p-3">
              <div className="flex items-center gap-2">
                <Award size={17} className="text-[#9a741b]" />
                <div>
                  <p className="text-[12px] font-bold text-[#6c5214]">
                    Vedic Master • Top Rated Ritualist
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#8c7746]">
                    Platform highlight badge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setNotice(
                    "Achievement override options are ready in this preview.",
                  )
                }
                className="rounded-[7px] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#49463f] hover:bg-[#fffaf0]"
              >
                Override
              </button>
            </div>
            <p className="mb-1 text-[11px] font-bold uppercase text-[#77736b]">
              Platform Discovery Flags
            </p>
            {[
              {
                key: "featured",
                label: "Featured Pandit",
                note: "Prioritize on App home feed & top ritual recommendations",
              },
              {
                key: "grandLead",
                label: "Grand Anushthan Lead",
                note: "Allow client booking for large 3P / 5P temple ceremonial rites",
              },
              {
                key: "recommended",
                label: "Platform Recommended",
                note: "Auto-boost based on 30-day punctuality & user rating metric",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 border-b border-[#f0ece5] py-3 last:border-0"
              >
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-[#34322c]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-[1.4] text-[#817b72]">
                    {item.note}
                  </p>
                </div>
                <Switch
                  checked={Boolean(pandit[item.key])}
                  label={item.label}
                  onChange={() => update({ [item.key]: !pandit[item.key] })}
                />
              </div>
            ))}
          </Panel>
        </div>
      </div>

      {/* Assigned puja ledger and payout history. */}
      <Panel
        title="♧  Assigned Pujas, Multi-Pandit Dispatch Ledger & Payouts"
        subtitle={`Recent fulfilment history and dakshina settlement for ${pandit.name}`}
        className="mt-4"
        action={
          <div className="flex flex-wrap gap-1">
            {[
              "Recent Pujas",
              "Offline Team Pujas",
              "E-Puja Sessions",
              "Payout History",
            ].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setTab(item)}
                className={`rounded-[7px] px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${tab === item ? "bg-[#efb323] text-[#30240a]" : "bg-[#f7f5ef] text-[#6e695f] hover:bg-[#eee9df]"}`}
              >
                {item}
              </button>
            ))}
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="bg-[#f7f5ef] text-[11px] font-bold uppercase text-[#77736b]">
              <tr>
                {[
                  "Puja ID",
                  "Ritual & Devotee",
                  "Mode & Team Size",
                  "Dakshina & Split",
                  "Status",
                ].map((heading) => (
                  <th key={heading} className="px-3 py-2.5">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeeae2]">
              {filteredLedger.map((item) => (
                <tr key={item.id} className="hover:bg-[#fdfcf9]">
                  <td className="px-3 py-2.5 text-[12px] font-bold text-[#8c6b17]">
                    #{item.id}
                  </td>
                  <td className="px-3 py-2.5 text-[12px] font-semibold text-[#34322c]">
                    {item.ritual}
                    <p className="mt-0.5 text-[11px] font-normal text-[#817b72]">
                      Devotee: {item.devotee}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex rounded-full bg-[#f0efeb] px-2 py-1 text-[11px] font-semibold text-[#555148]">
                      {item.mode.includes("Online") && (
                        <Video size={10} className="mr-1" />
                      )}
                      {item.mode}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[12px] font-bold text-[#34322c]">
                    {money(item.dakshina)}
                    <p className="mt-0.5 text-[11px] font-normal text-[#817b72]">
                      {item.split}
                    </p>
                  </td>
                  <td className="px-3 py-2.5">
                    <Pill tone="green">● {item.status}</Pill>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-[#817b72]">
            Showing {filteredLedger.length} of {pandit.pujas} puja ledger
            entries for {pandit.name}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="grid size-7 place-items-center rounded-[7px] bg-[#f7f5ef] text-[12px]"
              aria-label="Previous page"
            >
              ‹
            </button>
            {[1, 2, 3, "…", 78].map((page) => (
              <button
                type="button"
                key={page}
                onClick={() =>
                  setNotice(`Ledger page ${page} selected in preview.`)
                }
                className={`grid size-7 place-items-center rounded-[7px] text-[12px] ${page === 1 ? "bg-[#efb323] font-bold text-[#30240a]" : "bg-[#f7f5ef] text-[#514d46] hover:bg-[#eee9df]"}`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="grid size-7 place-items-center rounded-[7px] bg-[#f7f5ef] text-[12px]"
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        </div>
      </Panel>

      {/* Dispatch assignment dialog and scheduling fields. */}
      {dispatchOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDispatchOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dispatch-title"
            className="w-full max-w-[420px] rounded-[15px] bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="dispatch-title"
                className="text-[15px] font-bold text-[#302e2a]"
              >
                Assign Direct Offline Dispatch
              </h2>
              <button
                type="button"
                onClick={() => setDispatchOpen(false)}
                className="grid size-8 place-items-center rounded-full bg-[#f8f6f2]"
              >
                <X size={15} />
              </button>
            </div>
            <p className="mt-1 text-[12px] text-[#918b81]">
              Create a preview assignment for {pandit.name}.
            </p>
            <label className="mt-4 grid gap-1.5 text-[12px] font-semibold text-[#6d685f]">
              SERVICE MODE
              <select
                value={dispatchMode}
                onChange={(event) => setDispatchMode(event.target.value)}
                className="h-10 rounded-[8px] border border-[#e8e2d8] px-3 text-[13px]"
              >
                {serviceModes.map((mode) => (
                  <option key={mode}>{mode}</option>
                ))}
              </select>
            </label>
            <label className="mt-3 grid gap-1.5 text-[12px] font-semibold text-[#6d685f]">
              ASSIGNMENT DATE
              <input
                type="date"
                value={dispatchDate}
                onChange={(event) => setDispatchDate(event.target.value)}
                className="h-10 rounded-[8px] border border-[#e8e2d8] px-3 text-[13px]"
              />
            </label>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDispatchOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  update({
                    lastDuty: `${dispatchMode} assigned for ${dispatchDate}`,
                    status: "On Puja Duty",
                    availability: false,
                  });
                  setDispatchOpen(false);
                  setNotice(
                    "Dispatch assignment added to the frontend preview.",
                  );
                }}
              >
                Confirm Assignment
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
