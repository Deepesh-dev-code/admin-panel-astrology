import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  GraduationCap,
  IdCard,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";
import {
  Button,
  Field,
  Input,
  Pill,
  Select,
  Textarea,
} from "../Astrologers/components/ui";
import {
  languageOptions,
  ritualOptions,
  serviceOptions,
} from "./data/mockData";

const initialForm = {
  name: "",
  mobile: "+91 ",
  email: "",
  experience: "",
  city: "",
  state: "Uttar Pradesh",
  specialties: [],
  languages: ["Hindi", "Sanskrit"],
  bio: "",
  teamCapability: "1–5 Pandit Master Team Lead",
  mode: ["Home Visit Puja"],
  share: "80",
  adminShare: "20",
  rate: "1200",
  lineage: "",
  featured: true,
  recommended: true,
  availability: true,
};

function SectionCard({
  eyebrow,
  title,
  description,
  icon: Icon,
  children,
  className = "",
}) {
  return (
    <section
      className={`min-w-0 rounded-[12px] border border-[#eee9e1] bg-white p-6 shadow-[0_2px_8px_rgb(35_29_18_/_4%)] max-[560px]:p-4 ${className}`}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[.035em] text-[#8b6a12]">
              {eyebrow}
            </p>
          )}
          <h2 className="m-0 text-[18px] font-semibold leading-[1.3] tracking-[-.2px] text-[#282722]">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#77736c]">
              {description}
            </p>
          )}
        </div>
        {Icon && (
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#f7f4e9] text-[#98730f]">
            <Icon size={17} />
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function UploadTile({
  title,
  subtitle,
  accept,
  file,
  onChange,
  icon: Icon,
  accent = false,
}) {
  return (
    <div className="flex min-h-[218px] flex-col items-center justify-center rounded-[11px] border border-[#eee9df] bg-[#f8f6f0] px-4 py-5 text-center">
      <span
        className={`mb-3 grid size-11 place-items-center rounded-full ${accent ? "bg-[#f6e9c7] text-[#9a710b]" : "bg-[#eae9e3] text-[#77736b]"}`}
      >
        <Icon size={20} />
      </span>
      <p className="text-[13px] font-semibold text-[#34322c]">{title}</p>
      <p
        className={`mt-1 text-[11px] leading-[1.45] ${accent ? "text-[#8b6a12]" : "text-[#77736c]"}`}
      >
        {file?.name || subtitle}
      </p>
      <label
        className={`mt-4 inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-4 py-2 text-[11px] font-semibold transition-colors ${accent ? "bg-[#8a6508] text-white hover:bg-[#765606]" : "border border-[#e6e0d5] bg-white text-[#454139] hover:bg-[#fdfcf9]"}`}
      >
        <Upload size={13} />
        {file
          ? "Change Document"
          : title.includes("Identity")
            ? "Upload Document"
            : "Upload Certificate"}
        <input
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(event) => onChange(event.target.files?.[0] || null)}
        />
      </label>
    </div>
  );
}

export default function AddPandit({ setPandits }) {
  const navigate = useNavigate();
  // New-pandit fields, upload selections, and validation feedback.
  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [identity, setIdentity] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [specialty, setSpecialty] = useState("");
  const [language, setLanguage] = useState("");
  const [notice, setNotice] = useState("");
  const photoRef = useRef(null);

  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  const toggleArray = (key, value) =>
    setForm((current) => {
      const values = Array.isArray(current[key]) ? current[key] : [];
      return {
        ...current,
        [key]: values.includes(value)
          ? values.filter((item) => item !== value)
          : [...values, value],
      };
    });

  // Add a new record to the independent pandit collection.
  function addPandit(pandit) {
    setPandits((current) => [pandit, ...current]);
  }

  // Validate required identity fields and save the draft or published record.
  const submit = (status) => {
    if (!form.name.trim() || !form.mobile.trim() || !form.city.trim()) {
      setNotice(
        "Please enter the Pandit name, mobile number and primary city.",
      );
      return;
    }
    const id = `PND-${Math.floor(1100 + Math.random() * 8000)}`;
    addPandit({
      id,
      name: form.name.trim(),
      initials: form.name
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((part) => part[0])
        .join("")
        .toUpperCase(),
      experience: Number(form.experience) || 0,
      title: form.teamCapability.includes("Master")
        ? "1–5P Master"
        : form.teamCapability,
      specialties: form.specialties,
      languages: form.languages,
      city: form.city,
      state: form.state,
      mode: form.mode,
      pujas: 0,
      rating: 0,
      reviews: 0,
      status:
        status === "Published"
          ? form.availability
            ? "Available"
            : "Offline"
          : "Draft",
      kyc: identity && certificate ? "Under Review" : "Pending",
      teamCapability: form.teamCapability,
      rate: Number(form.rate) || 0,
      share: Number(form.share) || 80,
      adminShare: Number(form.adminShare) || 20,
      bio: form.bio,
      mobile: form.mobile,
      email: form.email,
      joined: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      lastDuty: "No puja assigned yet",
      nextSlot: form.availability
        ? "Available for assignment"
        : "Not available",
      availability: form.availability,
      featured: form.featured,
      recommended: form.recommended,
      lineage: form.lineage,
      documents: [identity?.name, certificate?.name].filter(Boolean),
      earnings: 0,
      photoName: photo?.name,
      applicationStatus: status,
    });
    navigate(`/pandits/${id}`, { state: { created: true, status } });
  };

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#faf9f6] px-[26px] pb-8 pt-[18px] max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-3 [&_textarea]:block [&_textarea]:w-full [&_textarea]:min-h-[92px] [&_textarea]:box-border [&_textarea]:text-[13px]">
      {/* Page title, save actions, and required-field notice. */}
      <header className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            to="/pandits"
            className="mb-2 inline-flex items-center gap-1 text-[13px] font-medium text-[#77736c] no-underline hover:text-[#a96f00]"
          >
            <ArrowLeft size={13} /> Back to Pandits
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-[23px] font-bold tracking-[-.45px] text-[#26251f] max-[560px]:text-[19px]">
              Add New Pandit
            </h1>
            <Pill tone="amber">Admin</Pill>
          </div>
          <p className="mt-1 max-w-[650px] text-[13px] leading-[1.5] text-[#77736c]">
            Onboard a verified Vedic Pandit or Purohit with ritual specialties,
            city service zone, and multi-pandit offline team capability.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 pt-1">
          <Button variant="outline" onClick={() => submit("Draft")}>
            Save as Draft
          </Button>
          <Button onClick={() => submit("Published")}>
            <Upload size={13} /> Publish Pandit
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

      <div className="grid grid-cols-[minmax(0,2.05fr)_minmax(270px,.95fr)] items-start gap-6 max-[950px]:grid-cols-1 max-[560px]:gap-4">
        <div className="grid min-w-0 gap-6 max-[560px]:gap-4">
          {/* Personal profile, ritual expertise, languages, and bio. */}
          <SectionCard
            eyebrow="STEP 01 / CORE IDENTIFICATION"
            title="1. Basic Profile & Ritual Specialties"
            description="Enter personal details, Vedic credentials and primary ritual competencies."
            icon={Users}
          >
            <div className="mb-6 flex min-h-[96px] items-center gap-4 rounded-[11px] bg-[#f7f5ef] p-4 max-[560px]:flex-wrap">
              <div className="grid size-[62px] shrink-0 place-items-center overflow-hidden rounded-full bg-[#f6e9c7] text-[14px] font-bold text-[#916c13]">
                {photo ? (
                  <img
                    src={URL.createObjectURL(photo)}
                    alt="Pandit portrait preview"
                    className="size-full object-cover"
                  />
                ) : (
                  "PND"
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-[#34322c]">
                  Purohit Headshot / Portrait
                </p>
                <p className="mt-1 text-[11px] leading-[1.45] text-[#77736c]">
                  JPG or PNG format, minimum 400×400px recommended
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => photoRef.current?.click()}
              >
                <Camera size={13} /> Upload Photo
              </Button>
              <input
                ref={photoRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(event) => setPhoto(event.target.files?.[0] || null)}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 max-[560px]:grid-cols-1">
              <Field label="FULL NAME / PANDIT TITLE">
                <Input
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  placeholder="Pt. Deenanath Shastri"
                  className="h-[42px] text-[13px]"
                />
              </Field>
              <Field label="MOBILE NUMBER">
                <Input
                  value={form.mobile}
                  onChange={(event) => update("mobile", event.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="h-[42px] text-[13px]"
                />
              </Field>
              <Field label="EMAIL ADDRESS">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  placeholder="deenanath.shastri@example.com"
                  className="h-[42px] text-[13px]"
                />
              </Field>
              <Field label="YEARS OF EXPERIENCE">
                <Input
                  type="number"
                  min="0"
                  value={form.experience}
                  onChange={(event) => update("experience", event.target.value)}
                  placeholder="18 Years"
                  className="h-[42px] text-[13px]"
                />
              </Field>
              <div className="col-span-2 max-[560px]:col-span-1">
                <Field label="CITY & PRIMARY SERVICE HUB">
                  <Input
                    value={form.city}
                    onChange={(event) => update("city", event.target.value)}
                    placeholder="Varanasi, Uttar Pradesh"
                    className="h-[42px] text-[13px]"
                  />
                </Field>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#6d685f]">
                  RITUAL SPECIALTIES
                </span>
                <span className="text-[11px] text-[#918b81]">
                  {form.specialties.length} selected
                </span>
              </div>
              <div className="flex min-h-[48px] flex-wrap items-center gap-2 rounded-[9px] bg-[#f7f5ef] p-2.5">
                {form.specialties.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleArray("specialties", item)}
                    className="rounded-full bg-[#f5e8c8] px-3 py-1.5 text-[11px] font-medium text-[#76590e]"
                  >
                    {item} <span aria-hidden="true">×</span>
                  </button>
                ))}
                <Select
                  aria-label="Select ritual specialty"
                  value={specialty}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value && !form.specialties.includes(value))
                      toggleArray("specialties", value);
                    setSpecialty("");
                  }}
                  className="h-[30px] border-0 bg-white px-2 text-[11px]"
                >
                  <option value="">+ Select Ritual</option>
                  {ritualOptions
                    .filter((item) => !form.specialties.includes(item))
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </Select>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#6d685f]">
                  FLUENT LANGUAGES
                </span>
                <span className="text-[11px] text-[#918b81]">
                  {form.languages.length} assigned
                </span>
              </div>
              <div className="flex min-h-[48px] flex-wrap items-center gap-2 rounded-[9px] bg-[#f7f5ef] p-2.5">
                {form.languages.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => toggleArray("languages", item)}
                    className="rounded-full bg-[#e9e6df] px-3 py-1.5 text-[11px] font-medium text-[#514d46]"
                  >
                    {item} <span aria-hidden="true">×</span>
                  </button>
                ))}
                <Select
                  aria-label="Add fluent language"
                  value={language}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value && !form.languages.includes(value))
                      toggleArray("languages", value);
                    setLanguage("");
                  }}
                  className="h-[30px] border-0 bg-white px-2 text-[11px]"
                >
                  <option value="">+ Add Language</option>
                  {languageOptions
                    .filter((item) => !form.languages.includes(item))
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </Select>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#6d685f]">
                  SHORT BIO & LINEAGE
                </span>
                <span className="text-[11px] text-[#918b81]">
                  {form.bio.length}/250 chars
                </span>
              </div>
              <Textarea
                rows={3}
                maxLength={250}
                value={form.bio}
                onChange={(event) => update("bio", event.target.value)}
                placeholder="Vedic scholar specializing in traditional rituals and sanctum pujas..."
                className="min-h-[78px] text-[13px]"
              />
            </div>
          </SectionCard>

          {/* Identity and Vedic qualification uploads. */}
          <SectionCard
            eyebrow="STEP 02 / AUTHENTICITY VERIFICATION"
            title="2. KYC Credentials & Gurukul Certificates"
            description="Upload mandatory government identity proofs and Vedic Gurukul qualifications."
            icon={ShieldCheck}
          >
            <div className="grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
              <UploadTile
                title="Identity & KYC Proof"
                subtitle="Click to upload PDF or JPG · Max 5MB\nAadhaar Card, PAN Card, or Voter ID"
                accept=".pdf,.jpg,.jpeg,.png"
                file={identity}
                onChange={setIdentity}
                icon={IdCard}
              />
              <UploadTile
                title="Gurukul / Vedic Degree"
                subtitle="Click to upload authentic certificate\nSampurnanand Sanskrit Vishwavidyalaya or recognized Gurukul"
                accept=".pdf,.jpg,.jpeg,.png"
                file={certificate}
                onChange={setCertificate}
                icon={GraduationCap}
                accent
              />
            </div>
          </SectionCard>
        </div>

        <div className="min-w-0">
          {/* Team capability, service modes, and commission split. */}
          <SectionCard
            eyebrow="STEP 03 / OPERATIONS"
            title="3. Team & Service Modes"
            description="Define multi-pandit team size and offered puja modalities."
            icon={Users}
          >
            <Field label="MULTI-PANDIT TEAM CAPABILITY">
              <Select
                value={form.teamCapability}
                onChange={(event) =>
                  update("teamCapability", event.target.value)
                }
                className="h-[42px] text-[13px]"
              >
                <option>1–5 Pandit Master Team Lead</option>
                <option>Team Lead</option>
                <option>Co-Pandit</option>
                <option>Solo Pandit</option>
              </Select>
            </Field>
            <p className="mt-2 text-[11px] leading-[1.45] text-[#77736c]">
              Authorized to recruit and lead junior pandits for complex
              ceremonies.
            </p>

            <div className="mt-5">
              <p className="mb-2 text-[11px] font-semibold text-[#6d685f]">
                SERVICE MODES OFFERED
              </p>
              <div className="grid gap-2.5">
                {serviceOptions.map((service) => (
                  <label
                    key={service}
                    className="flex cursor-pointer items-start gap-3 rounded-[9px] bg-[#f7f5ef] p-3.5"
                  >
                    <input
                      type="checkbox"
                      checked={form.mode.includes(service)}
                      onChange={() => toggleArray("mode", service)}
                      className="mt-0.5 size-4 shrink-0 accent-[#e9a815]"
                    />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-[#34322c]">
                        {service}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-[1.4] text-[#77736c]">
                        {service === "Home Visit Puja"
                          ? "Offline home sanctum visits & rituals"
                          : service === "Temple Rituals"
                            ? "Partner temple anushthan execution"
                            : "Live video ritual streaming & sankalp"}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <Field label="STANDARD PLATFORM COMMISSION SHARE (%)">
                <Select
                  value={form.share}
                  onChange={(event) => {
                    update("share", event.target.value);
                    update(
                      "adminShare",
                      String(100 - Number(event.target.value)),
                    );
                  }}
                  className="h-[42px] text-[13px]"
                >
                  <option value="80">20% Platform / 80% Pandit</option>
                  <option value="75">25% Platform / 75% Pandit</option>
                  <option value="70">30% Platform / 70% Pandit</option>
                  <option value="85">15% Platform / 85% Pandit</option>
                </Select>
              </Field>
              <div className="mt-3 rounded-[9px] bg-[#f7f5ef] p-3">
                <p className="text-[11px] leading-[1.45] text-[#77736c]">
                  Example: On ₹5,000 Puja: Pandit gets{" "}
                  <strong className="text-[#34322c]">
                    ₹
                    {((5000 * Number(form.share)) / 100).toLocaleString(
                      "en-IN",
                    )}
                  </strong>
                  , Platform{" "}
                  <strong className="text-[#34322c]">
                    ₹
                    {((5000 * Number(form.adminShare)) / 100).toLocaleString(
                      "en-IN",
                    )}
                  </strong>
                  .
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </main>
  );
}
