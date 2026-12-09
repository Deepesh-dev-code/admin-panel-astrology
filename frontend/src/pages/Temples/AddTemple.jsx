import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Landmark,
  Video,
  ShieldCheck,
  UsersRound,
  Sparkles,
  SlidersHorizontal,
  UploadCloud,
  ImagePlus,
  Trash2,
  Radio,
  Copy,
  ExternalLink,
} from "lucide-react";
import {
  Button,
  Field,
  Input,
  Panel,
  Pill,
  Select,
  Textarea,
} from "../Astrologers/components/ui";
const ritualsList = [
  "Shringar Aarti",
  "Rajbhog Seva",
  "Yamuna Puja",
  "Sandhya Charnamrit",
  "Rudrabhishek",
  "Ganga Aarti",
  "Maha Abhishek",
  "Bhasma Aarti",
];
function Section({
  number,
  kicker,
  title,
  description,
  icon: Icon,
  children,
  className = "",
}) {
  return (
    <Panel className={className}>
      <div className="mb-5 flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#fff3d8] text-[14px] font-bold text-[#a97808]">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[.055em] text-[#92700e]">
            {kicker}
          </p>
          <h2 className="m-0 text-[18px] font-semibold tracking-[-.3px] text-[#302e2a]">
            {title}
          </h2>
          <p className="mt-1 text-[11px] leading-5 text-[#8c867d]">
            {description}
          </p>
        </div>
        <Icon size={24} className="mt-1 shrink-0 text-[#9b927f]" />
      </div>
      {children}
    </Panel>
  );
}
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
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#f0ad20] peer-focus-visible:ring-offset-2 transition ${checked ? "bg-[#f0ae1e]" : "bg-[#d8d5ce]"}`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition ${checked ? "left-[18px]" : "left-0.5"}`}
        />
      </span>
    </label>
  );
}
export default function AddTemple({ setTemples }) {
  const navigate = useNavigate();
  // New temple configuration fields and upload names.
  const [form, setForm] = useState({
    name: "",
    deity: "",
    trust: "",
    city: "",
    address: "",
    rituals: ["Shringar Aarti", "Rajbhog Seva"],
    live: true,
    url: "",
    morning: "05:00 AM – 12:00 PM",
    evening: "04:00 PM – 09:30 PM",
    head: "",
    pandits: "12 Priests assigned to this shrine",
    sanctum: true,
    prasad: true,
    video: true,
    daily: true,
    dakshina: "501",
    policy: "Auto-assign available temple pandit for live video seva",
    active: true,
    featured: false,
  });
  const [photo, setPhoto] = useState("");
  const [doc, setDoc] = useState("");
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const toggleRitual = (r) =>
    set(
      "rituals",
      form.rituals.includes(r)
        ? form.rituals.filter((x) => x !== r)
        : [...form.rituals, r],
    );
  // Add a temple record with its display defaults to shared temple state.
  function addTemple(temple) {
    setTemples((current) => [
      ...current,
      {
        ...temple,
        id: `TMP-${301 + current.length}`,
        initials: temple.name
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase(),
        status: temple.active ? "Active Partner" : "Draft",
        kyc: temple.verified ? "Verified" : "Pending",
      },
    ]);
  }
  // Prepare and save the form as a draft or published partner.
  const save = (publish) => {
    addTemple({
      ...form,
      active: publish && form.active,
      verified: !!doc,
      trust: form.trust || "Trust / Committee pending",
      city: form.city || "City pending",
      state: "India",
      pandits: 12,
      roster: "Duty roster configured",
      rituals: form.rituals,
      modes: [
        ...(form.sanctum ? ["Sanctum Rituals"] : []),
        ...(form.prasad ? ["Prasad Postal Dispatch"] : []),
      ],
      virtual: [
        ...(form.video ? ["Live Video Archana / Sankalp Seva"] : []),
        ...(form.daily ? ["Daily Shringar & Prasad Booking"] : []),
      ],
      live: form.live,
      liveUrl: form.url,
      morning: form.morning,
      evening: form.evening,
      head: form.head,
      dakshina: Number(form.dakshina) || 501,
      featured: form.featured,
      address: form.address,
      photo,
    });
    navigate("/temples");
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[820px]:px-[17px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer [&_button:not(:disabled)]:transition-colors [&_button:not(:disabled):hover]:brightness-[.98] [&_button:not(:disabled):focus-visible]:outline-none [&_button:not(:disabled):focus-visible]:ring-2 [&_button:not(:disabled):focus-visible]:ring-[#f0ad20] [&_button:not(:disabled):focus-visible]:ring-offset-2 [&_button:disabled]:cursor-not-allowed [&_select]:cursor-pointer [&_select:disabled]:cursor-not-allowed [&_select:focus-visible]:outline-none [&_select:focus-visible]:ring-2 [&_select:focus-visible]:ring-[#f0ad20] [&_select:focus-visible]:ring-offset-2">
      {/* Temple heading, navigation, and publish action. */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => navigate("/temples")}
            className="mb-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#827c72] hover:text-[#a97808]"
          >
            <ArrowLeft size={13} /> Back to Temples
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[25px] font-bold tracking-[-.6px] text-[#292722] max-[560px]:text-[21px]">
              Add New Temple Partner
            </h1>
            <Pill tone="amber">● Admin</Pill>
          </div>
          <p className="mt-1 max-w-[760px] text-[12px] leading-5 text-[#858077]">
            Onboard partner temple, configure trust details, live darshan
            streaming, virtual archana services, and offline puja execution
            hubs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => navigate("/temples")}>
            Cancel
          </Button>
          <Button onClick={() => save(true)}>
            <Landmark size={14} /> Publish Temple Partner
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1.85fr)_minmax(300px,1fr)] items-start gap-5 max-[950px]:grid-cols-1">
        <div className="grid min-w-0 gap-5">
          {/* Temple identity, trust details, and daily ritual offerings. */}
          <Section
            number="1"
            kicker="Temple identity"
            title="Temple Information & Trust Details"
            description="Enter canonical temple identity, deity dedication, administrative trust, and primary temple offerings."
            icon={Landmark}
          >
            <div className="mb-5 flex flex-wrap items-center gap-4 rounded-[12px] bg-[#f6f3eb] p-3">
              <div className="grid size-[68px] place-items-center rounded-[12px] bg-[#ffedc8] text-[#9a700d]">
                <ImagePlus size={25} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold text-[#302e2a]">
                  Temple Photo
                </p>
                <p className="mt-1 text-[10px] text-[#8b857b]">
                  JPG or PNG, minimum 600×600px recommended. Max 5MB.
                </p>
                {photo && (
                  <p className="mt-1 truncate text-[10px] text-[#168148]">
                    {photo}
                  </p>
                )}
              </div>
              <label className="cursor-pointer rounded-[8px] bg-white px-3 py-2 text-[11px] font-semibold text-[#514d46] shadow-sm transition-colors hover:bg-[#faf8f3] focus-within:ring-2 focus-within:ring-[#f0ad20] focus-within:ring-offset-2">
                <UploadCloud size={13} className="mr-1 inline" />
                Upload Temple Photo
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="sr-only"
                  onChange={(e) => setPhoto(e.target.files?.[0]?.name || "")}
                />
              </label>
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto("")}
                  className="text-[10px] text-[#c34f40]"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              <Field label="Temple Canonical Name">
                <Input
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Shri Banke Bihari Temple"
                />
              </Field>
              <Field label="Presiding Deity / Lord">
                <Input
                  value={form.deity}
                  onChange={(e) => set("deity", e.target.value)}
                  placeholder="Lord Krishna"
                />
              </Field>
              <Field label="Trust / Committee Name">
                <Input
                  value={form.trust}
                  onChange={(e) => set("trust", e.target.value)}
                  placeholder="Temple trust board"
                />
              </Field>
              <Field label="City & State">
                <Input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="Vrindavan, Uttar Pradesh"
                />
              </Field>
              <div className="col-span-2 max-[560px]:col-span-1">
                <Field label="Sanctum Physical Address & Pin Code">
                  <Textarea
                    rows={2}
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                    placeholder="Full temple address and PIN code"
                  />
                </Field>
              </div>
            </div>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[10px] font-bold uppercase text-[#777168]">
                  Active Daily Ritual Offerings
                </label>
                <span className="text-[10px] text-[#9a948a]">
                  {form.rituals.length} selected
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.rituals.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => toggleRitual(r)}
                    className="rounded-full bg-[#f4f1e9] px-3 py-1.5 text-[10px] text-[#5e594f]"
                  >
                    {r} ×
                  </button>
                ))}
                <select
                  aria-label="Add ritual"
                  value=""
                  onChange={(e) =>
                    e.target.value && toggleRitual(e.target.value)
                  }
                  className="rounded-full bg-white px-3 py-1.5 text-[10px] text-[#9a700d]"
                >
                  <option value="">+ Select Ritual</option>
                  {ritualsList
                    .filter((r) => !form.rituals.includes(r))
                    .map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                </select>
              </div>
            </div>
          </Section>
          {/* Live darshan setup and trust document upload. */}
          <Section
            number="2"
            kicker="Live experience"
            title="Live Darshan & Streaming Configuration"
            description="Integrate continuous sanctum camera feeds and schedule broadcast hours for devotees."
            icon={Video}
          >
            <Toggle
              checked={form.live}
              onChange={(v) => set("live", v)}
              label="Enable Live Darshan on Customer App"
              description="Allows authenticated pilgrims to stream holy sanctum live 24/7 or per scheduled slots."
            />
            <div className="mt-4">
              <Field label="Live Stream URL / HLS / YouTube Channel ID">
                <div className="flex items-center gap-2">
                  <Input
                    value={form.url}
                    onChange={(e) => set("url", e.target.value)}
                    placeholder="https://youtube.com/embed/live_stream?..."
                  />
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(form.url)}
                    className="rounded-md border border-[#e8e2d8] p-2 text-[#827c72]"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => form.url && window.open(form.url, "_blank")}
                    className="rounded-md border border-[#e8e2d8] p-2 text-[#827c72]"
                  >
                    <ExternalLink size={14} />
                  </button>
                </div>
              </Field>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              <Field label="☀ Morning Darshan Hours">
                <Input
                  value={form.morning}
                  onChange={(e) => set("morning", e.target.value)}
                />
              </Field>
              <Field label="☾ Evening Darshan Hours">
                <Input
                  value={form.evening}
                  onChange={(e) => set("evening", e.target.value)}
                />
              </Field>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#f5f3eb] px-3 py-3">
              <Pill tone="green">
                <Radio size={11} className="mr-1 inline" /> Stream Feed Ready &
                Tested
              </Pill>
              <span className="text-[10px] text-[#888278]">
                ⌁ Latency: &lt;2.4s · HD 1080p 60fps verified
              </span>
            </div>
          </Section>
          <Section
            number="3"
            kicker="Legal compliance"
            title="Trust Verification & Legal Documents"
            description="Upload official legal registration deeds, tax exemption 80G/12A, and verified board resolution."
            icon={ShieldCheck}
          >
            <label className="flex min-h-[170px] cursor-pointer flex-col items-center justify-center rounded-[11px] border border-dashed border-[#e2d9c7] bg-[#f7f5ef] p-5 text-center transition-colors hover:bg-[#f4f1e9] focus-within:ring-2 focus-within:ring-[#f0ad20] focus-within:ring-offset-2">
              <span className="mb-3 grid size-11 place-items-center rounded-full bg-white text-[#b18416]">
                <UploadCloud size={20} />
              </span>
              <strong className="text-[12px] text-[#302e2a]">
                Temple Trust Registration / MOU Document
              </strong>
              <span className="mt-1 text-[10px] text-[#8b857b]">
                Click or drag & drop PDF, JPG, or PNG • Maximum size 10MB
              </span>
              <span className="mt-3 rounded-[7px] bg-white px-4 py-2 text-[10px] font-semibold text-[#514d46]">
                Upload Registration File
              </span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                className="sr-only"
                onChange={(e) => setDoc(e.target.files?.[0]?.name || "")}
              />
            </label>
            {doc && (
              <div className="mt-3 flex items-center justify-between rounded-[9px] bg-[#f5f3ed] p-3">
                <span className="min-w-0 truncate text-[11px] font-medium text-[#514d46]">
                  {doc}
                </span>
                <span className="flex items-center gap-2">
                  <Pill tone="green">Verified</Pill>
                  <button type="button" onClick={() => setDoc("")}>
                    <Trash2 size={14} />
                  </button>
                </span>
              </div>
            )}
          </Section>
        </div>
        <div className="grid min-w-0 gap-5">
          {/* Priest team mapping and offline execution settings. */}
          <Section
            number="4"
            kicker="Offline operations"
            title="Priest Team Mapping"
            description="Assign qualified priests and manage offline execution."
            icon={UsersRound}
          >
            <div className="grid gap-4">
              <Field label="Assign Head Priest / Lead Pandit">
                <Select
                  value={form.head}
                  onChange={(e) => set("head", e.target.value)}
                >
                  <option value="">Select head priest</option>
                  <option>Pt. Radheshyam Mishra (Varanasi - #PND-1042)</option>
                  <option>Pt. Harishankar Tiwari (#PND-1028)</option>
                  <option>Pt. Subramanian Iyer (#PND-1015)</option>
                </Select>
              </Field>
              <Field label="Number of Mapped Temple Priests">
                <Input
                  value={form.pandits}
                  onChange={(e) => set("pandits", e.target.value)}
                />
              </Field>
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase text-[#777168]">
                  Offline Puja Execution Modes
                </label>
                <div className="grid gap-2">
                  <Toggle
                    checked={form.sanctum}
                    onChange={(v) => set("sanctum", v)}
                    label="Sanctum Rituals"
                    description="Conducted physically inside temple premises"
                  />
                  <Toggle
                    checked={form.prasad}
                    onChange={(v) => set("prasad", v)}
                    label="Prasad Postal Dispatch"
                    description="Speed post consecrated bhog to devotee doorstep"
                  />
                </div>
              </div>
            </div>
          </Section>
          {/* Digital services and virtual dakshina settings. */}
          <Section
            number="5"
            kicker="Digital services"
            title="Live Puja & Archana Services"
            description="Digital booking modalities for remote devotees."
            icon={Sparkles}
          >
            <div className="grid gap-2">
              <Toggle
                checked={form.video}
                onChange={(v) => set("video", v)}
                label="Live Video Archana / Sankalp Seva"
                description="Allows devotees to join live streaming ritual via 1-on-1 video call"
              />
              <Toggle
                checked={form.daily}
                onChange={(v) => set("daily", v)}
                label="Daily Shringar & Prasad Booking"
                description="Mail-order sanctum prasad, tulsi mala, and holy vibhuti dispatch"
              />
            </div>
            <div className="mt-4 grid gap-3">
              <Field label="Default Virtual Archana Dakshina (₹)">
                <Input
                  type="number"
                  min="0"
                  value={form.dakshina}
                  onChange={(e) => set("dakshina", e.target.value)}
                />
              </Field>
              <Field label="Priest Slot Allocation Policy">
                <Select
                  value={form.policy}
                  onChange={(e) => set("policy", e.target.value)}
                >
                  <option>
                    Auto-assign available temple pandit for live video seva
                  </option>
                  <option>Manual assignment by temple administrator</option>
                  <option>
                    Round-robin assignment among available pandits
                  </option>
                </Select>
              </Field>
            </div>
          </Section>
          {/* Partner publication and discovery settings. */}
          <Section
            number="6"
            kicker="Publication controls"
            title="Status & Visibility"
            description="Control publication and platform discovery flags."
            icon={SlidersHorizontal}
          >
            <div className="grid gap-2">
              <Toggle
                checked={form.active}
                onChange={(v) => set("active", v)}
                label="Verify & Set Active Partner"
                description="Make temple discoverable immediately upon saving"
              />
              <Toggle
                checked={form.featured}
                onChange={(v) => set("featured", v)}
                label="Featured Temple on App Home"
                description="Highlight in top carousel banner and devotional hub"
              />
            </div>
            <div className="mt-4 rounded-[10px] bg-[#fff5df] p-3 text-[10px] leading-5 text-[#8b6b1b]">
              ⓘ Once published, this temple becomes eligible for live darshan
              streaming, virtual archana, and offline puja booking assignments
              across AstroMul mobile and web apps.
            </div>
          </Section>
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline" onClick={() => save(false)}>
          Save as Draft
        </Button>
        <Button onClick={() => save(true)}>
          <Landmark size={14} /> Publish Temple Partner
        </Button>
      </div>
    </main>
  );
}
