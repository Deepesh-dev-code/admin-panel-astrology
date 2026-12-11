import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image,
  Images,
  Megaphone,
  PanelsTopLeft,
  Search,
  Smartphone,
  Store,
} from "lucide-react";
import { PageHeading, Stat } from "../Astrologers/components/ui";
import { bannerRecords } from "./data/bannersData";

const PAGE_SIZE = 6;

function exportBanners(rows) {
  const headers = [
    "Banner ID",
    "Title",
    "Subtitle",
    "Placement",
    "Deep-link Action",
    "Schedule",
    "Status",
  ];
  const csv = [
    headers,
    ...rows.map((row) => [
      row.id,
      row.title,
      row.subtitle,
      row.placement,
      row.destination,
      row.schedule,
      row.status,
    ]),
  ]
    .map((row) =>
      row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "astromul-banners.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function BannerPreview({ banner }) {
  const themes = {
    cosmic: "from-[#1d1834] via-[#5c3b25] to-[#d19a3a]",
    gemstone: "from-[#d9c4a2] via-[#78634d] to-[#30291f]",
    temple: "from-[#4b2b17] via-[#98643a] to-[#d0a45d]",
    partner: "from-[#243c52] via-[#4f6e78] to-[#d0ad67]",
  };
  return (
    <div
      className={`relative grid h-[58px] w-[92px] shrink-0 place-items-center overflow-hidden rounded-[9px] border border-[#e8e2d8] bg-gradient-to-br ${themes[banner.visual]}`}
      aria-label={`${banner.title} banner preview`}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(255_255_255_/_28%),transparent_55%)]" />
      <span className="relative grid size-7 place-items-center rounded-full border border-white/65 text-[23px] leading-none text-white drop-shadow">
        {banner.icon}
      </span>
    </div>
  );
}

function Status({ value }) {
  const active = value === "Active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${active ? "bg-[#e9e8e3] text-[#514d45]" : "bg-[#eeece5] text-[#625e57]"}`}
    >
      <span
        className={`size-1.5 rounded-full ${active ? "bg-[#e6a51b]" : "bg-[#77736c]"}`}
      />
      {value}
    </span>
  );
}

export default function Banners() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const filteredBanners = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bannerRecords.filter((banner) =>
      [
        banner.id,
        banner.title,
        banner.subtitle,
        banner.placement,
        banner.destination,
        banner.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search]);
  const totalPages = Math.max(1, Math.ceil(filteredBanners.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filteredBanners.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const first = filteredBanners.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(currentPage * PAGE_SIZE, filteredBanners.length);
  const activeCount = bannerRecords.filter(
    (banner) => banner.status === "Active",
  ).length;
  const homeCount = bannerRecords.filter(
    (banner) => banner.placementKey === "home",
  ).length;
  const storeCount = bannerRecords.filter(
    (banner) => banner.placementKey === "store",
  ).length;
  const partnerCount = bannerRecords.filter(
    (banner) => banner.placementKey === "partner",
  ).length;

  return (
    <main className="min-h-[calc(100vh-61px)] bg-[#f8f6f2] px-[26px] pt-[24px] pb-8 max-[1100px]:px-[18px] max-[560px]:px-3 max-[560px]:pt-4 [&_button:not(:disabled)]:cursor-pointer">
      <PageHeading
        title="App Banners & Visual Placements"
        description="Manage minimal core promotional banners for the customer app home carousel and store highlights."
        actions={
          <button
            type="button"
            disabled
            title="Banner upload is not available yet"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] border border-[#f0ad20] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a] opacity-75 disabled:cursor-not-allowed"
          >
            <span className="text-[19px] leading-none">+</span> Upload New
            Banner
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-4 gap-3 max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
        <Stat label="Total Active Banners" value={activeCount} icon={Images} />
        <Stat
          label="Customer Home Carousel"
          value={homeCount}
          icon={PanelsTopLeft}
          tone="green"
        />
        <Stat
          label="Store Tab Spotlight"
          value={storeCount}
          icon={Store}
          tone="purple"
        />
        <Stat
          label="Partner Portal Banner"
          value={partnerCount}
          icon={Megaphone}
          tone="rose"
        />
      </div>

      <section className="overflow-hidden rounded-[14px] border border-[#eee9e1] bg-white shadow-[0_2px_6px_rgb(0_0_0_/_4%)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee9e1] px-5 py-4 max-[560px]:px-3">
          <button
            type="button"
            className="inline-flex min-h-[36px] items-center rounded-[10px] border border-[#f3ad1d] bg-[#f3ad1d] px-4 text-[12px] font-semibold text-[#21190a]"
          >
            All Banners ({bannerRecords.length})
          </button>
          <label className="flex min-w-[190px] w-full max-w-[310px] items-center gap-2 rounded-[10px] border border-[#e8e2d8] bg-[#faf9f6] px-3 py-[9px] text-[#8a857c] focus-within:border-[#e5ad2b]">
            <Search size={15} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search banner title or placement..."
              className="w-full min-w-0 bg-transparent text-[12px] text-[#302e2a] outline-none placeholder:text-[#969087]"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left">
            <thead className="bg-[#f8f6f1] text-[11px] font-bold uppercase tracking-[.035em] text-[#77736c]">
              <tr>
                {[
                  "Banner Preview & Title",
                  "Target Placement",
                  "Deep-link Action",
                  "Schedule",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={`border-b border-[#eee9e1] px-4 py-3 ${heading === "Action" ? "text-center" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee9e1]">
              {rows.length ? (
                rows.map((banner) => (
                  <tr
                    key={banner.id}
                    className="transition-colors hover:bg-[#fffdf9]"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <BannerPreview banner={banner} />
                        <div className="min-w-0">
                          <p className="m-0 text-[13px] font-semibold text-[#302e2a]">
                            {banner.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#89847c]">
                            #{banner.id} • {banner.subtitle}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex max-w-[205px] items-start gap-2 text-[13px] leading-[1.45] text-[#302e2a]">
                        {banner.placementKey === "home" ? (
                          <Smartphone
                            size={16}
                            className="mt-0.5 shrink-0 text-[#77736c]"
                          />
                        ) : banner.placementKey === "store" ? (
                          <Store
                            size={16}
                            className="mt-0.5 shrink-0 text-[#77736c]"
                          />
                        ) : (
                          <Image
                            size={16}
                            className="mt-0.5 shrink-0 text-[#77736c]"
                          />
                        )}
                        {banner.placement}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex max-w-[175px] items-start gap-1.5 rounded-[8px] bg-[#f7f5ef] px-3 py-2 text-[12px] leading-[1.35] text-[#514d45]">
                        <span className="mt-px">↗</span> Redirect:{" "}
                        {banner.destination}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] leading-[1.45] text-[#504c45]">
                      {banner.schedule}
                    </td>
                    <td className="px-4 py-3.5">
                      <Status value={banner.status} />
                    </td>
                    <td className="px-4 py-3.5 text-center align-middle">
                      <button
                        type="button"
                        disabled
                        title="Banner editing is not available yet"
                        className="inline-flex min-h-[34px] min-w-[64px] items-center justify-center gap-1 rounded-[8px] border border-transparent bg-[#f7f5ef] px-3 text-[13px] font-medium text-[#302e2a] opacity-75 disabled:cursor-not-allowed"
                      >
                        Edit{" "}
                        <span className="text-[19px] font-semibold leading-none">
                          ›
                        </span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-[13px] text-[#89847c]"
                  >
                    No banners match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 max-[560px]:px-3">
          <span className="text-[12px] text-[#89847c]">
            Showing{" "}
            <strong className="font-semibold text-[#302e2a]">
              {first}–{last}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-[#302e2a]">
              {filteredBanners.length}
            </strong>{" "}
            active banners
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <button
                  key={number}
                  type="button"
                  aria-current={currentPage === number ? "page" : undefined}
                  onClick={() => setPage(number)}
                  className={`grid size-[34px] place-items-center rounded-[9px] border text-[12px] ${currentPage === number ? "border-[#f3ad1d] bg-[#f3ad1d] font-semibold text-[#21190a]" : "border-transparent bg-[#f5f3ed] text-[#625e57] hover:bg-[#efede6]"}`}
                >
                  {number}
                </button>
              ),
            )}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="grid size-[34px] place-items-center rounded-[9px] bg-[#f5f3ed] text-[#625e57] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
