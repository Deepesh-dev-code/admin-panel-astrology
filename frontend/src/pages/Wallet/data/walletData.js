const featuredWalletTransactions = [
  {
    id: "WLT-55102",
    date: "17 Nov, 02:30 AM",
    user: "Rajesh Malhotra",
    userId: "USR-10475",
    initials: "RM",
    type: "Wallet Recharge",
    detail: "UPI (+₹200 Bonus)",
    category: "Recharges (Credit)",
    amount: 2200,
    balance: 3200,
    status: "Credited",
    direction: "credit",
  },
  {
    id: "WLT-55101",
    date: "17 Nov, 02:05 AM",
    user: "Ananya Patel",
    userId: "USR-10479",
    initials: "AP",
    type: "Astrologer Live Chat",
    detail: "Pt. Raghav (18 mins)",
    category: "Service Deductions (Debit)",
    amount: 540,
    balance: 820,
    status: "Debited",
    direction: "debit",
  },
  {
    id: "WLT-55100",
    date: "17 Nov, 01:40 AM",
    user: "Vikram Singh",
    userId: "USR-10461",
    initials: "VS",
    type: "Live Temple Archana",
    detail: "Kashi Vishwanath",
    category: "Service Deductions (Debit)",
    amount: 501,
    balance: 640,
    status: "Debited",
    direction: "debit",
  },
  {
    id: "WLT-55099",
    date: "17 Nov, 12:55 AM",
    user: "Priya Nair",
    userId: "USR-10468",
    initials: "PN",
    type: "Admin Goodwill Credit",
    detail: "Support Ticket #412",
    category: "Admin Adjustments",
    amount: 150,
    balance: 150,
    status: "Admin Credit",
    direction: "credit",
  },
  {
    id: "WLT-55098",
    date: "16 Nov, 11:48 PM",
    user: "Rajesh Sharma",
    userId: "USR-10482",
    initials: "RS",
    type: "Wallet Recharge",
    detail: "Credit Card",
    category: "Recharges (Credit)",
    amount: 1000,
    balance: 1450,
    status: "Credited",
    direction: "credit",
  },
  {
    id: "WLT-55097",
    date: "16 Nov, 11:15 PM",
    user: "Karan Mehta",
    userId: "USR-10454",
    initials: "KM",
    type: "Astrologer Call",
    detail: "Acharya Dev (10 mins)",
    category: "Service Deductions (Debit)",
    amount: 300,
    balance: 0,
    status: "Zero Balance",
    direction: "debit",
  },
];
const users = [
  "Aarav Mehta",
  "Meera Joshi",
  "Rohan Verma",
  "Isha Kapoor",
  "Arjun Rao",
  "Kavya Shah",
  "Dev Malhotra",
  "Anaya Iyer",
];
const activity = [
  {
    type: "Wallet Recharge",
    detail: "UPI (+₹100 Bonus)",
    category: "Recharges (Credit)",
    amount: 1100,
    direction: "credit",
    status: "Credited",
  },
  {
    type: "Astrologer Consultation",
    detail: "Live Chat (15 mins)",
    category: "Service Deductions (Debit)",
    amount: 450,
    direction: "debit",
    status: "Debited",
  },
  {
    type: "Admin Goodwill Credit",
    detail: "Promotional Bonus",
    category: "Admin Adjustments",
    amount: 200,
    direction: "credit",
    status: "Admin Credit",
  },
  {
    type: "Live Temple Archana",
    detail: "Temple Service",
    category: "Service Deductions (Debit)",
    amount: 501,
    direction: "debit",
    status: "Debited",
  },
];
const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
const generatedTransactions = Array.from({ length: 28934 }, (_, index) => {
  const user = users[index % users.length];
  const item = activity[index % activity.length];
  return {
    id: `WLT-${55096 - index}`,
    date: `${index % 2 ? "16" : "15"} Nov, ${String(10 + (index % 12)).padStart(2, "0")}:${index % 2 ? "35" : "10"} PM`,
    user,
    userId: `USR-${10483 + index}`,
    initials: getInitials(user),
    ...item,
    balance: [780, 1250, 200, 0, 640, 950][index % 6],
  };
});
export const initialWalletTransactions = [
  ...featuredWalletTransactions,
  ...generatedTransactions,
];
