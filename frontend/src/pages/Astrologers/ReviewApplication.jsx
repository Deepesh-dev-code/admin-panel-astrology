import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, FileText, Play, X } from "lucide-react";
import { Button, PageHeading, Panel, Pill } from "./components/ui";
export default function ReviewApplication({ astrologers, setAstrologers }) {
  const { astrologerId } = useParams();
  const a = astrologers.find((x) => x.id === astrologerId);
  const nav = useNavigate();
  // Review checklist, reviewer note, and decision-dialog state.
  const [note, setNote] = useState("");
  const [checks, setChecks] = useState([true, true, false]);
  const [dialog, setDialog] = useState("");
  if (!a) return <main className="p-8">Application not found.</main>;
  // Apply a review decision to the shared astrologer record.
  function updateAstrologer(id, updates) {
    setAstrologers((current) =>
      current.map((astrologer) =>
        astrologer.id === id ? { ...astrologer, ...updates } : astrologer,
      ),
    );
  }
  // Save approval status and return to the astrologer list.
  const decide = (kind) => {
    updateAstrologer(a.id, {
      application: kind,
      status:
        kind === "Approved"
          ? "Online"
          : kind === "Rejected"
            ? "Suspended"
            : "Under Review",
      reviewNote: note,
    });
    nav("/astrologers");
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-5 pb-8 max-[820px]:px-4 max-[560px]:px-3">
      {/* Decision actions and applicant profile summary. */}
      <PageHeading
        title="Review Astrologer Application"
        description="Verify KYC credentials, review the 30-second introduction audio, and approve profile onboarding."
        back="/astrologers"
        actions={
          <>
            <Button
              variant="danger"
              onClick={() => setDialog("Reject / Request Changes")}
            >
              {" "}
              <X size={13} /> Reject / Request Changes
            </Button>
            <Button onClick={() => decide("Approved")}>
              <Check size={13} /> Approve & Go Live
            </Button>
          </>
        }
      />
      <Panel className="mb-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="grid size-12 place-items-center rounded-full bg-[#fff2d7] text-[13px] font-bold text-[#a87408]">
            {a.avatar}
          </div>
          <div className="min-w-[160px] flex-1">
            <h2 className="text-[21px] font-bold tracking-[-.4px] text-[#292722]">
              {a.name}
            </h2>
            <p className="mt-1 text-[11px] text-[#89847c]">
              {a.id} · {a.experience} Yrs Experience · {a.location}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-5 max-[560px]:grid-cols-1">
            <div>
              <p className="text-[10px] text-[#918b81]">PROPOSED RATE</p>
              <b className="text-[12px]">₹{a.rate}/min</b>
            </div>
            <div>
              <p className="text-[10px] text-[#918b81]">PRIMARY SPECIALTIES</p>
              <b className="text-[12px]">{a.expertise}</b>
            </div>
            <div>
              <p className="text-[10px] text-[#918b81]">
                VERIFICATION PROGRESS
              </p>
              <b className="text-[10px]">2 of 3 Done</b>
            </div>
          </div>
        </div>
      </Panel>
      <div className="grid grid-cols-2 gap-4 max-[850px]:grid-cols-1">
        {/* Contact details, expertise, and verification documents. */}
        <Panel
          title="Personal & Expertise Profile"
          subtitle="Applicant background and verified contact details"
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              ["REGISTERED MOBILE", a.mobile],
              ["EMAIL ADDRESS", a.email],
              [
                "CATEGORIES & LANGUAGES",
                `${a.expertise} · ${a.languages.join(", ")}`,
              ],
              ["BIO SUMMARY", a.bio],
            ].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-[#faf9f6] p-3">
                <p className="text-[10px] font-bold text-[#918b81]">{l}</p>
                <p className="mt-1 text-[12px] leading-4 text-[#393630]">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {["Aadhaar_PAN_Kavita.pdf", "Tarot_Certification_Diploma.pdf"].map(
              (f, i) => (
                <div
                  key={f}
                  className="flex items-center justify-between rounded-lg border border-[#eee9e1] p-3"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={15} className="text-[#bd8b1e]" />
                    <div>
                      <p className="text-[12px] font-bold">{f}</p>
                      <p className="text-[11px] text-[#89847c]">
                        {i
                          ? "Certified qualification diploma"
                          : "Identity Government ID Proof"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill tone="green">Verified</Pill>
                    <Button variant="outline">View</Button>
                  </div>
                </div>
              ),
            )}
          </div>
          <p className="mt-3 text-[11px] text-[#159d66]">
            ● Identity background verified via DigLocker API on 15 Nov 2026
          </p>
        </Panel>
        {/* Audio review and compliance checklist. */}
        <Panel
          title="Introduction Audio (30s Public Bio)"
          subtitle="Applicant audio pitch for seeker discovery"
          action={<Pill tone="amber">Action Required</Pill>}
        >
          <div className="rounded-lg bg-[#faf9f6] p-3">
            <div className="flex items-center gap-3">
              <button className="grid size-9 place-items-center rounded-full bg-[#f3ad1d]">
                <Play size={14} />
              </button>
              <div className="flex-1">
                <div className="flex h-8 items-center gap-0.5">
                  {Array.from({ length: 34 }, (_, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-[#d6b65f]"
                      style={{ height: `${8 + ((i * 17) % 23)}px` }}
                    />
                  ))}
                </div>
                <p className="text-[11px] text-[#89847c]">
                  00:18 / 00:30 · 1.0x
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-[#89847c]">
              Format: AAC · Duration: 30s · Standard bitrate
            </p>
          </div>
          <p className="mb-2 mt-4 text-[11px] font-bold text-[#6d685f]">
            COMPLIANCE STANDARDS
          </p>
          {[
            "Clear voice articulation with no audible background noise",
            "No personal phone number, WhatsApp, social handle, or external link mentioned",
            "Self-introduction matches profile name and declared expertise",
          ].map((x, i) => (
            <label
              key={x}
              className="mb-2 flex items-start gap-2 text-[11px] leading-4 text-[#625e57]"
            >
              <input
                type="checkbox"
                checked={checks[i]}
                onChange={() =>
                  setChecks((v) => v.map((b, j) => (i === j ? !b : b)))
                }
                className="mt-0.5 accent-[#e6a71a]"
              />
              {x}
            </label>
          ))}
          <div className="mt-4 flex flex-wrap justify-end gap-2">
            <Button
              variant="danger"
              onClick={() => setDialog("Reject Audio (Ask Re-record)")}
            >
              Reject Audio
            </Button>
            <Button onClick={() => setChecks([true, true, true])}>
              <Check size={12} /> Approve Audio Clip
            </Button>
          </div>
        </Panel>
      </div>
      {/* Internal verification checklist and feedback note. */}
      <Panel
        className="mt-4"
        title="Admin Verification Notes & Onboarding Checklist"
        subtitle="Add internal notes or specific feedback before approving the application"
      >
        <div className="grid grid-cols-3 gap-2 max-[650px]:grid-cols-1">
          {[
            "Identity & KYC Documents",
            "Qualification & Bio Verification",
            "30s Intro Audio Check",
          ].map((x, i) => (
            <div key={x} className="rounded-lg bg-[#faf9f6] p-3">
              <p className="text-[11px] font-bold">
                {i + 1}. {x}
              </p>
              <div className="mt-2">
                <Pill tone={checks[i] ? "green" : "amber"}>
                  {checks[i] ? "Completed" : "Awaiting Admin Approval"}
                </Pill>
              </div>
            </div>
          ))}
        </div>
        <label className="mt-4 grid gap-1.5 text-[11px] font-bold text-[#6d685f]">
          FEEDBACK / INTERNAL REMARK NOTE
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
            placeholder="Optional feedback note for applicant..."
            className="min-h-[85px] rounded-lg border border-[#e8e2d8] p-3 text-[10px] font-normal outline-none focus:border-[#e5ad2b]"
          />
        </label>
        <p className="mt-1 text-right text-[11px] text-[#9a948a]">
          {note.length} / 500
        </p>
      </Panel>
      {/* Confirmation dialog for rejection or requested changes. */}
      {dialog && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/35 p-4">
          <section className="w-full max-w-[390px] rounded-xl bg-white p-5">
            <h2 className="text-[14px] font-bold">{dialog}</h2>
            <p className="mt-2 text-[10px] text-[#77736c]">
              Add a note so the applicant understands what needs attention.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDialog("")}>
                Cancel
              </Button>
              <Button variant="outline" onClick={() => decide("Pending")}>
                Request Changes
              </Button>
              <Button variant="danger" onClick={() => decide("Rejected")}>
                Reject Application
              </Button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
