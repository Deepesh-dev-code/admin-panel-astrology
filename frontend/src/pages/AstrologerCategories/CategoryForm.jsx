import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload } from "lucide-react";
import {
  Button,
  Field,
  Input,
  PageHeading,
  Panel,
  Select,
  Textarea,
  Pill,
} from "../Astrologers/components/ui";
// Default values used when creating a category.
function createCategoryForm(categoryCount) {
  return {
    name: "",
    id: "",
    tagline: "",
    description: "",
    icon: "✦",
    order: categoryCount + 1,
    status: "Active",
    app: true,
    onboarding: true,
  };
}

export default function CategoryForm({
  categoryId,
  categories,
  setCategories,
}) {
  const existing = categories.find((c) => c.id === categoryId);
  const nav = useNavigate();
  // Initialize fields from the selected category or new-category defaults.
  const [form, setForm] = useState(() =>
    existing ? { ...existing } : createCategoryForm(categories.length),
  );
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  // Add or update records in the shared category collection.
  function addCategory(data) {
    setCategories((current) => [
      ...current,
      {
        ...data,
        id: `CAT-NEW-${String(current.length + 1).padStart(2, "0")}`,
      },
    ]);
  }
  function updateCategory(id, updates) {
    setCategories((current) =>
      current.map((category) =>
        category.id === id ? { ...category, ...updates } : category,
      ),
    );
  }
  // Require a name, save the current record, and return to the listing.
  const save = () => {
    if (!form.name.trim()) return;
    if (existing) updateCategory(existing.id, { ...form });
    else
      addCategory({
        ...form,
        id:
          form.id ||
          `CAT-${form.name
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "-")
            .slice(0, 12)}`,
      });
    nav("/astrologer-categories");
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[30px] pt-6 pb-10 max-[820px]:px-4 max-[560px]:px-3">
      {/* Form heading, cancel action, and save/publish action. */}
      <PageHeading
        title={
          existing ? "Edit Astrologer Category" : "Add New Astrologer Category"
        }
        description="Create a new consultation specialty and sync it across the Customer App, Astrologer App, and Website."
        back="/astrologer-categories"
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => nav("/astrologer-categories")}
            >
              Cancel
            </Button>
            <Button onClick={save}>Save & Publish Category</Button>
          </>
        }
      />
      <div className="grid grid-cols-[minmax(0,1.65fr)_minmax(290px,.78fr)] items-start gap-5 max-[900px]:grid-cols-1">
        {/* Category identity, description, icon, and display priority. */}
        <Panel
          title="1. Basic Category Information"
          subtitle="Define how this consultation category appears across AstroMul platforms."
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 max-[560px]:grid-cols-1">
            <Field label="CATEGORY NAME">
              <Input
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Nadi Astrology"
              />
            </Field>
            <Field label="CATEGORY CODE / SLUG">
              <Input
                value={form.id}
                onChange={(e) => set("id", e.target.value)}
                placeholder="astromul.com/category/nadi-astrology"
              />
            </Field>
            <div className="col-span-2 max-[560px]:col-span-1">
              <Field label="SHORT TAGLINE (SHOWN ON APP FILTER)">
                <Input
                  value={form.tagline}
                  onChange={(e) => set("tagline", e.target.value)}
                  placeholder="Short category description"
                />
              </Field>
            </div>
            <div className="col-span-2 max-[560px]:col-span-1">
              <Field label="DETAILED DESCRIPTION">
                <Textarea
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Describe the consultation specialty..."
                />
              </Field>
            </div>
            <div className="flex min-h-[76px] items-center gap-3 rounded-xl border border-[#e9e5dc] bg-[#faf9f6] p-3">
              <span className="grid size-9 place-items-center rounded-lg bg-[#fff4dc] text-[#b78a23]">
                {form.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold">
                  CATEGORY ICON (SVG / PNG)
                </p>
                <p className="text-[11px] text-[#918b81]">
                  128×128px transparent icon
                </p>
              </div>
              <Button variant="outline">
                <Upload size={12} /> Upload Icon
              </Button>
            </div>
            <Field label="DISPLAY ORDER & PRIORITY">
              <Select
                value={form.order}
                onChange={(e) => set("order", Number(e.target.value))}
              >
                {Array.from(
                  { length: Math.max(categories.length + 1, 12) },
                  (_, i) => (
                    <option key={i} value={i + 1}>
                      Position #{i + 1} ·{" "}
                      {i === 0 ? "Featured" : "Standard Grid"}
                    </option>
                  ),
                )}
              </Select>
            </Field>
          </div>
        </Panel>
        <div className="grid gap-4">
          {/* Distribution toggles and live app preview. */}
          <Panel
            title="2. Visibility & Distribution"
            subtitle="Control visibility across platform touchpoints."
          >
            <div className="grid gap-3">
              {[
                [
                  "Publish Category Immediately",
                  "Category will be live across all digital channels.",
                  "status",
                ],
                [
                  "Show on Customer App",
                  "Included in top horizontal pill bar.",
                  "app",
                ],
                [
                  "Available for Astrologer Onboarding",
                  "Astrologers can tag this as their primary skill.",
                  "onboarding",
                ],
              ].map(([t, d, k]) => (
                <div
                  key={k}
                  className="flex min-h-[76px] items-center justify-between gap-3 rounded-xl border border-[#eee9e1] bg-[#faf9f6] p-3"
                >
                  <div>
                    <p className="text-[12px] font-bold">{t}</p>
                    <p className="mt-1 text-[11px] leading-4 text-[#918b81]">
                      {d}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={
                      k === "status" ? form.status === "Active" : form[k]
                    }
                    onChange={(e) =>
                      set(
                        k,
                        k === "status"
                          ? e.target.checked
                            ? "Active"
                            : "Hidden"
                          : e.target.checked,
                      )
                    }
                    className="relative mt-0 h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-[#d8d5cd] transition-colors checked:bg-[#f0ad20] before:absolute before:left-1 before:top-1 before:size-4 before:rounded-full before:bg-white before:shadow-sm before:transition-transform checked:before:translate-x-5"
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 rounded-lg bg-[#fff7e7] p-3 text-[11px] leading-4 text-[#92702c]">
              Once published, astrologers can tag this specialty in their
              profile and seekers can filter experts using this category.
            </p>
          </Panel>
          <Panel
            title="3. Live App Preview"
            subtitle="Real-time render inside the AstroMul mobile apps."
          >
            <div className="rounded-xl border border-[#e9e5dc] bg-[#faf9f6] p-4">
              <p className="text-[10px] font-bold text-[#918b81]">
                HOME TAB FILTER PILL:
              </p>
              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#f3ad1d] px-3 py-2 text-[12px] font-bold">
                <span>{form.icon}</span>
                {form.name || "Category Name"}
              </div>
              <p className="mt-4 text-[10px] font-bold text-[#918b81]">
                CONSULTATION CATEGORY CARD:
              </p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#e9e5dc] bg-white p-3 shadow-[0_1px_2px_rgba(30,25,15,0.04)]">
                <span className="grid size-8 place-items-center rounded-lg bg-[#fff4dc]">
                  {form.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-bold">
                    {form.name || "Category Name"}
                  </p>
                  <p className="truncate text-[10px] text-[#918b81]">
                    {form.tagline || "Category tagline"}
                  </p>
                </div>
                <Pill tone={form.status === "Active" ? "green" : "neutral"}>
                  {form.status}
                </Pill>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[#77736c]">
                  Discovery Readiness
                </span>
                <Pill tone="green">100% Synced</Pill>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </main>
  );
}

export function CategoryFormRoute(props) {
  const { categoryId } = useParams();
  return (
    <CategoryForm
      key={categoryId || "new"}
      {...props}
      categoryId={categoryId}
    />
  );
}
