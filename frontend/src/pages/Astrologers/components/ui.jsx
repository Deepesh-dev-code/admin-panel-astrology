import { ArrowLeft, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Link } from "react-router-dom";

// Shared page title, description, back link, and action layout.
export function PageHeading({ title, description, back, actions }) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        {back && (
          <Link
            to={back}
            className="mb-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#77736c] no-underline transition-colors hover:text-[#a96f00]"
          >
            <ArrowLeft size={15} /> Back
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-[9px]">
          <h1 className="m-0 text-[24px] font-[650] tracking-[-.55px] text-[#302e2a] max-[560px]:text-[20px]">
            {title}
          </h1>
          <span className="rounded-xl border border-[#f0bd4d] bg-[#fff5dd] px-[10px] py-[4px] text-[10px] font-semibold text-[#a66c00]">
            Admin
          </span>
        </div>
        <p className="mt-[7px] max-w-[760px] text-[14px] leading-[1.5] text-[#77736c] max-[560px]:text-[12px]">
          {description}
        </p>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}

// Shared button variants used across astrologer and category pages.
export function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary: "border-[#f0ad20] bg-[#f3ad1d] text-[#21190a] hover:bg-[#e8a00c]",
    outline: "border-[#e5ded2] bg-white text-[#514d46] hover:bg-[#faf8f3]",
    danger: "border-[#f1d4ce] bg-white text-[#c34f40] hover:bg-[#fff5f2]",
    soft: "border-transparent bg-[#f8f6f2] text-[#5d584f] hover:bg-[#f0ece4]",
  };
  return (
    <button
      {...props}
      className={`inline-flex min-h-[36px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-4 py-[9px] text-[12px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${props.className || ""}`}
    >
      {children}
    </button>
  );
}

// Form and profile panel with a consistent optional heading.
export function Panel({ title, subtitle, action, children, className = "" }) {
  return (
    <section
      className={`min-w-0 rounded-[12px] border border-[#ebe6dd] bg-white p-4 shadow-[0_2px_6px_rgb(0_0_0_/_5%)] max-[560px]:p-3 [&_button:not(:disabled)]:cursor-pointer [&_button:not(:disabled):hover]:brightness-[.98] [&_button]:transition-colors [&_button:focus-visible]:outline-none [&_button:focus-visible]:ring-2 [&_button:focus-visible]:ring-[#f0ad20] [&_a]:cursor-pointer [&_input[type=checkbox]]:cursor-pointer ${className}`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="m-0 text-[15px] font-bold text-[#302e2a]">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-[12px] leading-[1.5] text-[#918b81]">
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

// Small status indicator with reusable color tones.
export function Pill({ children, tone = "neutral" }) {
  const colors = {
    green: "bg-[#e8f6ed] text-[#168148]",
    amber: "bg-[#fff3dc] text-[#b77a00]",
    blue: "bg-[#eaf1ff] text-[#3769bd]",
    rose: "bg-[#fff0ec] text-[#d6503c]",
    purple: "bg-[#f0ebff] text-[#7552c8]",
    neutral: "bg-[#f2f0eb] text-[#777168]",
  };
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold ${colors[tone] || colors.neutral}`}
    >
      {children}
    </span>
  );
}

// Summary metric card with an icon and tone.
export function Stat({ label, value, icon: Icon, tone = "amber" }) {
  const colors = {
    amber: "bg-[#fff5e2] text-[#eda314]",
    green: "bg-[#e8f7ef] text-[#159d66]",
    purple: "bg-[#f0efff] text-[#7056f5]",
    rose: "bg-[#fff0ec] text-[#e85a3c]",
  };
  return (
    <div className="flex min-h-[90px] items-center justify-between gap-2 rounded-[12px] border border-[#ebe6dd] bg-white px-4 py-[15px] shadow-[0_2px_6px_rgb(0_0_0_/_5%)]">
      <div className="min-w-0">
        <p className="mb-2 text-[13px] font-bold leading-[1.5] text-[#88837a] uppercase">
          {label}
        </p>
        <strong className="text-[21px] font-[650] tracking-[-.45px] text-[#282724]">
          {value}
        </strong>
      </div>
      <span
        className={`grid size-[38px] shrink-0 place-items-center rounded-[12px] ${colors[tone]}`}
      >
        <Icon size={20} strokeWidth={2} />
      </span>
    </div>
  );
}

// Controlled search input shared by listing pages.
export function SearchBox({ value, onChange, placeholder = "Search..." }) {
  return (
    <label className="flex min-w-0 items-center gap-2 rounded-[11px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[10px] text-[#8a857c] transition-colors focus-within:border-[#e5ad2b] focus-within:ring-2 focus-within:ring-[#f3ad1d]/20">
      <Search size={16} aria-hidden="true" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
      />
    </label>
  );
}

// Label wrapper for form controls and optional helper text.
export function Field({ label, children, hint }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-[10px] font-semibold text-[#6d685f]">
      {label}
      {children}
      {hint && (
        <span className="text-[10px] font-normal text-[#9a948a]">{hint}</span>
      )}
    </label>
  );
}

// Shared input styling for the admin forms.
export function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`h-[35px] min-w-0 rounded-[9px] border border-[#e8e2d8] bg-white px-3 text-[12px] font-normal text-[#302e2a] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#e5ad2b] focus:ring-2 focus:ring-[#f3ad1d]/20 ${className}`}
    />
  );
}

// Shared select styling for the admin forms.
export function Select({ children, ...props }) {
  return (
    <select
      {...props}
      className="h-[35px] min-w-0 rounded-[9px] border border-[#e8e2d8] bg-white px-3 text-[12px] font-normal text-[#302e2a] outline-none transition-colors focus:border-[#e5ad2b] focus:ring-2 focus:ring-[#f3ad1d]/20"
    >
      {children}
    </select>
  );
}

// Shared multiline input styling for the admin forms.
export function Textarea(props) {
  return (
    <textarea
      {...props}
      className="min-h-[78px] min-w-0 resize-y rounded-[9px] border border-[#e8e2d8] bg-white px-3 py-2.5 text-[12px] font-normal leading-5 text-[#302e2a] outline-none transition-colors placeholder:text-[#aaa49a] focus:border-[#e5ad2b] focus:ring-2 focus:ring-[#f3ad1d]/20"
    />
  );
}

// Compact previous, numbered, and next page controls.
export function Pager({ page, total, onChange }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-[#eee9e1] px-4 py-3 max-[560px]:flex-col max-[560px]:items-start">
      <span className="text-[11px] text-[#89847c]">
        Showing page {page} of {total}
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="grid size-8 cursor-pointer place-items-center rounded-[9px] border border-[#e5ded2] text-[12px] text-[#625e57] transition-colors hover:bg-[#faf8f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={15} />
        </button>
        {Array.from({ length: Math.min(total, 3) }, (_, index) => {
          const number =
            Math.min(Math.max(1, page - 1), Math.max(1, total - 2)) + index;
          return (
            <button
              key={number}
              type="button"
              aria-current={page === number ? "page" : undefined}
              onClick={() => onChange(number)}
              className={`grid size-8 cursor-pointer place-items-center rounded-[9px] border text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] ${page === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-[#e5ded2] text-[#625e57] hover:bg-[#faf8f3]"}`}
            >
              {number}
            </button>
          );
        })}
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= total}
          onClick={() => onChange(page + 1)}
          className="grid size-8 cursor-pointer place-items-center rounded-[9px] border border-[#e5ded2] text-[12px] text-[#625e57] transition-colors hover:bg-[#faf8f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0ad20] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
