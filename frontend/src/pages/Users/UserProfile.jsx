import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Check,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet as WalletIcon,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Badge from "../../components/common/Badge";
import Card from "../../components/common/Card";
import { usersData } from "./data/usersData";

const money = new Intl.NumberFormat("en-IN");
const historyTabs = [
  "Consultations",
  "Puja Bookings",
  "Store Orders",
  "Wallet Logs",
];
const historyStatusTones = {
  Completed: "green",
  Confirmed: "green",
  Delivered: "green",
  Dispatched: "blue",
  Pending: "amber",
  Credit: "green",
  Debit: "rose",
};

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function getHistory(user) {
  const suffix = user.id.replace(/\D/g, "").slice(-4);
  const pujaCount =
    Number(user.otherActivity.match(/\d+/)?.[0] ?? 0) *
    (user.otherActivity.toLowerCase().includes("puja") ? 1 : 0);
  const orderCount =
    Number(user.otherActivity.match(/\d+/)?.[0] ?? 0) *
    (user.otherActivity.toLowerCase().includes("order") ? 1 : 0);
  return {
    Consultations: {
      count: user.consultations,
      columns: [
        "Reference ID",
        "Service / Astrologer",
        "Mode & Duration",
        "Amount",
        "Status",
      ],
      rows: [
        [
          `#CNS-${suffix}12`,
          "Vedic Career Consultation • Acharya Vikram",
          "Chat • 18 mins",
          600,
          "Completed",
        ],
        [
          `#CNS-${suffix}88`,
          "Kundli Matching & Marriage • Acharya Meenakshi",
          "Audio Call • 24 mins",
          960,
          "Completed",
        ],
        [
          `#CNS-${suffix}10`,
          "Numerology Name Check • Acharya Ramesh",
          "Chat • 12 mins",
          420,
          "Completed",
        ],
        [
          `#CNS-${suffix}45`,
          "Vastu Home Guidance • Acharya Devendra",
          "Audio Call • 15 mins",
          750,
          "Completed",
        ],
      ],
    },
    "Puja Bookings": {
      count: pujaCount,
      columns: [
        "Booking ID",
        "Puja / Temple",
        "Booking Date",
        "Amount",
        "Status",
      ],
      rows: pujaCount
        ? [
            [
              `#PJA-${suffix}21`,
              "Rudrabhishek Puja • Kashi Vishwanath",
              "08 Nov 2026",
              1500,
              "Confirmed",
            ],
            [
              `#PJA-${suffix}34`,
              "Maha Mrityunjaya Jaap • Online",
              "21 Oct 2026",
              2100,
              "Completed",
            ],
            [
              `#PJA-${suffix}52`,
              "Ganesh Puja • Home Sankalp",
              "12 Sep 2026",
              1100,
              "Completed",
            ],
          ].slice(0, Math.min(pujaCount, 3))
        : [],
    },
    "Store Orders": {
      count: orderCount,
      columns: ["Order ID", "Product", "Order Date", "Amount", "Status"],
      rows: orderCount
        ? [
            [
              `#ORD-${suffix}19`,
              "Natural Yellow Sapphire (Pukhraj)",
              "10 Nov 2026",
              4200,
              "Delivered",
            ],
            [
              `#ORD-${suffix}15`,
              "Kashi Vishwanath Mahaprasad Box",
              "02 Oct 2026",
              850,
              "Dispatched",
            ],
            [
              `#ORD-${suffix}08`,
              "5 Mukhi Rudraksha Mala",
              "16 Aug 2026",
              1250,
              "Delivered",
            ],
          ].slice(0, Math.min(orderCount, 3))
        : [],
    },
    "Wallet Logs": {
      count: 4,
      columns: ["Transaction ID", "Description", "Date", "Amount", "Type"],
      rows: [
        [`#WLT-${suffix}32`, "Wallet recharge", "12 Nov 2026", 2000, "Credit"],
        [
          `#WLT-${suffix}27`,
          "Consultation payment",
          "08 Nov 2026",
          -600,
          "Debit",
        ],
        [`#WLT-${suffix}21`, "Cashback reward", "02 Nov 2026", 150, "Credit"],
        [
          `#WLT-${suffix}16`,
          "Puja booking payment",
          "21 Oct 2026",
          -1100,
          "Debit",
        ],
      ],
    },
  };
}

// Read-only value card used in the user profile and chart dialogs.
function Field({ label, children }) {
  return (
    <div className="min-w-0 rounded-[12px] border border-[#eee9e1] bg-[#faf9f6] p-[14px] max-[560px]:p-3">
      <p className="text-[10px] font-bold tracking-[.04em] text-[#89847c] uppercase">
        {label}
      </p>
      <div className="mt-2 break-words text-[13px] font-semibold leading-[1.5] text-[#302e2a]">
        {children}
      </div>
    </div>
  );
}

function UserProfile() {
  const { userId } = useParams();
  const sourceUser = usersData.find(
    (item) => item.id.replace(/^#/, "") === userId,
  );
  // Profile edits, selected history, and modal form values.
  const [profileChanges, setProfileChanges] = useState({});
  const profile = profileChanges[userId] ?? sourceUser;
  const [activeTab, setActiveTab] = useState(historyTabs[0]);
  const [dialog, setDialog] = useState(null);
  const [contactDraft, setContactDraft] = useState(null);
  const [walletMode, setWalletMode] = useState("Credit");
  const [walletAmount, setWalletAmount] = useState("");
  const [walletHistory, setWalletHistory] = useState({});

  const history = profile ? getHistory(profile) : null;

  // Apply local profile changes so all visible details stay in sync.
  function updateProfile(updates) {
    if (!profile) return;
    const next = { ...profile, ...updates };
    Object.assign(sourceUser, updates);
    setProfileChanges((current) => ({ ...current, [userId]: next }));
  }

  if (!profile) {
    return (
      <main className="min-h-[calc(100vh-61px)] bg-[#f8f5ef] px-[26px] py-10 max-[820px]:px-[17px] max-[560px]:px-3">
        <Card className="mx-auto max-w-[620px] p-8 text-center">
          <h1 className="text-xl font-semibold text-[#302e2a]">
            User not found
          </h1>
          <p className="mt-2 text-sm text-[#77736c]">
            This user profile may have been removed or the link is invalid.
          </p>
          <Link
            to="/users"
            className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-[#f3ad1d] px-4 py-2.5 text-sm font-semibold text-[#21190a]"
          >
            <ArrowLeft size={16} />
            Back to Users
          </Link>
        </Card>
      </main>
    );
  }

  const currentHistory =
    activeTab === "Wallet Logs" && walletHistory[userId]
      ? {
          ...history[activeTab],
          count: history[activeTab].count + walletHistory[userId].length,
          rows: [...walletHistory[userId], ...history[activeTab].rows],
        }
      : history[activeTab];
  const canApplyWallet =
    Number(walletAmount) > 0 &&
    (walletMode !== "Debit" || Number(walletAmount) <= profile.wallet);

  // Save contact edits after the form's required-field checks.
  function saveContact(event) {
    event.preventDefault();
    updateProfile(contactDraft);
    setDialog(null);
    setContactDraft(null);
  }

  // Apply a validated wallet adjustment and prepend its ledger entry.
  function applyWallet(event) {
    event.preventDefault();
    if (!canApplyWallet) return;
    const amount = Number(walletAmount);
    const adjustedBalance =
      profile.wallet + (walletMode === "Credit" ? amount : -amount);
    updateProfile({ wallet: adjustedBalance });
    const record = [
      `#WLT-${Date.now().toString().slice(-6)}`,
      `Manual wallet ${walletMode.toLowerCase()}`,
      "Today",
      walletMode === "Credit" ? amount : -amount,
      walletMode,
    ];
    setWalletHistory((current) => ({
      ...current,
      [userId]: [record, ...(current[userId] ?? [])],
    }));
    setWalletAmount("");
    setDialog(null);
  }

  // Confirm the selected active/suspended account status.
  function confirmStatusChange() {
    updateProfile({
      status: profile.status === "Active" ? "Suspended" : "Active",
    });
    setDialog(null);
  }

  return (
    <main className="flex min-h-[calc(100vh-61px)] flex-col gap-[18px] bg-[#f8f5ef] px-[26px] pt-[25px] pb-8 min-[1500px]:gap-5 min-[1500px]:px-8 min-[1500px]:pt-[30px] max-[1100px]:px-[18px] max-[820px]:min-h-[calc(100vh-54px)] max-[820px]:px-[17px] max-[820px]:pt-[21px] max-[560px]:gap-[13px] max-[560px]:px-3 max-[560px]:pt-[18px]">
      {/* User header and account-level actions. */}
      <Link
        to="/users"
        className="inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-[#77736c] transition-colors hover:text-[#292722]"
      >
        <ArrowLeft size={17} />
        Back to Users
      </Link>

      <section className="flex items-center justify-between gap-5 max-[820px]:items-start max-[820px]:flex-col">
        <div>
          <div className="flex flex-wrap items-center gap-[9px]">
            <h1 className="m-0 text-[24px] font-[650] tracking-[-.55px] text-[#302e2a] max-[560px]:text-[20px]">
              User Profile &amp; Activity
            </h1>
            <span className="rounded-xl border border-[#f0bd4d] bg-[#fff5dd] px-[10px] py-[4px] text-[10px] font-semibold text-[#a66c00]">
              Admin
            </span>
          </div>
          <p className="mt-[7px] text-[14px] leading-[1.5] text-[#77736c] max-[560px]:text-[12px]">
            Manage seeker account details, birth chart data, wallet balance, and
            service history.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setWalletMode("Credit");
              setDialog("wallet");
            }}
            className="inline-flex items-center gap-2 rounded-[10px] border border-[#ded7ca] bg-white px-4 py-[10px] text-[12px] font-semibold text-[#302e2a] hover:bg-[#faf8f3]"
          >
            <WalletIcon size={16} />
            Adjust Wallet
          </button>
          <button
            type="button"
            onClick={() => setDialog("status")}
            className={`inline-flex items-center gap-2 rounded-[10px] border px-4 py-[10px] text-[12px] font-semibold ${profile.status === "Active" ? "border-[#f0cbc5] bg-[#fff1ef] text-[#c24b3e] hover:bg-[#fee9e6]" : "border-[#cce8d8] bg-[#effaf3] text-[#16834f] hover:bg-[#e4f5eb]"}`}
          >
            <Ban size={15} />
            {profile.status === "Active"
              ? "Suspend Account"
              : "Reactivate Account"}
          </button>
        </div>
      </section>

      {/* User identity, account status, and activity totals. */}
      <Card className="grid grid-cols-6 items-center gap-5 p-6 max-[1100px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:gap-4 max-[560px]:p-4">
        <div className="col-span-2 flex min-w-0 items-center gap-4 max-[1100px]:col-span-1">
          <span className="grid size-[72px] shrink-0 place-items-center rounded-[17px] border border-[#f5d993] bg-[#fff7e8] text-[24px] font-bold text-[#a16c04] shadow-sm max-[560px]:size-[58px] max-[560px]:text-xl">
            {initials(profile.name)}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[21px] font-bold tracking-[-.4px] text-[#292722]">
                {profile.name}
              </h2>
              <Badge
                tone={profile.status === "Active" ? "green" : "rose"}
                compact
              >
                {profile.status}
              </Badge>
            </div>
            <p className="mt-1 font-mono text-[12px] text-[#77736c]">
              {profile.id}
            </p>
            <p className="mt-1 text-[11px] text-[#89847c]">
              Registered {profile.registered} <span className="px-1">•</span>{" "}
              <MapPin className="inline" size={12} /> {profile.birthPlace}
            </p>
          </div>
        </div>
        <div className="col-span-1 border-l border-[#eee7dd] pl-5 max-[1100px]:border-l-0 max-[1100px]:pl-0">
          <p className="text-[10px] font-bold tracking-[.04em] text-[#89847c] uppercase">
            Wallet Balance
          </p>
          <p className="mt-1 text-[22px] font-bold text-[#292722]">
            ₹{money.format(profile.wallet)}
          </p>
        </div>
        <div className="col-span-1 border-l border-[#eee7dd] pl-5 max-[1100px]:border-l-0 max-[1100px]:pl-0">
          <p className="text-[10px] font-bold tracking-[.04em] text-[#89847c] uppercase">
            Total Spent
          </p>
          <p className="mt-1 text-[22px] font-bold text-[#292722]">
            ₹{money.format(profile.totalSpent)}
          </p>
        </div>
        <div className="col-span-2 border-l border-[#eee7dd] pl-5 max-[1100px]:col-span-1 max-[1100px]:border-l-0 max-[1100px]:pl-0">
          <p className="text-[10px] font-bold tracking-[.04em] text-[#89847c] uppercase">
            Completed Sessions
          </p>
          <p className="mt-1 text-[19px] font-bold text-[#292722]">
            {profile.completedSessions} Consults{" "}
            <span className="text-[#aaa49a]">•</span> {profile.otherActivity}
          </p>
        </div>
      </Card>

      {/* Contact details and birth chart information. */}
      <div className="grid grid-cols-2 items-stretch gap-4 max-[960px]:grid-cols-1">
        <Card className="p-5 max-[560px]:p-4">
          <div className="flex items-center justify-between gap-3 border-b border-[#eee9e1] pb-4">
            <h2 className="flex items-center gap-2 text-[15px] font-bold text-[#292722]">
              <span className="grid size-9 place-items-center rounded-[10px] border border-[#e9e2d7] bg-[#faf8f3]">
                <ShieldCheck size={17} />
              </span>
              Personal &amp; Contact Details
            </h2>
            <button
              type="button"
              onClick={() => {
                setContactDraft({
                  name: profile.name,
                  mobile: profile.mobile,
                  email: profile.email,
                  preferredLanguage: profile.preferredLanguage,
                });
                setDialog("contact");
              }}
              className="text-[11px] font-semibold text-[#d18b00] hover:text-[#a96f00]"
            >
              Edit Contact Info
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
            <Field label="Full Name">{profile.name}</Field>
            <Field label="Mobile Number">
              <span className="inline-flex flex-wrap items-center gap-2">
                {profile.mobile}
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f6ed] px-2 py-0.5 text-[9px] font-semibold text-[#267447]">
                  {profile.verified ? (
                    <>
                      <Check size={11} />
                      Verified
                    </>
                  ) : (
                    "Not verified"
                  )}
                </span>
              </span>
            </Field>
            <Field label="Email Address">{profile.email}</Field>
            <Field label="Preferred Language">
              {profile.preferredLanguage}
            </Field>
          </div>
          <p className="mt-4 border-t border-[#eee9e1] pt-3 text-[11px] text-[#89847c]">
            Primary communication channels: WhatsApp &amp; SMS
          </p>
        </Card>

        <Card className="p-5 max-[560px]:p-4">
          <div className="flex items-center justify-between gap-3 border-b border-[#eee9e1] pb-4">
            <h2 className="flex items-center gap-2 text-[15px] font-bold text-[#292722]">
              <span className="grid size-9 place-items-center rounded-[10px] border border-[#e9e2d7] bg-[#faf8f3] text-[#efa914]">
                <Sparkles size={17} />
              </span>
              Birth &amp; Kundli Profile
            </h2>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
            <Field label="Date of Birth">{profile.dateOfBirth}</Field>
            <Field label="Time of Birth">{profile.birthTime}</Field>
            <Field label="Place of Birth">{profile.birthPlace}</Field>
            <Field label="Saved Kundli Profiles">
              {profile.kundliProfiles.length} Profiles (
              {profile.kundliProfiles.join(", ")})
            </Field>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#eee9e1] pt-3">
            <p className="text-[11px] text-[#89847c]">
              Rashi: Leo (Simha) <span className="px-1">•</span> Nakshatra:
              Magha
            </p>
            <button
              type="button"
              onClick={() => setDialog("chart")}
              className="text-[11px] font-semibold text-[#d18b00] hover:text-[#a96f00]"
            >
              View Full Natal Chart
            </button>
          </div>
        </Card>
      </div>

      {/* Filterable service, transaction, and wallet history table. */}
      <Card className="overflow-hidden p-5 max-[560px]:p-3">
        <div className="flex items-center justify-between gap-4 max-[960px]:flex-col max-[960px]:items-start">
          <div>
            <h2 className="text-[16px] font-bold text-[#292722]">
              Service &amp; Transaction History
            </h2>
            <p className="mt-1 text-[12px] text-[#89847c]">
              Chronological record of consultations, rituals, and store
              activity.
            </p>
          </div>
          <div
            className="flex max-w-full gap-1 overflow-x-auto rounded-[12px] bg-[#f8f6f2] p-1"
            role="tablist"
            aria-label="Service and transaction history"
          >
            {historyTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-[9px] px-3 py-2 text-[11px] font-semibold transition-colors ${activeTab === tab ? "bg-[#f3ad1d] text-[#21190a]" : "text-[#77736c] hover:bg-white"}`}
              >
                {tab} <span className="opacity-75">({history[tab].count})</span>
              </button>
            ))}
          </div>
        </div>
        <div
          id="profile-history-table"
          className="mt-5 overflow-x-auto border-t border-[#eee9e1]"
        >
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#eee9e1] text-[9px] font-bold tracking-[.04em] text-[#89847c] uppercase">
                {currentHistory.columns.map((column) => (
                  <th key={column} className="px-3 py-3">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f1eb]">
              {currentHistory.rows.length ? (
                currentHistory.rows.map((row) => (
                  <tr key={row[0]} className="text-[11px] text-[#625e57]">
                    {row.map((cell, index) => {
                      const isStatus = index === row.length - 1;
                      return (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-3 py-3 ${index === 0 ? "font-mono text-[#393630]" : ""} ${index === row.length - 2 ? "font-semibold text-[#302e2a]" : ""}`}
                        >
                          {isStatus ? (
                            <Badge
                              tone={historyStatusTones[cell] ?? "neutral"}
                              compact
                            >
                              {cell}
                            </Badge>
                          ) : index === row.length - 2 &&
                            typeof cell === "number" ? (
                            `₹${money.format(Math.abs(cell))}`
                          ) : (
                            cell
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={currentHistory.columns.length}
                    className="px-3 py-10 text-center text-[12px] text-[#89847c]"
                  >
                    No {activeTab.toLowerCase()} on record.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] pt-3 max-[560px]:items-start">
          <p className="text-[11px] text-[#89847c]">
            Showing {currentHistory.rows.length} recent{" "}
            {activeTab.toLowerCase()} for {profile.name}
          </p>
          <a
            href="#profile-history-table"
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#d18b00] no-underline hover:text-[#a96f00]"
          >
            View All {activeTab} ({currentHistory.count}){" "}
            <ArrowRight size={13} />
          </a>
        </div>
      </Card>

      {/* Contact editor, wallet adjustment, status, and chart dialogs. */}
      {dialog && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/35 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-dialog-title"
            className="w-full max-w-[460px] rounded-[16px] border border-[#e8e2d8] bg-white p-6 shadow-xl max-[560px]:p-4"
          >
            {dialog === "contact" && (
              <form onSubmit={saveContact}>
                <h2
                  id="profile-dialog-title"
                  className="text-[18px] font-semibold text-[#292722]"
                >
                  Edit Contact Info
                </h2>
                <p className="mt-1 text-[12px] text-[#89847c]">
                  Update contact details for {profile.name}.
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    ["Full name", "name"],
                    ["Mobile number", "mobile"],
                    ["Email address", "email"],
                    ["Preferred language", "preferredLanguage"],
                  ].map(([label, field]) => (
                    <label
                      key={field}
                      className="grid gap-1.5 text-[11px] font-semibold text-[#625e57]"
                    >
                      {label}
                      <input
                        required
                        value={contactDraft[field]}
                        onChange={(event) =>
                          setContactDraft((current) => ({
                            ...current,
                            [field]: event.target.value,
                          }))
                        }
                        className="rounded-[9px] border border-[#e5ded2] px-3 py-2.5 text-[13px] font-normal text-[#302e2a] outline-none focus:border-[#e4a514]"
                      />
                    </label>
                  ))}
                </div>
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="rounded-[9px] border border-[#e5ded2] px-4 py-2 text-[12px] font-semibold text-[#625e57]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-[9px] bg-[#f3ad1d] px-4 py-2 text-[12px] font-semibold text-[#21190a]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
            {dialog === "wallet" && (
              <form onSubmit={applyWallet}>
                <h2
                  id="profile-dialog-title"
                  className="text-[18px] font-semibold text-[#292722]"
                >
                  Adjust Wallet
                </h2>
                <p className="mt-1 text-[12px] text-[#89847c]">
                  Current balance: ₹{money.format(profile.wallet)}
                </p>
                <div className="mt-5 grid gap-4">
                  <div className="flex gap-2">
                    {["Credit", "Debit"].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setWalletMode(mode)}
                        className={`rounded-[9px] px-4 py-2 text-[12px] font-semibold ${walletMode === mode ? "bg-[#f3ad1d] text-[#21190a]" : "border border-[#e5ded2] text-[#625e57]"}`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                  <label className="grid gap-1.5 text-[11px] font-semibold text-[#625e57]">
                    Amount (INR)
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      value={walletAmount}
                      onChange={(event) => setWalletAmount(event.target.value)}
                      placeholder="Enter amount"
                      className="rounded-[9px] border border-[#e5ded2] px-3 py-2.5 text-[13px] font-normal text-[#302e2a] outline-none focus:border-[#e4a514]"
                    />
                  </label>
                  {walletMode === "Debit" &&
                    Number(walletAmount) > profile.wallet && (
                      <p className="text-[11px] text-[#c24b3e]">
                        Debit amount cannot exceed the available balance.
                      </p>
                    )}
                </div>
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="rounded-[9px] border border-[#e5ded2] px-4 py-2 text-[12px] font-semibold text-[#625e57]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!canApplyWallet}
                    className="rounded-[9px] bg-[#f3ad1d] px-4 py-2 text-[12px] font-semibold text-[#21190a] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Confirm Adjustment
                  </button>
                </div>
              </form>
            )}
            {dialog === "status" && (
              <>
                <h2
                  id="profile-dialog-title"
                  className="text-[18px] font-semibold text-[#292722]"
                >
                  {profile.status === "Active"
                    ? "Suspend Account?"
                    : "Reactivate Account?"}
                </h2>
                <p className="mt-2 text-[13px] leading-5 text-[#77736c]">
                  {profile.status === "Active"
                    ? `${profile.name} will be marked as suspended in this mock account record.`
                    : `${profile.name} will regain active account status in this mock account record.`}
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="rounded-[9px] border border-[#e5ded2] px-4 py-2 text-[12px] font-semibold text-[#625e57]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmStatusChange}
                    className="rounded-[9px] bg-[#f3ad1d] px-4 py-2 text-[12px] font-semibold text-[#21190a]"
                  >
                    Confirm
                  </button>
                </div>
              </>
            )}
            {dialog === "chart" && (
              <>
                <h2
                  id="profile-dialog-title"
                  className="text-[18px] font-semibold text-[#292722]"
                >
                  Natal Chart
                </h2>
                <p className="mt-1 text-[12px] text-[#89847c]">
                  Birth profile for {profile.name}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Field label="Rashi">Leo (Simha)</Field>
                  <Field label="Nakshatra">Magha</Field>
                  <Field label="Birth date">{profile.dateOfBirth}</Field>
                  <Field label="Birth time">{profile.birthTime}</Field>
                  <Field label="Birth place">{profile.birthPlace}</Field>
                  <Field label="Saved profiles">
                    {profile.kundliProfiles.join(", ")}
                  </Field>
                </div>
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="rounded-[9px] bg-[#f3ad1d] px-4 py-2 text-[12px] font-semibold text-[#21190a]"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default UserProfile;
