import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AudioLines,
  BadgeCheck,
  Check,
  ChevronRight,
  FileText,
  Mic,
  Pause,
  Play,
  ShieldCheck,
  UserRound,
  Volume2,
  X,
} from "lucide-react";
import { Button, PageHeading, Panel, Pill } from "./components/ui";

const complianceItems = [
  "Clear voice articulation with zero audible background noise",
  "No personal phone number, WhatsApp, social handle, or external link mentioned",
  "Self-introduction matches profile name and declared expertise",
];

function DetailTile({ label, children, wide = false }) {
  return (
    <div className={`min-w-0 rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] p-3 ${wide ? "col-span-2 max-[560px]:col-span-1" : ""}`}>
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[.02em] text-[#918b81]">{label}</p>
      <div className="break-words text-[12px] leading-[1.55] text-[#393630]">{children}</div>
    </div>
  );
}

export default function ReviewApplication({ astrologers, setAstrologers }) {
  const { astrologerId } = useParams();
  const navigate = useNavigate();
  const a = astrologers.find((item) => item.id === astrologerId);
  const [note, setNote] = useState("");
  const [checks, setChecks] = useState([true, true, false]);
  const [dialog, setDialog] = useState("");
  const [playing, setPlaying] = useState(false);
  const [audioApproved, setAudioApproved] = useState(false);

  if (!a) return <main className="p-8 text-sm text-[#625e57]">Application not found.</main>;

  const updateAstrologer = (id, updates) => {
    setAstrologers((current) =>
      current.map((item) => item.id === id ? { ...item, ...updates } : item),
    );
  };

  const decide = (kind) => {
    updateAstrologer(a.id, {
      application: kind,
      status: kind === "Approved" ? "Online" : kind === "Rejected" ? "Suspended" : "Under Review",
      reviewNote: note,
      audioApproved,
    });
    navigate("/astrologers");
  };

  const languages = Array.isArray(a.languages) ? a.languages : [];
  const specialties = a.expertise || a.specialties || "Not specified";
  const categoryLanguage = [specialties, ...languages].filter(Boolean).join(" • ");
  const completedCount = checks.filter(Boolean).length;
  const applicantStatus = a.application === "Pending" || !a.application ? "Under Review" : a.application;
  const appliedDate = a.appliedDate || a.applied || "15 Nov 2026";

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3">
      <PageHeading
        title="Review Astrologer Application"
        description="Verify KYC credentials, review the 30-second introduction audio, and approve profile onboarding."
        back="/astrologers"
        actions={
          <>
            <Button variant="danger" onClick={() => setDialog("Reject / Request Changes")}>
              <X size={13} /> Reject / Request Changes
            </Button>
            <Button onClick={() => decide("Approved")}>
              <Check size={13} /> Approve & Go Live
            </Button>
          </>
        }
      />

      {/* Applicant overview */}
      <section className="mb-4 rounded-[12px] border border-[#e9e3d9] bg-white p-5 shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid size-[58px] shrink-0 place-items-center rounded-full border border-[#f0d89f] bg-[#fff6e2] text-[18px] font-bold text-[#302e2a]">
            {a.avatar || a.name?.split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </div>
          <div className="min-w-[190px] flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-[20px] font-bold tracking-[-.35px] text-[#292722]">{a.name}</h2>
              <Pill tone="blue"><span className="mr-1 inline-block size-1.5 rounded-full bg-current" />{applicantStatus}</Pill>
            </div>
            <div className="mt-2 inline-flex rounded-full border border-[#f0d89f] bg-[#fff6e2] px-2.5 py-1 text-[10px] font-bold text-[#946b10]">
              Audio {audioApproved ? "Approved" : "Pending"}
            </div>
            <p className="mt-1.5 text-[11px] text-[#77736c]">
              <strong className="text-[#302e2a]">#{a.id}</strong>
              <span className="mx-2">•</span>{a.experience} Yrs Experience
              <span className="mx-2">•</span>{a.location || a.city || "Location not provided"}
            </p>
            <p className="mt-1 text-[11px] text-[#a19a8f]">Applied {appliedDate}</p>
          </div>
          <div className="grid min-w-[390px] flex-[1.1] grid-cols-3 divide-x divide-[#eee9e1] max-[700px]:min-w-0 max-[700px]:w-full max-[700px]:grid-cols-1 max-[700px]:gap-3 max-[700px]:divide-x-0">
            <div className="px-4 first:pl-0 max-[700px]:px-0">
              <p className="text-[10px] font-bold text-[#918b81]">PROPOSED RATE</p>
              <strong className="mt-1 block text-[18px] text-[#302e2a]">₹{a.rate} <span className="text-[11px] font-normal text-[#918b81]">/ min</span></strong>
            </div>
            <div className="px-4 max-[700px]:px-0">
              <p className="text-[10px] font-bold text-[#918b81]">PRIMARY SPECIALTIES</p>
              <strong className="mt-1 block text-[15px] text-[#302e2a]">{specialties}</strong>
            </div>
            <div className="px-4 max-[700px]:px-0">
              <p className="text-[10px] font-bold text-[#918b81]">VERIFICATION PROGRESS</p>
              <div className="mt-1 flex items-center gap-3">
                <strong className="text-[16px] text-[#302e2a]">{completedCount} of 3 Done</strong>
                <span className="h-2 w-[62px] overflow-hidden rounded-full bg-[#eee9e1]">
                  <span className="block h-full rounded-full bg-[#efb52e]" style={{ width: `${(completedCount / 3) * 100}%` }} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 items-stretch gap-4 max-[900px]:grid-cols-1">
        {/* Applicant details and submitted KYC */}
        <Panel className="!p-4">
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#eee9e1] pb-3">
            <div className="flex items-start gap-2">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] border border-[#eee9e1] bg-[#faf9f6] text-[#89847c]"><UserRound size={16} /></span>
              <div>
                <h2 className="m-0 text-[14px] font-bold text-[#302e2a]">Personal & Expertise Profile</h2>
                <p className="mt-0.5 text-[11px] text-[#918b81]">Applicant background and verified contact details</p>
              </div>
            </div>
            <Pill tone="green"><BadgeCheck size={11} className="mr-1" /> KYC Matched</Pill>
          </div>

          <div className="grid grid-cols-2 gap-2 max-[560px]:grid-cols-1">
            <DetailTile label="REGISTERED MOBILE">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>+91 {a.mobile}</strong>
                <Pill tone="green">Verified</Pill>
              </div>
            </DetailTile>
            <DetailTile label="EMAIL ADDRESS"><strong>{a.email}</strong></DetailTile>
            <DetailTile label="CATEGORIES & FLUENT LANGUAGES" wide>{categoryLanguage}</DetailTile>
            <DetailTile label="BIO SUMMARY" wide>{a.bio || "No bio summary provided by the applicant."}</DetailTile>
          </div>

          <div className="mb-2 mt-4 border-t border-[#eee9e1] pt-4">
            <p className="text-[10px] font-bold uppercase tracking-[.04em] text-[#918b81]">Submitted credentials & ID proofs</p>
          </div>
          <div className="space-y-2">
            {[
              ["Aadhaar_PAN_Kavita.pdf", "Verified Government ID Proof", "text-rose-600"],
              ["Tarot_Certification_Diploma.pdf", "Certified Vedic/Tarot Diploma", "text-amber-600"],
            ].map(([fileName, description, color]) => (
              <div key={fileName} className="flex min-w-0 items-center justify-between gap-2 rounded-[9px] border border-[#eee9e1] bg-white p-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#faf9f6]"><FileText size={15} className={color} /></span>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-bold text-[#302e2a]">{fileName}</p>
                    <p className="text-[10px] text-[#918b81]">{description}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Pill tone="green">Verified</Pill>
                  <Button variant="outline" className="!min-h-[30px] !px-2.5 !py-1 !text-[10px]">View</Button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-[#eee9e1] pt-3 text-[10px] text-[#159d66]">
            <ShieldCheck size={13} /> Identity background verified via DigiLocker API on {appliedDate}.
          </p>
        </Panel>

        {/* Audio review */}
        <Panel className="!border-[#f0d89f] !p-4">
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#eee9e1] pb-3">
            <div className="flex items-start gap-2">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] border border-[#f0e2bf] bg-[#fff8e9] text-[#c18a15]"><Mic size={16} /></span>
              <div>
                <h2 className="m-0 text-[14px] font-bold text-[#302e2a]">Introduction Audio (30s Public Bio)</h2>
                <p className="mt-0.5 text-[11px] text-[#918b81]">Audition clip played to seekers on astrologer discovery cards</p>
              </div>
            </div>
            <Pill tone={audioApproved ? "green" : "amber"}>{audioApproved ? "Approved" : "Action Required"}</Pill>
          </div>

          <div className="rounded-[10px] border border-[#eee9e1] bg-[#faf9f6] p-3.5">
            <div className="flex items-center gap-3">
              <button type="button" aria-label={playing ? "Pause audio" : "Play audio"} onClick={() => setPlaying((value) => !value)} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f3ad1d] text-[#21190a]">
                {playing ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
              </button>
              <div className="flex h-9 min-w-0 flex-1 items-center justify-center gap-[3px] rounded-lg border border-[#eee9e1] bg-white px-2">
                {Array.from({ length: 29 }, (_, index) => (
                  <span key={index} className={`w-[3px] rounded-full ${index < 13 ? "bg-[#e5a916]" : "bg-[#e2ded6]"}`} style={{ height: `${8 + ((index * 13) % 24)}px` }} />
                ))}
              </div>
              <span className="shrink-0 text-[10px] font-bold tabular-nums text-[#302e2a]">00:18 <span className="font-normal text-[#918b81]">/ 00:30</span></span>
              <span className="hidden items-center text-[#77736c] sm:inline-flex"><Volume2 size={14} /></span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 border-t border-[#eee9e1] pt-3 max-[560px]:grid-cols-2">
              <div><p className="text-[9px] text-[#918b81]">Format</p><strong className="text-[10px] text-[#625e57]">AAC 128kbps</strong></div>
              <div><p className="text-[9px] text-[#918b81]">Duration</p><strong className="text-[10px] text-[#625e57]">30s Standard</strong></div>
              <div><p className="text-[9px] text-[#159d66]">Voice Check</p><strong className="text-[10px] text-[#159d66]">✓ Clear Voice</strong></div>
              <div><p className="text-[9px] text-[#918b81]">Uploaded</p><strong className="text-[10px] text-[#625e57]">{appliedDate}</strong></div>
            </div>
          </div>

          <p className="mb-3 mt-4 text-[10px] font-bold uppercase tracking-[.04em] text-[#918b81]">Compliance standards</p>
          <div className="space-y-3">
            {complianceItems.map((item, index) => (
              <label key={item} className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-[1.45] text-[#393630]">
                <input type="checkbox" checked={checks[index]} onChange={() => setChecks((current) => current.map((value, i) => i === index ? !value : value))} className="mt-0.5 size-[17px] shrink-0 accent-[#efb52e]" />
                {item}
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#eee9e1] pt-4">
            <Button variant="danger" onClick={() => setDialog("Reject Audio (Ask Re-record)")}>
              <X size={12} /> Reject Audio (Ask Re-record)
            </Button>
            <Button onClick={() => setAudioApproved(true)}>
              <Check size={12} /> {audioApproved ? "Audio Approved" : "Approve Audio Clip"}
            </Button>
          </div>
        </Panel>
      </div>

      {/* Admin notes and onboarding checklist */}
      <Panel className="mt-4 !p-4">
        <h2 className="m-0 text-[14px] font-bold text-[#302e2a]">Admin Verification Notes & Onboarding Checklist</h2>
        <p className="mt-1 text-[11px] text-[#918b81]">Add internal remarks or specific feedback for {a.name} if requesting re-upload or modifications.</p>

        <div className="mt-4 grid grid-cols-3 divide-x divide-[#eee9e1] rounded-[10px] border border-[#eee9e1] bg-[#faf9f6] p-3 max-[700px]:grid-cols-1 max-[700px]:divide-x-0 max-[700px]:divide-y">
          {["Identity & KYC Documents", "Qualification & Bio Verification", "30s Intro Audio Check"].map((label, index) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-2 px-2 py-1 first:pl-0 last:pr-0 max-[700px]:py-2">
              <p className="text-[11px] font-bold text-[#393630]">{index + 1}. {label}</p>
              <Pill tone={checks[index] ? "green" : "amber"}>{checks[index] ? "✓ Completed" : "Awaiting Admin Approval"}</Pill>
            </div>
          ))}
        </div>

        <label className="mt-4 grid gap-1.5 text-[10px] font-bold uppercase tracking-[.03em] text-[#918b81]">
          Feedback / Internal Remark Note
          <textarea value={note} onChange={(event) => setNote(event.target.value)} maxLength={500} placeholder={`Optional feedback note for ${a.name} (sent if rejected or re-upload requested)...`} className="min-h-[78px] resize-y rounded-[9px] border border-[#e8e2d8] bg-[#faf9f6] p-3 text-[11px] font-normal normal-case tracking-normal text-[#393630] outline-none placeholder:text-[#a49d92] focus:border-[#e5ad2b]" />
        </label>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-[10px] text-[#918b81]">
          <span>Changes or requests will trigger an immediate WhatsApp & in-app notification to the applicant.</span>
          <span>Characters: {note.length} / 500</span>
        </div>
      </Panel>

      {dialog && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/35 p-4">
          <section className="w-full max-w-[390px] rounded-xl bg-white p-5 shadow-xl">
            <h2 className="text-[14px] font-bold text-[#302e2a]">{dialog}</h2>
            <p className="mt-2 text-[11px] text-[#77736c]">Add a note so the applicant understands what needs attention.</p>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <Button variant="outline" onClick={() => setDialog("")}>Cancel</Button>
              <Button variant="outline" onClick={() => decide("Pending")}>Request Changes</Button>
              <Button variant="danger" onClick={() => decide("Rejected")}>Reject Application</Button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
