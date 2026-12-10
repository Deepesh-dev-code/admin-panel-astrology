import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpFromLine,
  BookOpen,
  Flame,
  CheckCircle2,
  Clock3,
  Eye,
  IndianRupee,
  Info,
  Landmark,
  PackageCheck,
  Upload,
} from "lucide-react";
import {
  Button,
  Field,
  Input,
  Pill,
  Select,
  Textarea,
} from "../Astrologers/components/ui";

const blank = {
  name: "",
  deity: "",
  category: "Havan & Abhishek",
  duration: "2.5 Hours",
  description: "",
  channels: ["Offline Home & Temple Visit", "Online Video E-Puja"],
  samagri: true,
  samagriDetails: "",
  solo: "2100",
  group: "5500",
  grand: "9000",
  online: "1500",
  publishImmediately: true,
  featured: false,
};
const channelOptions = [
  {
    value: "Offline Home & Temple Visit",
    title: "Offline Home & Temple Visit",
    description:
      "Pandits travel to devotee premises or consecrated temple shrines for physical sankalp & havan.",
    icon: Landmark,
  },
  {
    value: "Online Video E-Puja",
    title: "Online Video E-Puja",
    description:
      "Devotee joins via interactive live 1–1 video stream with live name/gotra sankalp.",
    icon: BookOpen,
  },
];
function SectionTitle({ number, icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3 border-b border-[#eee9e1] pb-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffe5b0] text-[14px] font-bold text-[#805b13]">
        {number}
      </span>
      <div className="min-w-0">
        <h2 className="m-0 flex items-center gap-2 text-[16px] font-bold text-[#302e2a]">
          <Icon size={17} className="text-[#947016]" />
          {title}
        </h2>
        <p className="mt-1 max-w-[430px] text-[11px] leading-[1.45] text-[#858077]">
          {description}
        </p>
      </div>
    </div>
  );
}
function Toggle({ checked, onChange, title, description }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-[#eee9e1] bg-[#f8f6f0] p-3">
      <span className="min-w-0">
        <strong className="block text-[12px] text-[#302e2a]">{title}</strong>
        <small className="mt-1 block text-[10px] leading-4 text-[#858077]">
          {description}
        </small>
      </span>
      <span className="relative inline-flex h-[22px] w-[42px] shrink-0 items-center">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-label={title}
          className="peer sr-only"
        />
        <span
          className={`absolute inset-0 rounded-full transition-colors duration-200 ${checked ? "bg-[#efad1d]" : "bg-[#d5d2cc]"} peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#bd8610]`}
        />
        <span
          className={`pointer-events-none absolute left-[3px] top-[3px] size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`}
        />
      </span>
    </label>
  );
}
export default function AddPuja({ setPujas }) {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [form, setForm] = useState(blank);
  const [iconFile, setIconFile] = useState(null);
  const [notice, setNotice] = useState("");
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  const toggleChannel = (value) =>
    setForm((current) => ({
      ...current,
      channels: current.channels.includes(value)
        ? current.channels.filter((x) => x !== value)
        : [...current.channels, value],
    }));
  const save = (status) => {
    if (!form.name.trim() || !form.deity.trim() || !form.description.trim()) {
      setNotice("Please complete Puja Name, Presiding Deity and Description.");
      return;
    }
    if (!form.channels.length) {
      setNotice("Select at least one execution channel.");
      return;
    }
    if (form.samagri && !form.samagriDetails.trim()) {
      setNotice(
        "Please enter the samagri kit inclusions or turn off the samagri option.",
      );
      return;
    }
    const id = `PUJA-${Math.floor(10000 + Math.random() * 89999)}`;
    const finalStatus =
      status === "Draft" || !form.publishImmediately ? "Draft" : "Published";
    const item = {
      ...form,
      id,
      name: form.name.trim(),
      deity: form.deity.trim(),
      description: form.description.trim(),
      prices: {
        solo: Number(form.solo) || 0,
        group: Number(form.group) || 0,
        grand: Number(form.grand) || 0,
        online: Number(form.online) || 0,
      },
      status: finalStatus,
      iconName: iconFile?.name || "",
      createdAt: new Date().toISOString(),
    };
    setPujas((current) => [item, ...current]);
    navigate("/puja", { state: { created: true, status: finalStatus } });
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#faf8f1] px-[30px] pt-6 pb-10 max-[1100px]:px-[18px] max-[560px]:px-3">
      <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => navigate("/puja")}
            className="mb-5 inline-flex items-center gap-1 text-[13px] font-medium text-[#625e57] hover:text-[#a96f00]"
          >
            <ArrowLeft size={15} /> Back to Puja Catalog
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[24px] font-bold tracking-[-.6px] text-[#26251f] max-[560px]:text-[20px]">
              Add New Puja & Ritual
            </h1>
            <Pill tone="amber">Admin</Pill>
          </div>
          <p className="mt-1 max-w-[720px] text-[13px] leading-[1.5] text-[#77736c]">
            Configure Vedic ritual details, execution modes, dynamic
            1/3/5-pandit offline pricing tiers, and samagri inclusions.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 pt-3">
          <Button variant="outline" onClick={() => save("Draft")}>
            ▣ Save as Draft
          </Button>
          <Button onClick={() => save("Published")}>
            <ArrowUpFromLine size={14} /> Publish Puja
          </Button>
        </div>
      </header>
      {notice && (
        <div
          role="alert"
          className="mb-4 rounded-[9px] border border-[#f1d4ce] bg-[#fff5f2] px-3 py-2.5 text-[12px] text-[#bd5546]"
        >
          {notice}
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(300px,.95fr)] items-start gap-6 max-[900px]:grid-cols-1 max-[560px]:gap-4">
        <div className="grid min-w-0 gap-6 max-[560px]:gap-4">
          <section className="min-w-0 rounded-[14px] border border-[#e7e2d8] bg-white p-[26px] shadow-[0_1px_3px_rgb(35_30_20_/_5%)] max-[700px]:p-4 max-[560px]:p-3">
            <SectionTitle
              number="1"
              icon={BookOpen}
              title="Ritual Basic Details & Category"
              description="Define canonical puja identity, presiding deity, category taxonomy, and sacred duration."
            />
            <div className="mb-5 flex min-h-[108px] items-center gap-4 rounded-[12px] border border-[#e8e2d8] bg-[#f7f5ef] p-4 max-[560px]:flex-wrap">
              <div className="grid size-[74px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#eee4d0] text-[#96701c]">
                {iconFile ? (
                  <span className="px-2 text-center text-[10px]">
                    {iconFile.name}
                  </span>
                ) : (
                  <Flame size={30} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Button
                  variant="outline"
                  onClick={() => fileRef.current?.click()}
                >
                  <Upload size={13} /> Upload Ritual Icon
                </Button>
                <p className="mt-2 text-[11px] text-[#858077]">
                  JPG or PNG, min 400×400px. Max file size: 3MB.
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f && f.size > 3 * 1024 * 1024) {
                      setNotice("Ritual icon must be smaller than 3MB.");
                      return;
                    }
                    setIconFile(f || null);
                  }}
                />
              </div>
              {iconFile && (
                <button
                  type="button"
                  onClick={() => setIconFile(null)}
                  className="text-[11px] font-semibold text-[#bd5546]"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
              <Field label="Puja Canonical Name *">
                <Input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="e.g. Maha Rudrabhishek Puja"
                />
              </Field>
              <Field label="Presiding Deity / Devata *">
                <Input
                  value={form.deity}
                  onChange={(e) => update("deity", e.target.value)}
                  placeholder="e.g. Lord Shiva"
                />
              </Field>
              <Field label="Ritual Category *">
                <Select
                  value={form.category}
                  onChange={(e) => update("category", e.target.value)}
                >
                  {[
                    "Havan & Abhishek",
                    "Griha Pravesh",
                    "Marriage & Sanskar",
                    "Dosha Nivaran",
                    "Festival & Special Puja",
                    "Path & Jaap",
                    "Other",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Standard Auspicious Duration *">
                <div className="relative">
                  <Input
                    value={form.duration}
                    onChange={(e) => update("duration", e.target.value)}
                    placeholder="e.g. 2.5 Hours"
                    className="w-full pr-9"
                  />
                  <Clock3
                    size={15}
                    className="pointer-events-none absolute right-3 top-2.5 text-[#8a857c]"
                  />
                </div>
              </Field>
            </div>
            <Field label="Detailed Ritual Description & Significance *">
              <div className="flex justify-end text-[10px] text-[#918b81]">
                {form.description.length}/500 characters
              </div>
              <Textarea
                maxLength={500}
                rows={4}
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe the traditional ritual, mantras, significance and blessings..."
              />
            </Field>
          </section>
          <section className="min-w-0 rounded-[14px] border border-[#e7e2d8] bg-white p-[26px] shadow-[0_1px_3px_rgb(35_30_20_/_5%)] max-[700px]:p-4 max-[560px]:p-3">
            <SectionTitle
              number="2"
              icon={PackageCheck}
              title="Execution Modes & Samagri Inclusions"
              description="Configure service fulfillment channels and sacred offerings supplied by AstroMul."
            />
            <Field label="Select Applicable Execution Channels *">
              <div className="mt-2 grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
                {channelOptions.map(
                  ({ value, title, description, icon: Icon }) => (
                    <button
                      type="button"
                      key={value}
                      onClick={() => toggleChannel(value)}
                      className={`min-h-[136px] rounded-[12px] border-2 p-3.5 text-left transition-colors ${form.channels.includes(value) ? "border-[#efb52d] bg-[#fffaf0]" : "border-[#e8e2d8] bg-white hover:border-[#e6c978]"}`}
                    >
                      <span className="flex items-start gap-2">
                        <span
                          className={`mt-0.5 grid size-4 shrink-0 place-items-center rounded-[3px] ${form.channels.includes(value) ? "bg-[#efb52d] text-white" : "border border-[#d6d0c5]"}`}
                        >
                          {form.channels.includes(value) ? "✓" : ""}
                        </span>
                        <Icon size={16} className="mt-0.5 text-[#947016]" />
                        <strong className="text-[12px] leading-4 text-[#302e2a]">
                          {title}
                        </strong>
                      </span>
                      <p className="mt-2 pl-6 text-[10px] leading-[1.45] text-[#858077]">
                        {description}
                      </p>
                    </button>
                  ),
                )}
              </div>
            </Field>
            <div className="my-5 border-t border-[#eee9e1]" />
            <Toggle
              checked={form.samagri}
              onChange={(v) => update("samagri", v)}
              title="Samagri / Puja Kit Included by AstroMul"
              description="When enabled, certified pure organic samagri kit is dispatched or brought by assigned pandit."
            />
            {form.samagri && (
              <Field label="Complete Samagri Kit Inclusions *">
                <Textarea
                  rows={4}
                  value={form.samagriDetails}
                  onChange={(e) => update("samagriDetails", e.target.value)}
                  placeholder="List all included puja materials, flowers, offerings and sacred items..."
                />
              </Field>
            )}
          </section>
        </div>
        <div className="grid min-w-0 gap-6">
          <section className="min-w-0 rounded-[14px] border border-[#e7e2d8] bg-white p-[26px] shadow-[0_1px_3px_rgb(35_30_20_/_5%)] max-[700px]:p-4 max-[560px]:p-3">
            <SectionTitle
              number="3"
              icon={IndianRupee}
              title="Dynamic Pandit Pricing Tiers"
              description="Configure scalable dakshina based on pandit group size and ritual grandeur."
            />
            <div className="mb-4 flex gap-2 rounded-[11px] border border-[#f0dfb6] bg-[#fffaf0] p-3.5 text-[10px] leading-[1.5] text-[#766b52]">
              <Info size={16} className="shrink-0 text-[#947016]" />
              Set scalable base dakshina for 1, 3, or 5 pandit offline anushthan
              teams. Commission splits are auto-calculated at checkout.
            </div>
            {[
              [
                "solo",
                "1 Pandit Base Price (Solo)",
                "TIER 1",
                "Suitable for standard home puja & basic sankalp",
              ],
              [
                "group",
                "3 Pandits Group Price (Trimurti)",
                "TIER 2",
                "Includes lead acharya + 2 chanting pandits",
              ],
              [
                "grand",
                "5 Pandits Grand Team Price (Maha Team)",
                "TIER 3",
                "Full Vedic anushthan with continuous jaap & havan",
              ],
              [
                "online",
                "Online E-Puja Fixed Dakshina (₹)",
                "VIRTUAL",
                "Virtual 1-on-1 sanctum sankalp dakshina",
              ],
            ].map(([key, title, tier, help], i) => (
              <div
                key={key}
                className="mb-3 rounded-[12px] border border-[#e8e2d8] bg-[#f8f6f0] p-3.5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <strong className="text-[11px] text-[#302e2a]">
                    <span
                      className={`mr-1.5 inline-block size-2 rounded-full ${i === 3 ? "bg-[#77736c]" : "bg-[#e9ad21]"}`}
                    />
                    {title}
                  </strong>
                  <span className="text-[9px] font-semibold text-[#858077]">
                    {tier}
                  </span>
                </div>
                <div className="relative">
                  <IndianRupee
                    size={14}
                    className="absolute left-3 top-3 text-[#625e57]"
                  />
                  <Input
                    type="number"
                    min="0"
                    value={form[key]}
                    onChange={(e) => update(key, e.target.value)}
                    className="w-full pl-8 font-semibold"
                  />
                </div>
                <p className="mt-2 text-[10px] text-[#858077]">{help}</p>
              </div>
            ))}
          </section>
          <section className="min-w-0 rounded-[14px] border border-[#e7e2d8] bg-white p-[26px] shadow-[0_1px_3px_rgb(35_30_20_/_5%)] max-[700px]:p-4 max-[560px]:p-3">
            <SectionTitle
              number="4"
              icon={Eye}
              title="Publishing & Catalog Visibility"
              description="Control publication state and mobile app discovery channels."
            />
            <div className="grid gap-3">
              <Toggle
                checked={form.publishImmediately}
                onChange={(v) => update("publishImmediately", v)}
                title="Publish & Make Live Immediately"
                description="Make ritual instantly bookable across iOS, Android, and web portal."
              />
              <Toggle
                checked={form.featured}
                onChange={(v) => update("featured", v)}
                title="Featured Puja on Homepage Carousel"
                description="Pin as prominent banner in the customer app home screen."
              />
            </div>
            <div className="mt-4 flex gap-2 rounded-[11px] border border-[#f0dfb6] bg-[#fff8e9] p-3.5 text-[10px] leading-[1.5] text-[#92702c]">
              <Info size={16} className="shrink-0" />
              Once published, this ritual will instantly appear in the app
              catalog with the configured dynamic 1/3/5-pandit pricing options
              and offline/online filters.
            </div>
            <div className="mt-6 grid gap-2">
              <Button className="w-full" onClick={() => save("Published")}>
                <CheckCircle2 size={14} /> Publish Puja Ritual
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => navigate("/puja")}
              >
                Discard Changes
              </Button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
