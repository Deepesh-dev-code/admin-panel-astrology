const featuredTransactions = [
  {
    id: "TXN-88412",
    orderId: "ORD-901",
    date: "17 Nov, 02:15 AM",
    customer: "Ananya Patel",
    phone: "+91 98200 11223",
    initials: "AP",
    category: "Puja & Temples",
    service: "Offline Puja (3 Pandits)",
    method: "UPI • Razorpay",
    amount: 5500,
    status: "Captured",
    action: "Receipt",
  },
  {
    id: "TXN-88411",
    orderId: "ORD-902",
    date: "17 Nov, 01:48 AM",
    customer: "Rajesh Sharma",
    phone: "+91 98765 43210",
    initials: "RS",
    category: "Store Orders",
    service: "Store Product (Gemstone)",
    method: "Credit Card • HDFC",
    amount: 15400,
    status: "Captured",
    action: "Receipt",
  },
  {
    id: "TXN-88410",
    orderId: "CNS-4412",
    date: "17 Nov, 01:10 AM",
    customer: "Rajesh Malhotra",
    phone: "+91 98112 44556",
    initials: "RM",
    category: "Astro Consults",
    service: "Wallet Recharge (Astro)",
    method: "UPI • PhonePe",
    amount: 2000,
    status: "Captured",
    action: "Receipt",
  },
  {
    id: "TXN-88409",
    orderId: "ORD-903",
    date: "16 Nov, 11:52 PM",
    customer: "Priya Nair",
    phone: "+91 97450 88990",
    initials: "PN",
    category: "Puja & Temples",
    service: "Online E-Puja Video",
    method: "Net Banking • ICICI",
    amount: 2100,
    status: "Processing",
    action: "Verify",
  },
  {
    id: "TXN-88408",
    orderId: "TMP-709",
    date: "16 Nov, 11:20 PM",
    customer: "Vikram Singh",
    phone: "+91 99100 77665",
    initials: "VS",
    category: "Puja & Temples",
    service: "Live Temple Archana",
    method: "AstroMul Wallet",
    amount: 501,
    status: "Captured",
    action: "Receipt",
  },
  {
    id: "TXN-88407",
    orderId: "ORD-905",
    date: "16 Nov, 10:45 PM",
    customer: "Karan Mehta",
    phone: "+91 98330 22119",
    initials: "KM",
    category: "Store Orders",
    service: "Store Product (Yantra)",
    method: "UPI • GPay",
    amount: 3500,
    status: "Failed",
    action: "Logs",
  },
];

const customerNames = [
  "Aarav Mehta",
  "Meera Joshi",
  "Rohan Verma",
  "Isha Kapoor",
  "Arjun Rao",
  "Kavya Shah",
  "Dev Malhotra",
  "Anaya Iyer",
];
const serviceTypes = [
  {
    category: "Puja & Temples",
    service: "Online E-Puja Video",
    method: "UPI • Razorpay",
    amount: 2100,
  },
  {
    category: "Astro Consults",
    service: "Astrology Consultation",
    method: "UPI • PhonePe",
    amount: 999,
  },
  {
    category: "Store Orders",
    service: "Store Product (Gemstone)",
    method: "Credit Card • HDFC",
    amount: 3500,
  },
  {
    category: "Puja & Temples",
    service: "Offline Puja (3 Pandits)",
    method: "Net Banking • ICICI",
    amount: 5500,
  },
];
const statusTypes = [
  "Captured",
  "Captured",
  "Captured",
  "Processing",
  "Failed",
];
const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
const generatedTransactions = Array.from(
  { length: 14470 - featuredTransactions.length },
  (_, index) => {
    const number = index + 88406;
    const customer = customerNames[index % customerNames.length];
    const selected = serviceTypes[index % serviceTypes.length];
    return {
      id: `TXN-${number}`,
      orderId: `${selected.category === "Astro Consults" ? "CNS" : selected.category === "Puja & Temples" ? "ORD" : "ORD"}-${1000 + index}`,
      date: `${16 - (index % 14)} Nov, ${String(((index * 7) % 12) + 1).padStart(2, "0")}:${String((index * 13) % 60).padStart(2, "0")} ${index % 2 ? "PM" : "AM"}`,
      customer,
      phone:
        "+91 98" + String(10000000 + ((index * 7919) % 89999999)).slice(0, 8),
      initials: getInitials(customer),
      category: selected.category,
      service: selected.service,
      method: selected.method,
      amount: selected.amount,
      status: statusTypes[index % statusTypes.length],
      action:
        statusTypes[index % statusTypes.length] === "Failed"
          ? "Logs"
          : statusTypes[index % statusTypes.length] === "Processing"
            ? "Verify"
            : "Receipt",
    };
  },
);

export const initialTransactions = [
  ...featuredTransactions,
  ...generatedTransactions,
];
