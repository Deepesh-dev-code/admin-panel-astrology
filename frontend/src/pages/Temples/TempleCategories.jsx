import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Landmark, Save } from "lucide-react";
import {
  Button,
  Field,
  Input,
  PageHeading,
  Panel,
  Pill,
} from "../Astrologers/components/ui";
const seed = [
  {
    name: "Jyotirlingas",
    description: "12 sacred Shiva shrines across India",
    count: 12,
    active: true,
  },
  {
    name: "Shakti Peethas",
    description: "Sacred shrines dedicated to Adi Shakti",
    count: 8,
    active: true,
  },
  {
    name: "Vaishnav Temples",
    description: "Temples dedicated to Lord Vishnu and his forms",
    count: 16,
    active: true,
  },
  {
    name: "Ancient Heritage Temples",
    description: "Historic and heritage pilgrimage destinations",
    count: 12,
    active: false,
  },
];
export default function TempleCategories() {
  const navigate = useNavigate();
  // Category examples and local create-form values.
  const [categories, setCategories] = useState(seed);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  // Add a named category and clear the entry fields.
  const add = () => {
    if (!name.trim()) return;
    setCategories((p) => [
      ...p,
      { name: name.trim(), description, count: 0, active: true },
    ]);
    setName("");
    setDescription("");
  };
  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[820px]:px-4 [&_button:not(:disabled)]:cursor-pointer [&_button:not(:disabled)]:transition-colors [&_button:not(:disabled):hover]:brightness-[.98] [&_button:not(:disabled):focus-visible]:outline-none [&_button:not(:disabled):focus-visible]:ring-2 [&_button:not(:disabled):focus-visible]:ring-[#f0ad20] [&_button:not(:disabled):focus-visible]:ring-offset-2 [&_button:disabled]:cursor-not-allowed [&_select]:cursor-pointer [&_select:disabled]:cursor-not-allowed [&_select:focus-visible]:outline-none [&_select:focus-visible]:ring-2 [&_select:focus-visible]:ring-[#f0ad20] [&_select:focus-visible]:ring-offset-2">
      {/* Category page navigation, heading, and summary metrics. */}
      <button
        type="button"
        onClick={() => navigate("/temples")}
        className="mb-3 inline-flex items-center gap-1 text-[11px] text-[#827c72]"
      >
        <ArrowLeft size={13} /> Back to Temples
      </button>
      <PageHeading
        title="Temple Categories"
        description="Organize partner temples into discovery and pilgrimage categories."
        actions={
          <Button
            onClick={() =>
              document.getElementById("new-temple-category")?.focus()
            }
          >
            <Plus size={14} /> Add Category
          </Button>
        }
      />
      <div className="mb-4 grid grid-cols-3 gap-3 max-[650px]:grid-cols-1">
        <div className="rounded-[11px] border border-[#ebe6dd] bg-white p-4">
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Total Categories
          </p>
          <strong className="mt-1 block text-[22px]">
            {categories.length}
          </strong>
        </div>
        <div className="rounded-[11px] border border-[#ebe6dd] bg-white p-4">
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Visible on App
          </p>
          <strong className="mt-1 block text-[22px]">
            {categories.filter((c) => c.active).length}
          </strong>
        </div>
        <div className="rounded-[11px] border border-[#ebe6dd] bg-white p-4">
          <p className="text-[9px] font-bold uppercase text-[#89847c]">
            Temples Categorized
          </p>
          <strong className="mt-1 block text-[22px]">
            {categories.reduce((s, c) => s + c.count, 0)}
          </strong>
        </div>
      </div>
      <Panel
        title="Discovery Categories"
        subtitle="Manage customer-facing temple discovery filters"
      >
        {/* Existing categories and their visibility controls. */}
        <div className="grid gap-2">
          {categories.map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#f7f5ef] p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#fff0cf] text-[#9a700d]">
                  <Landmark size={18} />
                </span>
                <div>
                  <strong className="block text-[12px]">{c.name}</strong>
                  <span className="text-[10px] text-[#8b857b]">
                    {c.description}
                  </span>
                  <p className="mt-1 text-[9px] text-[#9a948a]">
                    {c.count} partner temples
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Pill tone={c.active ? "green" : "neutral"}>
                  {c.active ? "Active" : "Hidden"}
                </Pill>
                <button
                  type="button"
                  onClick={() =>
                    setCategories((p) =>
                      p.map((x, j) =>
                        j === i ? { ...x, active: !x.active } : x,
                      ),
                    )
                  }
                  className="rounded-[7px] border border-[#e5ded2] bg-white px-3 py-2 text-[10px] font-semibold"
                >
                  {c.active ? "Hide" : "Enable"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <Panel
        title="Add New Category"
        subtitle="Create a category for the Temple discovery experience"
        className="mt-5"
      >
        {/* New category fields and save action. */}
        <div className="grid grid-cols-2 gap-3 max-[560px]:grid-cols-1">
          <Field label="Category Name">
            <Input
              id="new-temple-category"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Char Dham"
            />
          </Field>
          <Field label="Short Description">
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this temple category"
            />
          </Field>
        </div>
        <Button className="mt-4" onClick={add}>
          <Save size={13} /> Save Category
        </Button>
      </Panel>
    </main>
  );
}
