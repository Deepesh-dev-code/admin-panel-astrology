const couponTemplates = [
  {
    code: "ASTROFIRST50",
    title: "First Consultation Offer",
    service: "Astrologer Consultations",
    serviceKey: "Astro Consults",
    discount: "50% OFF (Up to ₹250)",
    minimum: "Min ₹200",
    used: 1840,
    cap: 5000,
    validUntil: "31 Dec, 2026",
    status: "Active",
    icon: "consult",
  },
  {
    code: "RUDRA501",
    title: "Shravan & Rudrabhishek Special",
    service: "Offline & Online Puja",
    serviceKey: "Puja & Temples",
    discount: "Flat ₹501 OFF",
    minimum: "Min ₹2,100",
    used: 612,
    cap: 1000,
    validUntil: "30 Nov, 2026",
    status: "Active",
    icon: "puja",
  },
  {
    code: "KASHI108",
    title: "Sacred Temple Archana",
    service: "Partner Temples",
    serviceKey: "Puja & Temples",
    discount: "Flat ₹108 OFF",
    minimum: "Min ₹501",
    used: 945,
    cap: 2000,
    validUntil: "15 Dec, 2026",
    status: "Active",
    icon: "temple",
  },
  {
    code: "RATNA15",
    title: "Certified Gemstones & Yantras",
    service: "AstroMul Store Products",
    serviceKey: "Store Products",
    discount: "15% OFF (Up to ₹2,000)",
    minimum: "Min ₹3,000",
    used: 328,
    cap: 500,
    validUntil: "25 Nov, 2026",
    status: "Active",
    icon: "store",
  },
  {
    code: "WALLET20",
    title: "Festive Wallet Top-Up Bonus",
    service: "Wallet Recharge (All Services)",
    serviceKey: "Wallet",
    discount: "20% Extra Credits",
    minimum: "Min ₹1,000",
    used: 1000,
    cap: 1000,
    validUntil: "10 Nov, 2026",
    status: "Limit Reached",
    icon: "wallet",
  },
  {
    code: "NAVRATRI25",
    title: "Navratri Maha Anushthan",
    service: "Offline Multi-Pandit Puja (3P–5P)",
    serviceKey: "Puja & Temples",
    discount: "25% OFF (Up to ₹2,500)",
    minimum: "Min ₹5,500",
    used: 410,
    cap: 500,
    validUntil: "24 Oct, 2026",
    status: "Expired",
    icon: "puja",
  },
];

const couponRecords = Array.from({ length: 36 }, (_, index) => {
  const template = couponTemplates[index % couponTemplates.length];
  const cycle = Math.floor(index / couponTemplates.length);
  return {
    ...template,
    code: cycle === 0 ? template.code : `${template.code}${cycle + 1}`,
    used: Math.max(0, template.used - cycle * 37),
    status:
      index >= 6 && index < 20
        ? "Active"
        : index >= 20
          ? index % 2 === 0
            ? "Expired"
            : "Limit Reached"
          : template.status,
    id: `CPN-${String(1036 - index).padStart(4, "0")}`,
  };
});

export { couponRecords };
