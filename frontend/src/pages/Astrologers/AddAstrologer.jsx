import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  FileText,
  ImagePlus,
  Info,
  Mic,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import { Button, PageHeading } from "./components/ui";

const inputClass =
  "h-[41px] w-full rounded-[9px] border border-[#e6e1d8] bg-[#faf9f6] px-3 text-[12px] text-[#393630] outline-none transition focus:border-[#e7b43b] focus:ring-2 focus:ring-[#f5dfaa]/40";
const labelClass = "mb-1.5 block text-[11px] font-semibold text-[#393630]";

function FormField({ label, children, className = "" }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function SectionCard({ title, subtitle, children, className = "" }) {
  return (
    <section className={`min-w-0 rounded-[13px] border border-[#e8e3da] bg-white p-[25px] shadow-[0_1px_3px_rgb(0_0_0_/_4%)] max-[560px]:p-4 ${className}`}>
      <div className="mb-5 border-b border-[#eeeae3] pb-3">
        <h2 className="text-[14px] font-bold text-[#302e2a]">{title}</h2>
        <p className="mt-1 text-[11px] text-[#918b81]">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-[12px] font-semibold leading-[1.35] text-[#393630]">
      <span className="max-w-[245px]">{label}</span>
      <span className="relative inline-flex h-[25px] w-[43px] shrink-0 items-center">
        <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
        <span className="absolute inset-0 rounded-full bg-[#e9e7e1] transition peer-checked:bg-[#f0b323]" />
        <span className="absolute left-[3px] size-[19px] rounded-full bg-white shadow-sm transition peer-checked:translate-x-[18px]" />
      </span>
    </label>
  );
}

export default function AddAstrologer({ categories = [], setAstrologers }) {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    experience: "",
    city: "",
    rate: "35",
    audioRate: "40",
    videoRate: "55",
    share: "50",
    bio: "",
    languages: ["Hindi"],
    categories: [],
    status: "Offline",
  });
  const [notice, setNotice] = useState("");
  const [autoVerify, setAutoVerify] = useState(true);
  const [boostEnabled, setBoostEnabled] = useState(false);
  const [featured, setFeatured] = useState(false);
  const [achievement, setAchievement] = useState("Level 1 · Rising Astrologer (Default)");
  const [photoName, setPhotoName] = useState("");
  const [kycFile, setKycFile] = useState("");
  const [qualificationFile, setQualificationFile] = useState("");
  const [audioFile, setAudioFile] = useState("");

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const toggle = (key, value) =>
    setForm((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));

  function addAstrologer(data) {
    setAstrologers((current) => {
      const existing = Array.isArray(current) ? current : [];
      const newAstrologer = {
        ...data,
        id: `AST-${2100 + existing.length}`,
        avatar: (data.name || "NA")
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase(),
        languages: Array.isArray(data.languages) ? data.languages : [],
        categories: Array.isArray(data.categories) ? data.categories : [],
        boost: Array.isArray(data.boost) ? data.boost : [],
        status: data.status || "Offline",
        application: data.application || "Approved",
        rating: 0,
        reviews: 0,
        consultations: 0,
        earnings: 0,
        joined: "Today",
        kyc: "Pending",
        intro: "Pending Review",
        photoName,
        kycFile,
        qualificationFile,
        audioFile,
        boostEnabled,
        featured,
        achievement,
      };
      return [newAstrologer, ...existing];
    });
  }

  const submit = (application) => {
    if (!form.name.trim() || !form.mobile.trim() || !form.email.trim()) {
      setNotice("Please complete name, mobile number and email address.");
      return;
    }

    addAstrologer({
      ...form,
      experience: Number(form.experience) || 0,
      rate: Number(form.rate) || 0,
      audioRate: Number(form.audioRate) || 0,
      videoRate: Number(form.videoRate) || 0,
      share: Number(form.share) || 50,
      status: autoVerify ? "Online" : form.status,
      application,
      expertise:
        categories
          .filter((category) => form.categories.includes(category.id))
          .map((category) => category.name)
          .join(", ") || "General Astrology",
    });
    nav("/astrologers");
  };

  const activeCategories = categories.filter((category) => category.status === "Active");
  const languageOptions = ["Hindi", "Sanskrit", "English", "Tamil", "Marathi", "Malayalam", "Bengali"];

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3">
      <PageHeading
        title="Add New Astrologer"
        description="Onboard a verified astrologer directly with expertise categories, per-minute pricing, KYC documents, and intro audio."
        back="/astrologers"
        actions={
          <>
            <Button variant="outline" onClick={() => submit("Draft")}>Save as Draft</Button>
            <Button onClick={() => submit("Approved")}><Check size={13} /> Publish Astrologer</Button>
          </>
        }
      />

      {notice && (
        <p className="mb-3 rounded-lg border border-[#f2d3cc] bg-[#fff0ec] p-3 text-[11px] text-[#c34f40]">
          {notice}
        </p>
      )}

      <div className="grid grid-cols-[minmax(0,1.85fr)_minmax(280px,.92fr)] items-start gap-6 max-[900px]:grid-cols-1 max-[900px]:gap-4">
        <div className="grid min-w-0 gap-6 max-[900px]:gap-4">
          <SectionCard
            title="1. Basic Profile & Consultation Expertise"
            subtitle="Enter the primary bio, contact details, and spiritual specialization credentials."
          >
            <div className="mb-5 flex min-h-[94px] items-center gap-4 rounded-[12px] border border-[#eee9e1] bg-[#faf9f6] px-4 py-3">
              <div className="grid size-[68px] shrink-0 place-items-center rounded-full border border-[#e5dfd4] bg-white text-[#8b877f]">
                {photoName ? <ImagePlus size={22} /> : <UserRound size={23} />}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <label className="inline-flex h-[34px] cursor-pointer items-center rounded-[8px] border border-[#e6e1d8] bg-white px-3 text-[11px] font-semibold text-[#393630] shadow-[0_1px_2px_rgb(0_0_0_/_3%)] hover:bg-[#faf9f6]">
                  Upload Photo
                  <input type="file" accept="image/jpeg,image/png" className="sr-only" onChange={(event) => setPhotoName(event.target.files?.[0]?.name || "")} />
                </label>
                <span className="text-[10px] text-[#918b81]">JPG or PNG, min 400×400px</span>
                {photoName && <span className="w-full truncate text-[10px] text-[#6f8b70]">{photoName}</span>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 max-[560px]:grid-cols-1">
              <FormField label="Full Name / Acharya Title" className="col-span-2 max-[560px]:col-span-1">
                <input className={inputClass} value={form.name} onChange={(event) => set("name", event.target.value)} placeholder="Enter astrologer name" />
              </FormField>
              <FormField label="Mobile Number">
                <input className={inputClass} value={form.mobile} onChange={(event) => set("mobile", event.target.value)} placeholder="+91 98XXXXXXXX" />
              </FormField>
              <FormField label="Email Address">
                <input type="email" className={inputClass} value={form.email} onChange={(event) => set("email", event.target.value)} placeholder="name@example.com" />
              </FormField>
              <FormField label="Years of Experience">
                <input type="number" min="0" className={inputClass} value={form.experience} onChange={(event) => set("experience", event.target.value)} placeholder="e.g. 8 Years" />
              </FormField>
              <FormField label="City & State">
                <input className={inputClass} value={form.city} onChange={(event) => set("city", event.target.value)} placeholder="City, State" />
              </FormField>
            </div>

            <div className="mt-5">
              <p className={labelClass}>Assigned Categories</p>
              <div className="flex flex-wrap gap-2">
                {activeCategories.map((category) => {
                  const selected = form.categories.includes(category.id);
                  return (
                    <button type="button" key={category.id} onClick={() => toggle("categories", category.id)} className={`rounded-full border px-3 py-[6px] text-[11px] font-medium transition ${selected ? "border-[#f0d79e] bg-[#fff7e8] text-[#a47713]" : "border-[#e8e2d8] bg-white text-[#77736c] hover:border-[#e8c979]"}`}>
                      {category.name} <span className="ml-1">{selected ? "×" : "+"}</span>
                    </button>
                  );
                })}
                {activeCategories.length === 0 && <span className="text-[11px] text-[#918b81]">No active categories available.</span>}
              </div>
            </div>

            <div className="mt-5">
              <p className={labelClass}>Fluent Languages</p>
              <div className="flex flex-wrap gap-2">
                {languageOptions.map((language) => {
                  const selected = form.languages.includes(language);
                  return (
                    <button type="button" key={language} onClick={() => toggle("languages", language)} className={`rounded-full border px-3 py-[6px] text-[11px] transition ${selected ? "border-[#e8e2d8] bg-[#f7f5f0] text-[#514d46]" : "border-[#e8e2d8] bg-white text-[#918b81] hover:bg-[#faf9f6]"}`}>
                      {language} <span className="ml-1">{selected ? "×" : "+"}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="astrologer-bio" className={labelClass}>Short Public Bio</label>
                <span className="text-[10px] text-[#918b81]">{form.bio.length} / 300</span>
              </div>
              <textarea id="astrologer-bio" maxLength={300} rows={3} value={form.bio} onChange={(event) => set("bio", event.target.value)} placeholder="Write a short introduction for seeker discovery cards..." className="min-h-[88px] w-full resize-y rounded-[9px] border border-[#e6e1d8] bg-[#faf9f6] px-3 py-2.5 text-[12px] leading-[1.55] text-[#393630] outline-none focus:border-[#e7b43b] focus:ring-2 focus:ring-[#f5dfaa]/40" />
            </div>
          </SectionCard>

          <SectionCard
            title="2. KYC Credentials & 30-Second Intro Audio"
            subtitle="Upload government identity proof, astrology certification, and applicant audio pitch."
          >
            <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
              <label className="grid min-h-[122px] cursor-pointer content-center justify-items-center gap-1 rounded-[11px] border border-dashed border-[#e3d8c2] bg-[#faf9f6] px-3 py-4 text-center hover:bg-[#f8f5ef]">
                <span className="mb-1 grid size-10 place-items-center rounded-full border border-[#eee9e1] bg-white text-[#e34a68]"><FileText size={17} /></span>
                <span className="text-[11px] font-bold text-[#393630]">Identity & KYC Proof (Aadhaar / PAN)</span>
                <span className="text-[10px] text-[#918b81]">{kycFile || "Click to upload PDF or JPG · Max 5MB"}</span>
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(event) => setKycFile(event.target.files?.[0]?.name || "")} />
              </label>
              <label className="grid min-h-[122px] cursor-pointer content-center justify-items-center gap-1 rounded-[11px] border border-dashed border-[#e3d8c2] bg-[#faf9f6] px-3 py-4 text-center hover:bg-[#f8f5ef]">
                <span className="mb-1 grid size-10 place-items-center rounded-full border border-[#eee9e1] bg-white text-[#d88a17]"><FileText size={17} /></span>
                <span className="text-[11px] font-bold text-[#393630]">Jyotish Qualification / Certificate</span>
                <span className="text-[10px] text-[#918b81]">{qualificationFile || "Click to upload degree or certificate"}</span>
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(event) => setQualificationFile(event.target.files?.[0]?.name || "")} />
              </label>
            </div>

            <div className="mt-4 rounded-[11px] border border-[#eee9e1] bg-[#faf9f6] p-4">
              <p className="mb-3 text-[11px] font-bold text-[#393630]">30-Second Introduction Audio (MP3 / AAC)</p>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[9px] border border-[#eee9e1] bg-white p-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-[9px] border border-[#f0dfb9] bg-[#fff8e9] text-[#e8a91d]"><Mic size={17} /></span>
                  <div>
                    <p className="text-[11px] font-bold text-[#393630]">Max 30 seconds</p>
                    <p className="mt-1 text-[10px] text-[#918b81]">{audioFile || "Clear voice bio for seeker discovery cards"}</p>
                  </div>
                </div>
                <label className="inline-flex h-[34px] cursor-pointer items-center rounded-[8px] border border-[#e6e1d8] bg-white px-3 text-[11px] font-semibold text-[#393630] hover:bg-[#faf9f6]">
                  Upload Audio File
                  <input type="file" accept="audio/mpeg,audio/aac,audio/*" className="sr-only" onChange={(event) => setAudioFile(event.target.files?.[0]?.name || "")} />
                </label>
              </div>
            </div>
          </SectionCard>
        </div>

        <div className="grid min-w-0 content-start gap-6 max-[900px]:grid-cols-2 max-[700px]:grid-cols-1 max-[900px]:gap-4">
          <SectionCard
            title="3. Consultation Pricing & Commission"
            subtitle="Set per-minute fee rates and platform revenue split."
            className="!p-6 max-[560px]:!p-4"
          >
            <div className="grid gap-4">
              <FormField label="Chat Rate (₹ / min)">
                <input type="number" min="0" className={inputClass} value={form.rate} onChange={(event) => set("rate", event.target.value)} />
              </FormField>
              <FormField label="Audio Call Rate (₹ / min)">
                <input type="number" min="0" className={inputClass} value={form.audioRate} onChange={(event) => set("audioRate", event.target.value)} />
              </FormField>
              <FormField label="Video Call Rate (₹ / min)">
                <input type="number" min="0" className={inputClass} value={form.videoRate} onChange={(event) => set("videoRate", event.target.value)} />
              </FormField>
              <FormField label="Platform Commission Share (%)">
                <select className={inputClass} value={form.share} onChange={(event) => set("share", event.target.value)}>
                  <option value="50">50% Platform / 50% Astrologer</option>
                  <option value="70">70% Platform / 30% Astrologer</option>
                  <option value="30">30% Platform / 70% Astrologer</option>
                </select>
              </FormField>
            </div>
          </SectionCard>

          <SectionCard
            title="4. Visibility, Boost & Account Status"
            subtitle="Configure live catalog status and discovery tier."
            className="!p-6 max-[560px]:!p-4"
          >
            <div className="space-y-4">
              <Toggle label="Auto-Verify KYC & Go Live Immediately" checked={autoVerify} onChange={() => setAutoVerify((value) => !value)} />
              <Toggle label="Enable Profile Boost (70% Admin / 30% Astro)" checked={boostEnabled} onChange={() => setBoostEnabled((value) => !value)} />
              <Toggle label="Featured Astrologer Tag" checked={featured} onChange={() => setFeatured((value) => !value)} />
              <div className="border-t border-[#eeeae3] pt-4">
                <FormField label="Achievement Level">
                  <select className={inputClass} value={achievement} onChange={(event) => setAchievement(event.target.value)}>
                    <option>Level 1 · Rising Astrologer (Default)</option>
                    <option>Level 2 · Trusted Astrologer</option>
                    <option>Level 3 · Expert</option>
                    <option>Level 4 · Top Rated</option>
                  </select>
                </FormField>
              </div>
            </div>
            <div className="mt-4 flex gap-2 rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] p-3 text-[10px] leading-[1.55] text-[#918b81]">
              <Info size={14} className="mt-0.5 shrink-0 text-[#e6a91c]" />
              <span>Once published, login credentials and onboarding confirmation are automatically sent to the astrologer’s registered mobile and email.</span>
            </div>
          </SectionCard>
        </div>
      </div>
    </main>
  );
}
