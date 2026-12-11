const featuredRefunds = [
  {
    id: "RFD-3092",
    orderId: "ORD-905",
    date: "17 Nov, 02:10 AM",
    customer: "Karan Mehta",
    userId: "USR-10454",
    initials: "KM",
    service: "Sampurna Shree Yantra",
    reason: "Cancelled Before Dispatch",
    amount: 3500,
    mode: "Original Source (UPI)",
    status: "Pending Review",
    category: "pending",
    action: "Review",
  },
  {
    id: "RFD-3091",
    orderId: "PUJ-8890",
    date: "16 Nov, 10:30 PM",
    customer: "Ananya Patel",
    userId: "USR-10479",
    initials: "AP",
    service: "Offline Griha Pravesh (3P)",
    reason: "Date Postponed",
    amount: 7500,
    mode: "AstroMul Wallet (Instant)",
    status: "Processed",
    category: "wallet",
    action: "Receipt",
  },
  {
    id: "RFD-3090",
    orderId: "CNS-4398",
    date: "16 Nov, 08:15 PM",
    customer: "Priya Nair",
    userId: "USR-10468",
    initials: "PN",
    service: "Astrologer Video Call",
    reason: "Network Drop at 2m",
    amount: 450,
    mode: "AstroMul Wallet (Instant)",
    status: "Pending Review",
    category: "pending",
    action: "Review",
  },
  {
    id: "RFD-3089",
    orderId: "ORD-874",
    date: "16 Nov, 04:40 PM",
    customer: "Vikram Singh",
    userId: "USR-10461",
    initials: "VS",
    service: "5 Mukhi Rudraksha Mala",
    reason: "Damaged Packaging",
    amount: 1200,
    mode: "Original Source (Card)",
    status: "Processed",
    category: "approved",
    action: "Receipt",
  },
  {
    id: "RFD-3088",
    orderId: "TMP-692",
    date: "15 Nov, 06:20 PM",
    customer: "Rajesh Sharma",
    userId: "USR-10482",
    initials: "RS",
    service: "Live Temple Archana",
    reason: "Ritual Already Performed",
    amount: 501,
    mode: "Original Source (UPI)",
    status: "Rejected",
    category: "rejected",
    action: "Details",
  },
  {
    id: "RFD-3087",
    orderId: "PUJ-8812",
    date: "15 Nov, 01:10 PM",
    customer: "Neha Gupta",
    userId: "USR-10440",
    initials: "NG",
    service: "Satyanarayan Katha (1P)",
    reason: "Pandit Reschedule",
    amount: 1500,
    mode: "Original Source (NetBank)",
    status: "Processed",
    category: "approved",
    action: "Receipt",
  },
];

const extraCustomers = [
  "Aarav Mehta",
  "Meera Joshi",
  "Rohan Verma",
  "Isha Kapoor",
  "Arjun Rao",
  "Kavya Shah",
  "Dev Malhotra",
  "Anaya Iyer",
];
const extraServices = [
  ["Online E-Puja Video", "Pandit Unavailable", 2100, "Original Source (UPI)"],
  [
    "Astrologer Consultation",
    "Session Interrupted",
    850,
    "AstroMul Wallet (Instant)",
  ],
  [
    "Store Product (Gemstone)",
    "Order Cancelled",
    2400,
    "Original Source (Card)",
  ],
  ["Live Temple Archana", "Booking Rescheduled", 501, "Original Source (UPI)"],
];
const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const generatedRefunds = Array.from({ length: 338 }, (_, index) => {
  const customer = extraCustomers[index % extraCustomers.length];
  const service = extraServices[index % extraServices.length];
  const category =
    index < 16
      ? "pending"
      : index >= 325
        ? "rejected"
        : index % 6 === 0
          ? "wallet"
          : "approved";
  const status =
    category === "rejected"
      ? "Rejected"
      : category === "pending"
        ? "Pending Review"
        : "Processed";
  return {
    id: `RFD-${3086 - index}`,
    orderId: `${["ORD", "PUJ", "CNS", "TMP"][index % 4]}-${870 - index}`,
    date: `${index % 2 ? "14" : "13"} Nov, ${String(9 + (index % 12)).padStart(2, "0")}:${String((index * 7) % 60).padStart(2, "0")} PM`,
    customer,
    userId: `USR-${10483 + index}`,
    initials: initials(customer),
    service: service[0],
    reason: service[1],
    amount: service[2],
    mode: category === "wallet" ? "AstroMul Wallet (Instant)" : service[3],
    status,
    category,
    action:
      category === "pending"
        ? "Review"
        : category === "rejected"
          ? "Details"
          : "Receipt",
  };
});

export const initialRefunds = [...featuredRefunds, ...generatedRefunds];
