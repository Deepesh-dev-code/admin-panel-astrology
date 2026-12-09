import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Check } from "lucide-react";
import {
  Button,
  Field,
  Input,
  PageHeading,
  Panel,
  Select,
  Textarea,
} from "./components/ui";
export default function AddAstrologer({ categories, setAstrologers }) {
  const nav = useNavigate();
  // Form defaults, validation feedback, and simple field updates.
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    experience: "",
    city: "",
    rate: "35",
    audioRate: "40",
    videoRate: "55",
    share: "30",
    bio: "",
    languages: ["Hindi"],
    categories: [],
    status: "Offline",
  });
  const [notice, setNotice] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (k, v) =>
    set(
      k,
      form[k].includes(v) ? form[k].filter((x) => x !== v) : [...form[k], v],
    );
  // Create the shared collection record with its default profile fields.
  function addAstrologer(data) {
    setAstrologers((current) => {
      // Keep the collection and optional list fields safe for the listing UI.
      const existing = Array.isArray(current) ? current : [];
      const newAstrologer = {
        ...data,
        id: `AST-${2100 + existing.length}`,
        avatar: (data.name || "NA")
          .trim()
          .split(/\\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase(),
        // The listing can safely call .includes() on these fields.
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
      };

      return [newAstrologer, ...existing];
    });
  }
  // Validate required contact fields, then save as draft or publish.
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
      share: Number(form.share) || 30,
      application,
      expertise:
        categories
          .filter((c) => form.categories.includes(c.id))
          .map((c) => c.name)
          .join(", ") || "General Astrology",
    });
    nav("/astrologers");
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3">
      {/* Form title, save actions, and validation message. */}
      <PageHeading
        title="Add New Astrologer"
        description="Register an astrologer, configure consultation expertise, upload verification documents, and publish the profile."
        back="/astrologers"
        actions={
          <>
            <Button variant="outline" onClick={() => submit("Draft")}>
              Save as Draft
            </Button>
            <Button onClick={() => submit("Approved")}>
              {" "}
              <Check size={13} /> Publish Astrologer
            </Button>
          </>
        }
      />
      {notice && (
        <p className="mb-3 rounded-lg bg-[#fff0ec] p-3 text-[10px] text-[#c34f40]">
          {notice}
        </p>
      )}
      <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(260px,.9fr)] items-start gap-4 max-[900px]:grid-cols-1">
        <div className="grid gap-4">
          {/* Profile identity, consultation categories, languages, and bio. */}
          <Panel
            title="1. Basic Profile & Consultation Expertise"
            subtitle="Enter the primary bio, contact details and specialisation credentials"
          >
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-[#faf9f6] p-3">
              <div className="grid size-11 place-items-center rounded-full border border-dashed border-[#d8cdb7] bg-white text-[#c09a48]">
                <Upload size={17} />
              </div>
              <div>
                <Button variant="outline">Upload Photo</Button>
                <p className="mt-1 text-[11px] text-[#918b81]">
                  JPG or PNG, min 400×400px
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              <Field label="FULL NAME / ACHARYA TITLE">
                <Input
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Enter astrologer name"
                />
              </Field>
              <Field label="MOBILE NUMBER">
                <Input
                  value={form.mobile}
                  onChange={(e) => set("mobile", e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                />
              </Field>
              <Field label="EMAIL ADDRESS">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="name@example.com"
                />
              </Field>
              <Field label="YEARS OF EXPERIENCE">
                <Input
                  type="number"
                  min="0"
                  value={form.experience}
                  onChange={(e) => set("experience", e.target.value)}
                  placeholder="e.g. 8 Years"
                />
              </Field>
              <Field label="CITY & STATE">
                <Input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="City, State"
                />
              </Field>
              <Field label="ACCOUNT STATUS">
                <Select
                  value={form.status}
                  onChange={(e) => set("status", e.target.value)}
                >
                  <option>Offline</option>
                  <option>Online</option>
                </Select>
              </Field>
            </div>
            <div className="mt-4">
              <Field
                label="ASSIGNED CATEGORIES"
                hint="Select one or more consultation categories."
              >
                <div className="mt-1 flex flex-wrap gap-2">
                  {categories
                    .filter((c) => c.status === "Active")
                    .map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => toggle("categories", c.id)}
                        className={`rounded-full border px-3 py-2 text-[12px] font-semibold ${form.categories.includes(c.id) ? "border-[#f0c05a] bg-[#fff4d9] text-[#9b6908]" : "border-[#e8e2d8] bg-white text-[#77736c]"}`}
                      >
                        {c.name}
                        {form.categories.includes(c.id) ? " ✓" : " +"}
                      </button>
                    ))}
                </div>
              </Field>
            </div>
            <div className="mt-4">
              <Field label="FLUENT LANGUAGES">
                <div className="mt-1 flex flex-wrap gap-2">
                  {[
                    "Hindi",
                    "English",
                    "Sanskrit",
                    "Tamil",
                    "Marathi",
                    "Malayalam",
                    "Bengali",
                  ].map((l) => (
                    <button
                      type="button"
                      key={l}
                      onClick={() => toggle("languages", l)}
                      className={`rounded-full border px-3 py-2 text-[12px] ${form.languages.includes(l) ? "border-[#f0c05a] bg-[#fff4d9] text-[#9b6908]" : "border-[#e8e2d8] text-[#77736c]"}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <Field label="SHORT PUBLIC BIO">
              <Textarea
                value={form.bio}
                onChange={(e) => set("bio", e.target.value)}
                placeholder="Write a short introduction for seeker discovery cards..."
              />
            </Field>
          </Panel>
          {/* Verification document and introduction audio upload fields. */}
          <Panel
            title="2. KYC Credentials & 30-Second Intro Audio"
            subtitle="Upload identity, qualification proof and applicant introduction"
          >
            <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
              {[
                "Identity & KYC Proof (Aadhaar / PAN)",
                "Jyotish Qualification / Certificate",
              ].map((x) => (
                <label
                  key={x}
                  className="grid min-h-[100px] cursor-pointer place-items-center rounded-lg border border-dashed border-[#e3d8c2] bg-[#faf9f6] p-3 text-center"
                >
                  <Upload size={18} className="text-[#c69a36]" />
                  <span className="text-[12px] font-bold">{x}</span>
                  <span className="text-[11px] text-[#918b81]">
                    Click to upload PDF / JPG · Max 5MB
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="sr-only"
                  />
                </label>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#eee9e1] p-3">
              <div>
                <p className="text-[12px] font-bold">
                  30-Second Introduction Audio (MP3 / AAC)
                </p>
                <p className="mt-1 text-[11px] text-[#918b81]">
                  Clear voice bio for seeker discovery cards
                </p>
              </div>
              <label className="cursor-pointer">
                <Button variant="outline">Upload Audio</Button>
                <input type="file" accept="audio/*" className="sr-only" />
              </label>
            </div>
          </Panel>
        </div>
        <div className="grid gap-4">
          {/* Rates and commission settings. */}
          <Panel
            title="3. Consultation Pricing & Commission"
            subtitle="Set per-minute rates and platform revenue split"
          >
            <div className="grid gap-3">
              <Field label="CHAT RATE (₹ / MIN)">
                <Input
                  type="number"
                  value={form.rate}
                  onChange={(e) => set("rate", e.target.value)}
                />
              </Field>
              <Field label="AUDIO CALL RATE (₹ / MIN)">
                <Input
                  type="number"
                  value={form.audioRate}
                  onChange={(e) => set("audioRate", e.target.value)}
                />
              </Field>
              <Field label="VIDEO CALL RATE (₹ / MIN)">
                <Input
                  type="number"
                  value={form.videoRate}
                  onChange={(e) => set("videoRate", e.target.value)}
                />
              </Field>
              <Field label="PLATFORM COMMISSION SHARE (%)">
                <Select
                  value={form.share}
                  onChange={(e) => set("share", e.target.value)}
                >
                  <option value="50">50% Platform / 50% Astrologer</option>
                  <option value="70">70% Platform / 30% Astrologer</option>
                  <option value="30">30% Platform / 70% Astrologer</option>
                </Select>
              </Field>
            </div>
          </Panel>
          {/* Visibility options and onboarding guidance. */}
          <Panel
            title="4. Visibility, Boost & Account Status"
            subtitle="Configure catalog visibility and discovery settings"
          >
            <div className="grid gap-3">
              {[
                "Auto-Verify KYC & Go Live Immediately",
                "Enable Profile Boost (70% Admin / 30% Astro)",
                "Featured Astrologer Tag",
              ].map((x, i) => (
                <label
                  key={x}
                  className="flex items-center justify-between gap-2 text-[12px] font-semibold text-[#514d46]"
                >
                  {x}
                  <input
                    type="checkbox"
                    defaultChecked={i === 0}
                    className="size-4 accent-[#e6a71a]"
                  />
                </label>
              ))}
              <Field label="ACHIEVEMENT LEVEL">
                <Select>
                  <option>Level 1 · Rising Astrologer (Default)</option>
                  <option>Level 2 · Trusted Astrologer</option>
                  <option>Level 3 · Expert</option>
                  <option>Level 4 · Top Rated</option>
                </Select>
              </Field>
            </div>
            <p className="mt-4 rounded-lg bg-[#fff7e7] p-3 text-[11px] leading-4 text-[#92702c]">
              Once published, login credentials and onboarding commission are
              automatically generated and sent to the astrologer's registered
              mobile and email.
            </p>
          </Panel>
        </div>
      </div>
    </main>
  );
}
