import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UsersRound,
  Video,
  ShieldCheck,
  Save,
  MessageSquare,
  ExternalLink,
  Radio,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";
import {
  Button,
  Field,
  Input,
  Panel,
  Pill,
  Select,
} from "../Astrologers/components/ui";
function Toggle({ checked, onChange, label, description }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[10px] bg-[#f7f5ef] px-3 py-3 transition-colors hover:bg-[#f4f1e9]">
      <span className="min-w-0">
        <strong className="block text-[12px] font-semibold text-[#302e2a]">
          {label}
        </strong>
        <small className="mt-0.5 block text-[10px] leading-4 text-[#8b857b]">
          {description}
        </small>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#f0ad20] peer-focus-visible:ring-offset-2 ${checked ? "bg-[#f0ae1e]" : "bg-[#d8d5ce]"}`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition ${checked ? "left-[18px]" : "left-0.5"}`}
        />
      </span>
    </label>
  );
}
function Metric({ label, value, icon: Icon, tone = "amber" }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-[11px] border border-[#ebe6dd] bg-white px-4 py-3 shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-wide text-[#89847c]">
          {label}
        </p>
        <strong className="mt-1 block text-[20px] font-bold tracking-[-.4px] text-[#292722]">
          {value}
        </strong>
      </div>
      <span
        className={`grid size-9 place-items-center rounded-[10px] ${tone === "green" ? "bg-[#e8f7ef] text-[#159d66]" : tone === "purple" ? "bg-[#f0efff] text-[#7056f5]" : "bg-[#fff5e2] text-[#eda314]"}`}
      >
        <Icon size={17} />
      </span>
    </div>
  );
}
export default function TempleProfile({ temples, setTemples }) {
  const { templeId } = useParams();
  const navigate = useNavigate();
  const temple = temples.find((t) => t.id === templeId) || temples[0];
  // Selected tab, editable configuration, and save feedback.
  const [tab, setTab] = useState("Operations Overview");
  const [form, setForm] = useState({ ...temple });
  const [notice, setNotice] = useState("");
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  // Persist the edited form into the selected shared temple record.
  function updateTemple(id, updates) {
    setTemples((current) =>
      current.map((temple) =>
        temple.id === id ? { ...temple, ...updates } : temple,
      ),
    );
  }
  const tabs = [
    "Operations Overview",
    "Priest Team",
    "Ritual & Virtual Services",
    "Darshan & Streaming",
    "Verification & Payouts",
  ];
  const assigned = Array.from(
    { length: Math.min(form.pandits || 12, 8) },
    (_, index) => ({
      name: [
        form.head || "Pt. Radheshyam Mishra",
        "Pt. Harishankar Tiwari",
        "Pt. Subramanian Iyer",
        "Pt. Girish Kulkarni",
      ][index % 4],
      role:
        index === 0
          ? "Head Priest / Lead Pandit"
          : index % 2
            ? "Ritual Specialist"
            : "Temple Priest",
      status: index % 3 === 1 ? "On Duty" : "Available",
    }),
  );
  const save = () => {
    updateTemple(templeId, form);
    setNotice("Temple configuration saved successfully.");
    setTimeout(() => setNotice(""), 2600);
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer [&_button:not(:disabled)]:transition-colors [&_button:not(:disabled):hover]:brightness-[.98] [&_button:not(:disabled):focus-visible]:outline-none [&_button:not(:disabled):focus-visible]:ring-2 [&_button:not(:disabled):focus-visible]:ring-[#f0ad20] [&_button:not(:disabled):focus-visible]:ring-offset-2 [&_button:disabled]:cursor-not-allowed [&_select]:cursor-pointer [&_select:disabled]:cursor-not-allowed [&_select:focus-visible]:outline-none [&_select:focus-visible]:ring-2 [&_select:focus-visible]:ring-[#f0ad20] [&_select:focus-visible]:ring-offset-2">
      {/* Temple heading, partner controls, and saved-state notice. */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => navigate("/temples")}
            className="mb-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#827c72]"
          >
            <ArrowLeft size={13} /> Back to Temples
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[24px] font-bold tracking-[-.55px] text-[#292722] max-[560px]:text-[20px]">
              Temple Admin & Dispatch Controls
            </h1>
            <Pill tone="amber">Admin</Pill>
          </div>
          <p className="mt-1 max-w-[760px] text-[12px] leading-5 text-[#858077]">
            Manage temple operations, trust verification, live darshan, priest
            assignments, ritual services, and virtual dakshina.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => setNotice("Temple support conversation opened.")}
          >
            <MessageSquare size={14} /> Contact Trust
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              set(
                "status",
                form.status === "Active Partner"
                  ? "Suspended"
                  : "Active Partner",
              )
            }
          >
            {form.status === "Active Partner"
              ? "Suspend Partner"
              : "Reactivate"}
          </Button>
          <Button onClick={save}>
            <Save size={14} /> Save Changes
          </Button>
        </div>
      </div>
      {notice && (
        <div className="mb-3 rounded-[9px] bg-[#e8f7ef] px-3 py-2 text-[11px] text-[#168148]">
          {notice}
        </div>
      )}
      {/* Partner identity and operational summary metrics. */}
      <section className="mb-5 grid grid-cols-[minmax(0,1.3fr)_repeat(4,minmax(100px,.55fr))] items-center gap-4 rounded-[13px] border border-[#ebe6dd] bg-white p-4 shadow-[0_2px_6px_rgb(0_0_0_/_4%)] max-[900px]:grid-cols-2">
        <div className="flex min-w-0 items-center gap-3 max-[500px]:col-span-2">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#fff0cf] text-[16px] font-bold text-[#9a700d]">
            {temple.initials}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-[18px] font-bold text-[#292722]">
                {temple.name}
              </h2>
              <Pill tone={form.status === "Active Partner" ? "green" : "amber"}>
                {form.status}
              </Pill>
            </div>
            <p className="mt-1 text-[11px] text-[#8b857b]">
              {temple.id} · {temple.deity} · {temple.city}, {temple.state}
            </p>
            <p className="mt-1 text-[10px] text-[#9a948a]">
              Partner since {temple.created}
            </p>
          </div>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Mapped Pandits
          </p>
          <strong className="mt-1 block text-[19px] text-[#292722]">
            {form.pandits}
          </strong>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Active Rituals
          </p>
          <strong className="mt-1 block text-[19px] text-[#292722]">
            {form.rituals.length}
          </strong>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Virtual Dakshina
          </p>
          <strong className="mt-1 block text-[19px] text-[#292722]">
            ₹{form.dakshina}
          </strong>
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Trust KYC
          </p>
          <Pill tone={temple.kyc === "Verified" ? "green" : "amber"}>
            {temple.kyc}
          </Pill>
        </div>
      </section>
      {/* Tab navigation switches between temple configuration panels. */}
      <div className="mb-4 flex max-w-full gap-1 overflow-x-auto rounded-[11px] border border-[#ebe6dd] bg-white p-1.5">
        {tabs.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-[8px] px-3 py-2 text-[10px] font-semibold ${tab === t ? "bg-[#f3ad1d] text-[#21190a]" : "text-[#777168] hover:bg-[#f7f5ef]"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {/* Overview fields, trust verification, livestream, and visibility. */}
      {tab === "Operations Overview" && (
        <div className="grid grid-cols-2 items-start gap-5 max-[850px]:grid-cols-1">
          <div className="grid gap-5">
            <Panel
              title="Temple Identity & Trust Details"
              subtitle="Canonical details and partner authority"
            >
              <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
                <Field label="Temple Name">
                  <Input
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </Field>
                <Field label="Presiding Deity">
                  <Input
                    value={form.deity}
                    onChange={(e) => set("deity", e.target.value)}
                  />
                </Field>
                <Field label="Trust / Committee">
                  <Input
                    value={form.trust}
                    onChange={(e) => set("trust", e.target.value)}
                  />
                </Field>
                <Field label="City & State">
                  <Input
                    value={`${form.city}, ${form.state}`}
                    onChange={(e) => {
                      const v = e.target.value.split(",");
                      set("city", v[0]?.trim());
                      set("state", v[1]?.trim() || "");
                    }}
                  />
                </Field>
                <div className="col-span-2 max-[560px]:col-span-1">
                  <Field label="Sanctum Address">
                    <Input
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                    />
                  </Field>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {form.rituals.map((r) => (
                  <Pill key={r}>{r}</Pill>
                ))}
              </div>
            </Panel>
            <Panel
              title="Trust Verification & Legal Documents"
              subtitle="Compliance status and uploaded authority documents"
            >
              <div className="flex items-center justify-between rounded-[10px] bg-[#f7f5ef] p-3">
                <span className="flex items-center gap-2 text-[11px] font-semibold text-[#514d46]">
                  <ShieldCheck size={17} className="text-[#159d66]" />
                  Trust Registration / MOU
                </span>
                <Pill tone={temple.kyc === "Verified" ? "green" : "amber"}>
                  {temple.kyc}
                </Pill>
              </div>
              <p className="mt-3 text-[10px] text-[#8b857b]">
                {temple.verification || "Documents awaiting verification"}
              </p>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() =>
                  setNotice(
                    "Document preview is not available in this mock-data build.",
                  )
                }
              >
                <ExternalLink size={13} /> View Verification File
              </Button>
            </Panel>
          </div>
          <div className="grid gap-5">
            <Panel
              title="Live Darshan & Streaming"
              subtitle="Customer App broadcast schedule"
            >
              <Toggle
                checked={form.live}
                onChange={(v) => set("live", v)}
                label="Enable Live Darshan"
                description="Allow devotees to watch the sanctum stream."
              />
              <div className="mt-3 grid gap-3">
                <Field label="Stream URL / Channel ID">
                  <Input
                    value={form.liveUrl}
                    onChange={(e) => set("liveUrl", e.target.value)}
                    placeholder="Paste stream URL"
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Morning Hours">
                    <Input
                      value={form.morning}
                      onChange={(e) => set("morning", e.target.value)}
                    />
                  </Field>
                  <Field label="Evening Hours">
                    <Input
                      value={form.evening}
                      onChange={(e) => set("evening", e.target.value)}
                    />
                  </Field>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-[9px] bg-[#f5f3eb] p-3">
                <Pill tone={form.live ? "green" : "neutral"}>
                  <Radio size={10} className="mr-1 inline" />
                  {form.live ? "Stream Enabled" : "Stream Disabled"}
                </Pill>
                <span className="text-[10px] text-[#8b857b]">
                  Schedule configured
                </span>
              </div>
            </Panel>
            <Panel
              title="Partner Visibility & Service Status"
              subtitle="Manage platform discovery and operational status"
            >
              <Toggle
                checked={form.featured}
                onChange={(v) => set("featured", v)}
                label="Featured Temple on App Home"
                description="Prioritize in home carousel and devotional hub."
              />
              <div className="mt-2">
                <Toggle
                  checked={form.status === "Active Partner"}
                  onChange={(v) =>
                    set("status", v ? "Active Partner" : "Suspended")
                  }
                  label="Active Partner Listing"
                  description="Allow customers to discover and book this temple."
                />
              </div>
              <div className="mt-3 rounded-[9px] bg-[#fff5df] p-3 text-[10px] leading-5 text-[#8b6b1b]">
                Publishing enables live darshan, virtual archana and offline
                puja dispatch workflows for this temple.
              </div>
            </Panel>
          </div>
        </div>
      )}
      {/* Priest roster and team assignment controls. */}
      {tab === "Priest Team" && (
        <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(260px,.7fr)] items-start gap-5 max-[800px]:grid-cols-1">
          <Panel
            title="Priest Team Mapping"
            subtitle="Assigned temple priests and duty availability"
          >
            <div className="mb-4 grid grid-cols-2 gap-3">
              <Metric
                label="Mapped Priests"
                value={form.pandits}
                icon={UsersRound}
              />
              <Metric
                label="Available Now"
                value="09"
                icon={CheckCircle2}
                tone="green"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-left">
                <thead className="bg-[#f7f4ed] text-[9px] uppercase text-[#858077]">
                  <tr>
                    {["Priest", "Role", "Availability"].map((x) => (
                      <th key={x} className="px-3 py-3">
                        {x}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eee9e1]">
                  {assigned.map((p, i) => (
                    <tr key={i}>
                      <td className="px-3 py-3 text-[11px] font-semibold">
                        {p.name}
                      </td>
                      <td className="px-3 py-3 text-[10px] text-[#777168]">
                        {p.role}
                      </td>
                      <td className="px-3 py-3">
                        <Pill
                          tone={p.status === "Available" ? "green" : "amber"}
                        >
                          {p.status}
                        </Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel
            title="Lead Priest & Team Size"
            subtitle="Control team assignment"
          >
            <Field label="Head Priest / Lead Pandit">
              <Select
                value={form.head}
                onChange={(e) => set("head", e.target.value)}
              >
                <option>{form.head || "Select head priest"}</option>
                <option>Pt. Radheshyam Mishra</option>
                <option>Pt. Harishankar Tiwari</option>
                <option>Pt. Subramanian Iyer</option>
              </Select>
            </Field>
            <div className="mt-3">
              <Field label="Mapped Priest Count">
                <Input
                  type="number"
                  value={form.pandits}
                  onChange={(e) => set("pandits", Number(e.target.value))}
                />
              </Field>
            </div>
            <Button
              className="mt-4"
              onClick={() => setNotice("Priest mapping saved in local state.")}
            >
              Update Team Mapping
            </Button>
          </Panel>
        </div>
      )}
      {/* Offline ritual and remote service configuration. */}
      {tab === "Ritual & Virtual Services" && (
        <div className="grid grid-cols-2 items-start gap-5 max-[800px]:grid-cols-1">
          <Panel
            title="Offline Puja Execution Modes"
            subtitle="Services performed at temple premises"
          >
            <Toggle
              checked={form.modes.includes("Sanctum Rituals")}
              onChange={(v) =>
                set(
                  "modes",
                  v
                    ? [...form.modes, "Sanctum Rituals"]
                    : form.modes.filter((x) => x !== "Sanctum Rituals"),
                )
              }
              label="Sanctum Rituals"
              description="Rituals conducted physically inside temple premises."
            />
            <div className="mt-2">
              <Toggle
                checked={form.modes.includes("Prasad Postal Dispatch")}
                onChange={(v) =>
                  set(
                    "modes",
                    v
                      ? [...form.modes, "Prasad Postal Dispatch"]
                      : form.modes.filter(
                          (x) => x !== "Prasad Postal Dispatch",
                        ),
                  )
                }
                label="Prasad Postal Dispatch"
                description="Ship consecrated prasad to devotee doorstep."
              />
            </div>
          </Panel>
          <Panel
            title="Virtual Puja & Archana"
            subtitle="Remote devotee booking options"
          >
            <Toggle
              checked={form.virtual.some((x) => x.includes("Live Video"))}
              onChange={(v) =>
                set(
                  "virtual",
                  v
                    ? [...form.virtual, "Live Video Archana / Sankalp Seva"]
                    : form.virtual.filter((x) => !x.includes("Live Video")),
                )
              }
              label="Live Video Archana / Sankalp Seva"
              description="1-on-1 live video ritual service."
            />
            <div className="mt-2">
              <Toggle
                checked={form.virtual.some((x) => x.includes("Daily Shringar"))}
                onChange={(v) =>
                  set(
                    "virtual",
                    v
                      ? [...form.virtual, "Daily Shringar & Prasad Booking"]
                      : form.virtual.filter(
                          (x) => !x.includes("Daily Shringar"),
                        ),
                  )
                }
                label="Daily Shringar & Prasad Booking"
                description="Daily shringar, prasad and tulsi mala orders."
              />
            </div>
            <div className="mt-3">
              <Field label="Default Virtual Archana Dakshina (₹)">
                <Input
                  type="number"
                  value={form.dakshina}
                  onChange={(e) => set("dakshina", Number(e.target.value))}
                />
              </Field>
            </div>
          </Panel>
        </div>
      )}
      {/* Darshan stream settings and broadcast status. */}
      {tab === "Darshan & Streaming" && (
        <Panel
          title="Live Darshan Configuration"
          subtitle="Broadcast URL, operating windows and customer visibility"
        >
          <Toggle
            checked={form.live}
            onChange={(v) => set("live", v)}
            label="Live Darshan on Customer App"
            description="Enable or pause the temple's public livestream."
          />
          <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
            <Field label="Live Stream URL / HLS">
              <Input
                value={form.liveUrl}
                onChange={(e) => set("liveUrl", e.target.value)}
              />
            </Field>
            <Field label="Morning Darshan">
              <Input
                value={form.morning}
                onChange={(e) => set("morning", e.target.value)}
              />
            </Field>
            <Field label="Evening Darshan">
              <Input
                value={form.evening}
                onChange={(e) => set("evening", e.target.value)}
              />
            </Field>
          </div>
          <div className="mt-4 rounded-[10px] bg-[#f6f3eb] p-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#514d46]">
              <Video size={16} /> Broadcast Health
            </div>
            <p className="mt-2 text-[10px] text-[#8b857b]">
              {form.live
                ? "Stream is enabled. Confirm the source URL and schedule before publishing."
                : "Live broadcast is currently disabled for this temple."}
            </p>
          </div>
        </Panel>
      )}
      {/* Trust review and dakshina settlement settings. */}
      {tab === "Verification & Payouts" && (
        <div className="grid grid-cols-2 items-start gap-5 max-[800px]:grid-cols-1">
          <Panel title="Trust Verification" subtitle="Legal partner onboarding">
            <div className="flex items-center justify-between rounded-[10px] bg-[#f7f5ef] p-3">
              <span className="text-[11px] font-semibold">
                Trust registration / MOU
              </span>
              <Pill tone={temple.kyc === "Verified" ? "green" : "amber"}>
                {temple.kyc}
              </Pill>
            </div>
            <p className="mt-3 text-[10px] text-[#8b857b]">
              {temple.verification}
            </p>
          </Panel>
          <Panel
            title="Virtual Dakshina & Settlement"
            subtitle="Default devotee payment configuration"
          >
            <Field label="Default Virtual Archana Dakshina (₹)">
              <Input
                type="number"
                value={form.dakshina}
                onChange={(e) => set("dakshina", Number(e.target.value))}
              />
            </Field>
            <div className="mt-3 flex items-center justify-between rounded-[9px] bg-[#f7f5ef] p-3">
              <span className="flex items-center gap-2 text-[11px]">
                <IndianRupee size={15} />
                Default temple dakshina
              </span>
              <strong className="text-[14px]">₹{form.dakshina}</strong>
            </div>
          </Panel>
        </div>
      )}
      {/* Save the current temple configuration. */}
      <div className="mt-5 flex justify-end">
        <Button onClick={save}>
          <Save size={14} /> Save Temple Configuration
        </Button>
      </div>
    </main>
  );
}
