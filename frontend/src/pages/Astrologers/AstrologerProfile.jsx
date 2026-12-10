import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  Check,
  ChevronDown,
  FileText,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Save,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { Button, PageHeading, Panel, Pill } from "./components/ui";

const transactions = [
  ["#BST-4410", "Ananya Patel", "Boosted Audio Call", "20 mins", "₹900", "₹630 Admin / ₹270 Astro", "Settled", true],
  ["#CNS-9408", "Rajesh Sharma", "Standard Vedic Chat", "15 mins", "₹675", "Standard Commission", "Completed", false],
  ["#BST-4395", "Vikram Singh", "Boosted Kundli Call", "25 mins", "₹1,125", "₹787 Admin / ₹338 Astro", "Settled", true],
  ["#CNS-9381", "Priya Nair", "Standard Chat", "12 mins", "₹540", "Standard Commission", "Completed", false],
];

const tabs = [
  "Recent Consultations",
  "Boosted Split Ledger",
  "Discount Campaigns",
  "Payout History",
];

const labels = [
  "Featured Astrologer",
  "Top Listing",
  "Recommended",
  "Celebrity",
];

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function InfoTile({ label, children, className = "" }) {
  return (
    <div className={`min-w-0 rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] p-3 ${className}`}>
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[.02em] text-[#938d83]">
        {label}
      </p>
      <div className="break-words text-[12px] font-semibold leading-[1.5] text-[#393630]">
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="mb-3 flex items-start justify-between gap-3 border-b border-[#eee9e1] pb-3">
      <div className="flex min-w-0 items-start gap-2">
        {Icon && (
          <span className="grid size-8 shrink-0 place-items-center rounded-[9px] border border-[#f0e2bf] bg-[#fff8e9] text-[#b27b0b]">
            <Icon size={16} />
          </span>
        )}
        <div className="min-w-0">
          <h2 className="m-0 text-[14px] font-bold text-[#302e2a]">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[11px] leading-[1.45] text-[#918b81]">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export default function AstrologerProfile({
  astrologers,
  categories,
  setAstrologers,
}) {
  const { astrologerId } = useParams();
  const a = astrologers.find((item) => item.id === astrologerId);
  const [tab, setTab] = useState("Recent Consultations");
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const [draft, setDraft] = useState({});

  useEffect(() => {
    setDraft({});
    setSaved(false);
    setTab("Recent Consultations");
    setPlaying(false);
  }, [astrologerId]);

  if (!a) return <main className="p-8 text-sm text-[#625e57]">Astrologer not found.</main>;

  const profile = { ...a, ...draft };
  const categoryNames = (a.categories || [])
    .map((id) => categories.find((category) => category.id === id)?.name)
    .filter(Boolean);
  const share = Number(profile.share ?? 30);
  const platformShare = 100 - share;
  const boostRevenue = 68400;
  const isBoosted = Boolean(profile.boostActive);

  const updateAstrologer = (id, updates) => {
    setAstrologers((current) =>
      current.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  };

  const toggleStatus = () => {
    updateAstrologer(a.id, {
      status: a.status === "Suspended" ? "Offline" : "Suspended",
    });
  };

  const saveChanges = () => {
    if (Object.keys(draft).length) updateAstrologer(a.id, draft);
    setDraft({});
    setSaved(true);
  };

  const toggleBoost = () => {
    const boostActive = !isBoosted;
    setDraft((current) => ({
      ...current,
      boostActive,
      boost: boostActive ? "Boosted 70/30" : "Standard",
    }));
    setSaved(false);
  };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pb-8 pt-5 max-[820px]:px-4 max-[560px]:px-3">
      <PageHeading
        title="Astrologer Profile & Controls"
        description="Manage verification documents, consultation rates, profile visibility, boost settings, achievement labels, and consultation earnings."
        back="/astrologers"
        actions={
          <>
            <Button variant="outline" onClick={() => {}}>
              <MessageCircle size={13} /> Send Message
            </Button>
            <Button variant="danger" onClick={toggleStatus}>
              {a.status === "Suspended" ? "Reactivate" : "Suspend"}
            </Button>
            <Button onClick={saveChanges}>
              <Save size={13} /> {saved ? "Changes Saved" : "Save Changes"}
            </Button>
          </>
        }
      />

      <section className="mb-4 rounded-[12px] border border-[#e9e3d9] bg-white p-5 shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid size-[58px] shrink-0 place-items-center rounded-full border border-[#f0d89f] bg-[#fff6e2] text-[17px] font-bold text-[#a87408]">
            {a.avatar}
          </div>
          <div className="min-w-[190px] flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-[20px] font-bold tracking-[-.35px] text-[#292722]">
                {a.name}
              </h2>
              <Pill tone={a.status === "Online" ? "green" : "neutral"}>
                <span className="mr-1 inline-block size-1.5 rounded-full bg-current" />
                {a.status}
              </Pill>
            </div>
            {profile.boost && profile.boost !== "Standard" && (
              <div className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#e4d9ef] bg-[#f4effa] px-2.5 py-1 text-[10px] font-bold text-[#72569a]">
                <Star size={11} fill="currentColor" /> {profile.boost}
              </div>
            )}
            <p className="mt-1.5 text-[11px] text-[#77736c]">
              <strong className="text-[#302e2a]">#{a.id}</strong>
              <span className="mx-2">•</span>
              {a.experience} Yrs Experience
              <span className="mx-2">•</span>
              {a.location || a.city}
            </p>
            <p className="mt-1 text-[11px] text-[#a19a8f]">Joined {a.joined}</p>
          </div>

          <div className="grid min-w-[390px] flex-[1.1] grid-cols-4 divide-x divide-[#eee9e1] max-[700px]:min-w-0 max-[700px]:w-full max-[700px]:grid-cols-2 max-[700px]:gap-y-4 max-[700px]:divide-x-0">
            {[
              ["PER-MINUTE RATE", <>{formatCurrency(a.rate)} <span className="text-[10px] font-normal text-[#918b81]">/ min</span></>],
              ["RATING & LEVEL", <><span className="text-[#e9ad24]">★</span> {a.rating} <span className="text-[10px] font-normal text-[#918b81]">(Level 4)</span></>],
              ["TOTAL CONSULTS", Number(a.consultations || 0).toLocaleString("en-IN")],
              ["NET EARNINGS", formatCurrency(a.earnings)],
            ].map(([label, value]) => (
              <div key={label} className="min-w-0 px-3 first:pl-0 max-[700px]:pl-0">
                <p className="text-[9px] font-bold leading-[1.4] text-[#918b81]">{label}</p>
                <strong className="mt-1 block break-words text-[18px] font-bold leading-tight text-[#302e2a]">{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 items-start gap-4 max-[900px]:grid-cols-1">
        <Panel className="!p-4">
          <SectionTitle
            icon={Users}
            title="Profile, Expertise & KYC Documents"
            subtitle="Verified contact information and consultation credentials"
            action={<span className="whitespace-nowrap rounded border border-[#cfe2d4] bg-[#edf6ef] px-2 py-1 text-[10px] font-semibold text-[#477b59]">KYC {a.kyc === "Verified" ? "100% Verified" : a.kyc}</span>}
          />
          <div className="grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
            <InfoTile label="REGISTERED MOBILE">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>{a.mobile}</span>
                <span className="rounded border border-[#cfe2d4] bg-white px-1.5 py-0.5 text-[9px] font-medium text-[#477b59]">Verified</span>
              </div>
            </InfoTile>
            <InfoTile label="EMAIL ADDRESS">{a.email}</InfoTile>
            <InfoTile label="ASSIGNED CATEGORIES">{categoryNames.join(", ") || "None"}</InfoTile>
            <InfoTile label="FLUENT LANGUAGES">{(a.languages || []).join(", ") || "None"}</InfoTile>
          </div>

          <div className="mb-2 mt-4 flex items-center justify-between gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[.04em] text-[#918b81]">Verified credentials & documents</p>
            <Pill tone="green"><BadgeCheck size={11} className="mr-1" /> {a.kyc}</Pill>
          </div>
          <div className="grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
            {[
              ["PAN_Aadhaar_KYC.pdf", "Verified ID Proof", ShieldCheck],
              ["Jyotish_Qualification_Certificate.pdf", "Verified Diploma", FileText],
            ].map(([name, description, Icon]) => (
              <div key={name} className="flex min-w-0 items-center gap-2 rounded-[9px] border border-[#eee9e1] bg-white p-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#faf8f3] text-[#c58a12]"><Icon size={15} /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-bold text-[#302e2a]">{name}</p>
                  <p className="text-[9px] text-[#477b59]">{description}</p>
                </div>
                <Button variant="outline" className="!min-h-[29px] !px-2.5 !py-1 !text-[10px]">View</Button>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="!p-4">
          <SectionTitle
            icon={Star}
            title="Profile Boost & Revenue Split"
            subtitle={`SOP ${platformShare}% Admin / ${share}% Astrologer campaign model`}
            action={
              <button
                type="button"
                aria-label="Toggle profile boost"
                aria-pressed={isBoosted}
                onClick={toggleBoost}
                className="inline-flex shrink-0 items-center gap-2 text-[11px] font-bold text-[#302e2a]"
              >
                {isBoosted ? "Boost Active" : "Boost Inactive"}
                <span className={`relative inline-flex h-5 w-9 rounded-full p-0.5 transition-colors ${isBoosted ? "bg-[#efad1d]" : "bg-[#d8d4cc]"}`}>
                  <span className={`size-4 rounded-full bg-white shadow-sm transition-transform ${isBoosted ? "translate-x-4" : "translate-x-0"}`} />
                </span>
              </button>
            }
          />
          <div className="grid grid-cols-2 gap-2">
            <InfoTile label="PLACEMENT SLOT">Featured • Home Page & Priority Search</InfoTile>
            <InfoTile label="CAMPAIGN VALIDITY">01 Nov 2026 – 30 Nov 2026</InfoTile>
            <InfoTile label="BOOSTED SESSIONS">142 Consults Completed</InfoTile>
            <InfoTile label="GROSS BOOST REVENUE">
              <span>{formatCurrency(boostRevenue)}</span>
              <span className="ml-1 text-[9px] font-normal text-[#918b81]">({formatCurrency(boostRevenue * platformShare / 100)} Admin • {formatCurrency(boostRevenue * share / 100)} Astro)</span>
            </InfoTile>
          </div>
          <div className="mt-3 rounded-[9px] border border-[#e4d9ef] bg-[#faf7fd] p-2.5">
            <div className="mb-1.5 flex flex-wrap justify-between gap-2 text-[10px] font-bold">
              <span className="text-[#51436c]">Platform Cut ({platformShare}%): <span className="text-[#9b710e]">{formatCurrency(boostRevenue * platformShare / 100)}</span></span>
              <span className="text-[#72569a]">Astrologer Share ({share}%): {formatCurrency(boostRevenue * share / 100)}</span>
            </div>
            <div className="flex h-2 overflow-hidden rounded-full bg-[#eee9e1]">
              <span className="bg-[#efb52e]" style={{ width: `${platformShare}%` }} />
              <span className="bg-[#8060aa]" style={{ width: `${share}%` }} />
            </div>
          </div>
        </Panel>

        <Panel className="!p-4">
          <SectionTitle
            icon={Mic}
            title="Introduction Audio (30 Sec Public Bio)"
            subtitle="Audition clip played on seeker discovery cards"
            action={<Pill tone="green"><span className="mr-1 inline-block size-1.5 rounded-full bg-current" /> {a.intro || "Approved & Live"}</Pill>}
          />
          <div className="rounded-[10px] border border-[#eee9e1] bg-[#faf9f6] p-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={playing ? "Pause introduction audio" : "Play introduction audio"}
                onClick={() => setPlaying((value) => !value)}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f3ad1d] text-[#21190a]"
              >
                {playing ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
              </button>
              <div className="flex h-8 min-w-0 flex-1 items-center gap-[3px]" aria-label="Audio waveform">
                {Array.from({ length: 34 }, (_, index) => (
                  <span key={index} className={`w-[3px] rounded-full ${index < 14 ? "bg-[#e5a916]" : "bg-[#d9d5cc]"}`} style={{ height: `${7 + ((index * 13) % 22)}px` }} />
                ))}
              </div>
              <span className="shrink-0 text-[10px] font-bold tabular-nums text-[#393630]">00:12 / 00:30</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#eae5dc] pt-2 text-[9px] text-[#918b81]">
              <span>Recorded: 15 Mar 2025 • High Quality AAC</span>
              <span className="flex items-center gap-3">
                <button type="button" className="font-semibold text-[#77736c]">Request Re-upload</button>
                <button type="button" className="font-semibold text-[#c34f40]">Remove</button>
              </span>
            </div>
          </div>
        </Panel>

        <Panel className="!p-4">
          <SectionTitle
            icon={Star}
            title="Achievement Labels & Listing Controls"
            subtitle="Public badges & search ranking multipliers"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] p-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0d89f] bg-[#fff6e2] px-2.5 py-1.5 text-[10px] font-bold text-[#a97913]">
              <Star size={11} fill="currentColor" /> Level 4 • 80+ Qualifying Ratings
            </span>
            <Button variant="outline" className="!min-h-[30px] !px-2.5 !py-1 !text-[10px]">
              Assign / Override Label <ChevronDown size={12} />
            </Button>
          </div>
          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[.04em] text-[#918b81]">Admin visibility & tag overrides</p>
          <div className="flex flex-wrap gap-2">
            {labels.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={(event) => event.currentTarget.classList.toggle("ring-2")}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold ${index < 2 ? "border-[#efb52e] bg-[#f3ad1d] text-[#30220a]" : "border-[#e8e2d8] bg-[#faf9f6] text-[#77736c]"}`}
              >
                {index < 2 && <Check size={11} className="mr-1 inline" />}
                {index >= 2 && "+ "}{label}
              </button>
            ))}
          </div>
        </Panel>
      </div>

      <Panel className="mt-4 !p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-4 py-3">
          <div>
            <h2 className="m-0 text-[14px] font-bold text-[#302e2a]">Consultations, Boost Ledger & Discount Offers</h2>
            <p className="mt-1 text-[11px] text-[#918b81]">Live ledger of all client interactions, split payouts, and promotional campaigns</p>
          </div>
          <div className="flex max-w-full gap-1 overflow-x-auto rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] p-1">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`shrink-0 rounded-[7px] px-3 py-2 text-[10px] font-semibold transition-colors ${tab === item ? "bg-[#f3ad1d] text-[#21190a]" : "text-[#625e57] hover:bg-white"}`}
              >
                {item}{item === "Discount Campaigns" ? " (1)" : ""}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead className="border-b border-[#eee9e1] bg-[#faf9f6] text-[9px] font-bold uppercase tracking-[.03em] text-[#89847c]">
              <tr>
                {["SESSION ID", "CUSTOMER & TYPE", "DURATION", "GROSS & SPLIT", "STATUS"].map((heading) => (
                  <th key={heading} className="px-4 py-3">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1eee8]">
              {transactions.map((row) => (
                <tr key={row[0]} className="text-[10px] text-[#625e57]">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#302e2a]">{row[0]}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-[#302e2a]">{row[1]}</div>
                    <span className={`mt-1 inline-block rounded border px-1.5 py-0.5 text-[9px] ${row[7] ? "border-[#e4d9ef] bg-[#f4effa] text-[#72569a]" : "border-[#e8e2d8] bg-[#faf9f6] text-[#77736c]"}`}>{row[2]}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">{row[3]}</td>
                  <td className="px-4 py-3">
                    <strong className="text-[#302e2a]">{row[4]}</strong>
                    <span className="ml-1 text-[9px] text-[#918b81]">({row[5]})</span>
                  </td>
                  <td className="px-4 py-3"><Pill tone="green">{row[6]}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e1] px-4 py-3">
          <span className="text-[10px] text-[#918b81]">Showing 4 most recent transactions for {a.name}</span>
          <button type="button" className="inline-flex items-center gap-1 text-[10px] font-bold text-[#d49a13]">
            View All Consultation Logs ({Number(a.consultations || 0).toLocaleString("en-IN")}) <ArrowRight size={12} />
          </button>
        </div>
      </Panel>
    </main>
  );
}
