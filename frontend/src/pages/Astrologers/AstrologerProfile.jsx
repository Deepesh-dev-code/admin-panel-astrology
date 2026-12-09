import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowRight,
  AudioLines,
  FileText,
  MessageCircle,
  Pause,
  Play,
  Save,
  ShieldCheck,
} from "lucide-react";
import { Button, PageHeading, Panel, Pill } from "./components/ui";
// Click-to-edit single-value control used throughout the profile panels.
function InlineField({
  value,
  onChange,
  className = "",
  inputClassName = "",
  type = "text",
  options,
}) {
  const [editing, setEditing] = useState(false);

  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => setEditing(true)}
        className={`cursor-text border-0 bg-transparent p-0 text-left ${className}`}
      >
        {value}
      </button>
    );
  }

  const controlClass = `min-w-0 rounded-[6px] border border-[#e5ad2b] bg-white px-2 py-1 text-[12px] font-semibold text-[#393630] outline-none focus:ring-2 focus:ring-[#f3ad1d]/20 ${inputClassName}`;
  if (options) {
    return (
      <select
        autoFocus
        aria-label="Edit profile field"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={() => setEditing(false)}
        className={controlClass}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  return (
    <input
      autoFocus
      aria-label="Edit profile field"
      type={type}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      onBlur={() => setEditing(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter") event.currentTarget.blur();
      }}
      className={controlClass}
    />
  );
}

// Click-to-edit multi-select control for category and language assignments.
function InlineMultiField({
  value,
  options,
  onChange,
  displayValue,
  className = "",
}) {
  const [editing, setEditing] = useState(false);

  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => setEditing(true)}
        className={`cursor-text border-0 bg-transparent p-0 text-left ${className}`}
      >
        {(displayValue ?? value.join(", ")) || "None"}
      </button>
    );
  }

  return (
    <div
      className="mt-1 flex flex-wrap gap-1.5"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setEditing(false);
      }}
    >
      {options.map((option) => {
        const selected = value.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() =>
              onChange(
                selected
                  ? value.filter((item) => item !== option.value)
                  : [...value, option.value],
              )
            }
            className={`cursor-pointer rounded-full border px-2 py-1 text-[10px] transition-colors ${selected ? "border-[#f0c05a] bg-[#fff4d9] text-[#9b6908]" : "border-[#e8e2d8] bg-white text-[#77736c]"}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

// Inline status selector that displays the current value as a pill.
function InlinePillField({ value, onChange, tone, options }) {
  const [editing, setEditing] = useState(false);
  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => setEditing(true)}
        className="cursor-pointer border-0 bg-transparent p-0"
      >
        <Pill tone={tone}>{value}</Pill>
      </button>
    );
  }
  return (
    <select
      autoFocus
      aria-label="Edit status"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={() => setEditing(false)}
      className="rounded-full border border-[#e5ad2b] bg-white px-2 py-1 text-[10px] font-semibold text-[#393630] outline-none focus:ring-2 focus:ring-[#f3ad1d]/20"
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

export default function AstrologerProfile({
  astrologers,
  categories,
  setAstrologers,
}) {
  const { astrologerId } = useParams();
  const a = astrologers.find((x) => x.id === astrologerId);
  // Keep unsaved field edits separate until the save action is selected.
  const [tab, setTab] = useState("Recent Consultations");
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState({});
  const [draftId, setDraftId] = useState(astrologerId);
  if (draftId !== astrologerId) {
    setDraftId(astrologerId);
    setDraft({});
  }
  if (!a) return <main className="p-8 text-sm">Astrologer not found.</main>;
  const profile = { ...a, ...draft };
  const catNames = profile.categories
    .map((id) => categories.find((c) => c.id === id)?.name)
    .filter(Boolean);
  const setValue = (key, value) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };
  // Apply profile updates to the shared astrologer collection.
  function updateAstrologer(id, updates) {
    setAstrologers((current) =>
      current.map((astrologer) =>
        astrologer.id === id ? { ...astrologer, ...updates } : astrologer,
      ),
    );
  }
  const toggle = () => {
    updateAstrologer(a.id, {
      status: a.status === "Suspended" ? "Offline" : "Suspended",
    });
  };
  // Normalize edited values before saving the profile to shared state.
  const saveChanges = () => {
    const changes = { ...draft };
    if (changes.rate !== undefined) changes.rate = Number(changes.rate) || 0;
    if (changes.experience !== undefined)
      changes.experience = Number(changes.experience) || 0;
    if (changes.name !== undefined)
      changes.avatar =
        changes.name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0] || "")
          .join("")
          .toUpperCase() || "NA";
    if (changes.location !== undefined) changes.city = changes.location;
    if (changes.kycDocuments)
      changes.kycDocuments = { ...a.kycDocuments, ...changes.kycDocuments };
    updateAstrologer(a.id, changes);
    setDraft({});
    setSaved(true);
  };
  const languages = [
    ...new Set([
      "Hindi",
      "English",
      "Sanskrit",
      "Tamil",
      "Marathi",
      "Malayalam",
      "Bengali",
      "Bhojpuri",
      ...profile.languages,
    ]),
  ].map((value) => ({ value, label: value }));
  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));
  const tabs = [
    "Recent Consultations",
    "Boosted Split Ledger",
    "Discount Campaigns",
    "Payout History",
  ];
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3">
      {/* Page actions and editable profile summary. */}
      <PageHeading
        title="Astrologer Profile & Controls"
        description="Manage verification documents, consultation rates, profile visibility, boost settings, achievement labels, and consultation earnings."
        back="/astrologers"
        actions={
          <>
            <Button variant="outline" onClick={() => {}}>
              {" "}
              <MessageCircle size={13} /> Send Message
            </Button>
            <Button variant="danger" onClick={toggle}>
              {a.status === "Suspended" ? "Reactivate" : "Suspend"}
            </Button>
            <Button onClick={saveChanges}>
              <Save size={13} /> {saved ? "Changes Saved" : "Save Changes"}
            </Button>
          </>
        }
      />
      <Panel className="mb-4 !p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid size-[54px] shrink-0 place-items-center rounded-full border border-[#f0d89f] bg-[#fff4d9] text-[15px] font-bold text-[#a87408]">
            {draft.name !== undefined
              ? draft.name
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0] || "")
                  .join("")
                  .toUpperCase() || "NA"
              : a.avatar}
          </div>
          <div className="min-w-[170px] flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-[21px] font-bold tracking-[-.4px] text-[#292722]">
                <InlineField
                  value={profile.name}
                  onChange={(value) => setValue("name", value)}
                  className="m-0 text-[21px] font-bold tracking-[-.4px] text-[#292722]"
                />
              </h2>
              <Pill tone={a.status === "Online" ? "green" : "neutral"}>
                {a.status}
              </Pill>
            </div>
            <p className="mt-1 text-[12px] text-[#89847c]">
              {a.id} ·{" "}
              <InlineField
                type="number"
                value={profile.experience}
                onChange={(value) => setValue("experience", value)}
                className="text-[12px] text-[#89847c]"
                inputClassName="w-16"
              />{" "}
              Yrs Experience ·{" "}
              <InlineField
                value={profile.location}
                onChange={(value) => setValue("location", value)}
                className="text-[12px] text-[#89847c]"
                inputClassName="w-40"
              />
            </p>
            <p className="mt-1 text-[11px] text-[#a19a8f]">Joined {a.joined}</p>
          </div>
          <div className="grid grid-cols-4 gap-5 max-[700px]:grid-cols-2 max-[700px]:w-full">
            {[
              [
                "PER-MINUTE RATE",
                <>
                  <span>₹</span>
                  <InlineField
                    type="number"
                    value={profile.rate}
                    onChange={(value) => setValue("rate", value)}
                    className="text-[18px] font-bold text-[#302e2a]"
                    inputClassName="w-20"
                  />
                </>,
              ],
              ["RATING & LEVEL", `${a.rating} ★`],
              ["TOTAL CONSULTS", a.consultations.toLocaleString("en-IN")],
              ["NET EARNINGS", `₹${a.earnings.toLocaleString("en-IN")}`],
            ].map(([l, v]) => (
              <div key={l}>
                <p className="text-[10px] font-bold text-[#918b81]">{l}</p>
                <strong className="mt-1 block text-[18px] font-bold text-[#302e2a]">
                  {typeof v === "string" ? v.replaceAll('"', "") : v}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </Panel>
      <div className="grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
        {/* Editable profile details, categories, languages, and KYC documents. */}
        <Panel
          title="Profile, Expertise & KYC Documents"
          subtitle="Verified contact information and consultation credentials"
        >
          <div className="grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
            {[
              [
                "REGISTERED MOBILE",
                <InlineField
                  value={profile.mobile}
                  onChange={(value) => setValue("mobile", value)}
                  className="mt-1 text-[12px] font-semibold text-[#393630]"
                />,
              ],
              [
                "EMAIL ADDRESS",
                <InlineField
                  type="email"
                  value={profile.email}
                  onChange={(value) => setValue("email", value)}
                  className="mt-1 text-[12px] font-semibold text-[#393630]"
                />,
              ],
              [
                "EXPERTISE",
                <InlineField
                  value={profile.expertise}
                  onChange={(value) => setValue("expertise", value)}
                  className="mt-1 text-[12px] font-semibold text-[#393630]"
                />,
              ],
            ].map(([l, v]) => (
              <div key={l} className="rounded-[8px] bg-[#faf9f6] p-3">
                <p className="text-[10px] font-bold text-[#938d83]">{l}</p>
                {v}
              </div>
            ))}
            <div className="rounded-[8px] bg-[#faf9f6] p-3">
              <p className="text-[10px] font-bold text-[#938d83]">
                ASSIGNED CATEGORIES
              </p>
              <InlineMultiField
                value={profile.categories}
                options={categoryOptions}
                displayValue={catNames.join(", ")}
                onChange={(value) => setValue("categories", value)}
                className="mt-1 text-[12px] font-semibold text-[#393630]"
              />
            </div>
            <div className="rounded-[8px] bg-[#faf9f6] p-3">
              <p className="text-[10px] font-bold text-[#938d83]">
                FLUENT LANGUAGES
              </p>
              <InlineMultiField
                value={profile.languages}
                options={languages}
                onChange={(value) => setValue("languages", value)}
                className="mt-1 text-[12px] font-semibold text-[#393630]"
              />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-[8px] border border-[#eee9e1] p-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[#159d66]" />
              <div>
                <InlineField
                  value={
                    profile.kycDocuments?.identity ?? "PAN_Aadhaar_KYC.pdf"
                  }
                  onChange={(value) =>
                    setValue("kycDocuments", {
                      ...profile.kycDocuments,
                      identity: value,
                    })
                  }
                  className="text-[12px] font-bold text-[#302e2a]"
                />
                <p className="text-[11px] text-[#918b81]">
                  Verified identity proof
                </p>
              </div>
            </div>
            <InlinePillField
              value={profile.kyc}
              onChange={(value) => setValue("kyc", value)}
              tone="green"
              options={["Pending", "Matched", "Verified", "Rejected"]}
            />
          </div>
          <div className="mt-2 flex items-center justify-between rounded-[8px] border border-[#eee9e1] p-3">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-[#c58a12]" />
              <div>
                <InlineField
                  value={
                    profile.kycDocuments?.qualification ??
                    "Jyotish_Qualification_Certificate.pdf"
                  }
                  onChange={(value) =>
                    setValue("kycDocuments", {
                      ...profile.kycDocuments,
                      qualification: value,
                    })
                  }
                  className="text-[12px] font-bold text-[#302e2a]"
                />
                <p className="text-[11px] text-[#918b81]">Verified diploma</p>
              </div>
            </div>
            <Button variant="outline">View</Button>
          </div>
        </Panel>
        {/* Boost placement and revenue split controls. */}
        <Panel
          title="Profile Boost & Revenue Split"
          subtitle="Campaign placement and platform commission"
        >
          <div className="flex items-center justify-between rounded-lg bg-[#faf9f6] p-3">
            <div>
              <p className="text-[12px] font-bold">Profile Boost Active</p>
              <p className="mt-1 text-[11px] text-[#918b81]">
                <InlineField
                  type="number"
                  value={100 - Number(profile.share ?? 30)}
                  onChange={(value) => setValue("share", 100 - Number(value))}
                  className="text-[11px] text-[#918b81]"
                  inputClassName="w-12"
                />
                % platform / {Number(profile.share ?? 30)}% astrologer campaign
                model
              </p>
            </div>
            <button
              type="button"
              aria-label="Toggle profile boost"
              aria-pressed={Boolean(profile.boostActive)}
              onClick={() => {
                setValue("boostActive", !profile.boostActive);
                setValue(
                  "boost",
                  !profile.boostActive ? "Boosted 70/30" : "Standard",
                );
              }}
              className={`h-5 w-9 cursor-pointer rounded-full p-0.5 ${profile.boostActive ? "bg-[#efad1d]" : "bg-[#d8d4cc]"}`}
            >
              <span
                className={`block size-4 rounded-full bg-white transition-transform ${profile.boostActive ? "translate-x-4" : ""}`}
              />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              ["PLACEMENT SLOT", "Featured · Home Page & Priority Search"],
              ["CAMPAIGN VALIDITY", "01 Nov 2026 – 30 Nov 2026"],
              ["BOOSTED SESSIONS", "142 Consults Completed"],
              ["GROSS BOOST REVENUE", "₹68,400"],
            ].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-[#faf9f6] p-3">
                <p className="text-[10px] font-bold text-[#938d83]">{l}</p>
                <p className="mt-1 text-[12px] font-semibold text-[#393630]">
                  {v}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-[11px]">
              <span>
                Platform Cut ({100 - Number(profile.share ?? 30)}%): ₹
                {Math.round(
                  (68400 * (100 - Number(profile.share ?? 30))) / 100,
                ).toLocaleString("en-IN")}
              </span>
              <span>
                Astrologer Share ({Number(profile.share ?? 30)}%): ₹
                {Math.round(
                  (68400 * Number(profile.share ?? 30)) / 100,
                ).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="mt-1 flex h-2 overflow-hidden rounded-full bg-[#eee9e1]">
              <span
                className="bg-[#efb52e]"
                style={{ width: `${100 - Number(profile.share ?? 30)}%` }}
              />
              <span
                className="bg-[#9a79d8]"
                style={{ width: `${Number(profile.share ?? 30)}%` }}
              />
            </div>
          </div>
        </Panel>
        {/* Introduction audio status and playback controls. */}
        <Panel
          title="Introduction Audio (30 Sec Public Bio)"
          subtitle="Approved audio displayed on seeker discovery cards"
          action={
            <InlinePillField
              value={profile.intro}
              onChange={(value) => setValue("intro", value)}
              tone={profile.intro === "Approved & Live" ? "green" : "amber"}
              options={[
                "Approved & Live",
                "Pending Review",
                "Action Required",
                "Rejected",
              ]}
            />
          }
        >
          <div className="flex flex-wrap items-center gap-3 rounded-lg bg-[#faf9f6] p-3">
            <button
              onClick={() => setPlaying(!playing)}
              className="grid size-8 place-items-center rounded-full bg-[#f3ad1d] text-[#21190a]"
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <AudioLines size={80} className="text-[#d6b65f]" />
            <span className="ml-auto text-[11px] text-[#77736c]">
              00:12 / 00:30
            </span>
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <Button variant="outline">Request Re-upload</Button>
            <Button variant="danger">Remove</Button>
          </div>
        </Panel>
        {/* Achievement labels and visibility overrides. */}
        <Panel
          title="Achievement Labels & Listing Controls"
          subtitle="Admin visibility and tag overrides"
        >
          <div className="flex flex-wrap gap-2">
            {[
              "Level 4 · 80+ Qualifying Ratings",
              "Featured Astrologer",
              "Top Listing",
              "Recommended",
              "Celebrity",
            ].map((x, i) => (
              <button
                key={x}
                onClick={(e) => e.currentTarget.classList.toggle("ring-2")}
                className={`rounded-full border px-3 py-2 text-[11px] font-bold ${i === 0 ? "border-[#f1d18a] bg-[#fff5df] text-[#a97913]" : "border-[#e8e2d8] text-[#77736c]"}`}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline">Assign / Override Label</Button>
            <Button variant="outline">Edit Listing Controls</Button>
          </div>
        </Panel>
      </div>
      {/* Consultation, boost, payout, and campaign history. */}
      <Panel
        className="mt-4"
        title="Consultations, Boost Ledger & Discount Offers"
        subtitle="Live ledger of all consultation earnings, payouts, and promotional campaigns"
      >
        <div className="mb-3 flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-[8px] px-3 py-2 text-[11px] font-bold ${tab === t ? "bg-[#f3ad1d] text-[#21190a]" : "bg-[#f8f6f2] text-[#77736c]"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">
            <thead className="border-b border-[#eee9e1] text-[10px] font-bold uppercase text-[#89847c]">
              <tr>
                {[
                  "SESSION ID",
                  "CUSTOMER & TYPE",
                  "DURATION",
                  "GROSS & SPLIT",
                  "STATUS",
                ].map((x) => (
                  <th className="px-3 py-3" key={x}>
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1eee8]">
              {[
                [
                  "#BST-4410",
                  "Ananya Patel · Boosted Audio Call",
                  "20 mins",
                  "₹900 (₹630 Admin / ₹270 Astro)",
                  "Settled",
                ],
                [
                  "#CNS-9408",
                  "Rajesh Sharma · Standard Vedic Chat",
                  "15 mins",
                  "₹675 (Standard Commission)",
                  "Completed",
                ],
                [
                  "#BST-4395",
                  "Vikram Singh · Boosted Kundli Call",
                  "25 mins",
                  "₹1,125 (₹787 Admin / ₹338 Astro)",
                  "Settled",
                ],
                [
                  "#CNS-9381",
                  "Priya Nair · Standard Chat",
                  "12 mins",
                  "₹540 (Standard Commission)",
                  "Completed",
                ],
              ].map((r) => (
                <tr key={r[0]} className="text-[11px] text-[#625e57]">
                  {r.map((v, i) => (
                    <td key={i} className="px-3 py-3">
                      {i === 4 ? <Pill tone="green">{v}</Pill> : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex justify-end">
          <Button variant="outline">
            View All Consultation Logs (
            {a.consultations.toLocaleString("en-IN")}) <ArrowRight size={12} />
          </Button>
        </div>
      </Panel>
    </main>
  );
}
