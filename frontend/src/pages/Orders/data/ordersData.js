const featuredOrders = [
  {
    id: "ORD-901",
    customer: "Ananya Patel",
    initials: "AP",
    item: "Rudrabhishek Puja",
    type: "Offline • 3 Pandits Team",
    amount: 5500,
    payment: "Online (Prepaid)",
    status: "Confirmed / Assigned",
    kind: "Puja Booking",
  },
  {
    id: "ORD-902",
    customer: "Rajesh Sharma",
    initials: "RS",
    item: "Saturn Neelam Ring",
    type: "Store Product (Gemstone)",
    amount: 15400,
    payment: "COD",
    status: "Packed / Ready",
    kind: "Store Product",
  },
  {
    id: "ORD-903",
    customer: "Priya Nair",
    initials: "PN",
    item: "Online E-Puja",
    type: "Online Video Session",
    amount: 2100,
    payment: "Online (Prepaid)",
    status: "Scheduled",
    kind: "Puja Booking",
  },
  {
    id: "ORD-904",
    customer: "Vikram Singh",
    initials: "VS",
    item: "5 Mukhi Rudraksha",
    type: "Store Product (Rudraksha)",
    amount: 1200,
    payment: "Online (Prepaid)",
    status: "Delivered",
    kind: "Store Product",
  },
  {
    id: "ORD-905",
    customer: "Karan Mehta",
    initials: "KM",
    item: "Sampurna Shree Yantra",
    type: "Store Product (Yantra)",
    amount: 3500,
    payment: "Online (Prepaid)",
    status: "Cancelled",
    kind: "Store Product",
  },
  {
    id: "ORD-906",
    customer: "Neha Gupta",
    initials: "NG",
    item: "Griha Pravesh Havan",
    type: "Offline • Home Visit (1P)",
    amount: 3100,
    payment: "COD",
    status: "Dispatched",
    kind: "Puja Booking",
  },
];

const customers = [
  "Aarav Mehta",
  "Meera Joshi",
  "Rohan Verma",
  "Isha Kapoor",
  "Arjun Rao",
  "Kavya Shah",
  "Dev Malhotra",
  "Anaya Iyer",
];
const products = [
  {
    item: "Daily Puja Samagri Kit",
    type: "Store Product (Puja Kit)",
    amount: 850,
    kind: "Store Product",
  },
  {
    item: "Natural Yellow Sapphire",
    type: "Store Product (Gemstone)",
    amount: 12800,
    kind: "Store Product",
  },
  {
    item: "Rudrabhishek Puja",
    type: "Offline • 3 Pandits Team",
    amount: 5500,
    kind: "Puja Booking",
  },
  {
    item: "Online E-Puja",
    type: "Online Video Session",
    amount: 2100,
    kind: "Puja Booking",
  },
  {
    item: "5 Mukhi Rudraksha",
    type: "Store Product (Rudraksha)",
    amount: 1200,
    kind: "Store Product",
  },
  {
    item: "Satyanarayan Puja",
    type: "Offline • Home Visit (1P)",
    amount: 3100,
    kind: "Puja Booking",
  },
];
const statuses = [
  "Confirmed / Assigned",
  "Packed / Ready",
  "Scheduled",
  "Delivered",
  "Cancelled",
  "Dispatched",
  "Pending Dispatch",
];
const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
const generatedOrders = Array.from(
  { length: 14890 - featuredOrders.length },
  (_, index) => {
    const number = index + 907;
    const customer = customers[index % customers.length];
    const selected = products[index % products.length];
    const status = statuses[index % statuses.length];
    return {
      id: `ORD-${number}`,
      customer,
      initials: initials(customer),
      item: selected.item,
      type: selected.type,
      amount: selected.amount,
      payment: index % 3 === 0 ? "COD" : "Online (Prepaid)",
      status,
      kind: selected.kind,
    };
  },
);

export const initialOrders = [...featuredOrders, ...generatedOrders];
