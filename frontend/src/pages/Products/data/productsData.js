const featuredProducts = [
  {
    id: "PRD-501",
    name: "Consecrated Saturn Neelam Ring",
    subtitle: "Certified 4.25 Ct",
    category: "Gemstones",
    price: 15400,
    stock: 42,
    rating: 4.9,
    reviews: 128,
    status: "Active",
    initials: "RN",
  },
  {
    id: "PRD-502",
    name: "5 Mukhi Rudraksha Mala",
    subtitle: "Lab Certified",
    category: "Rudraksha",
    price: 1200,
    stock: 215,
    rating: 4.8,
    reviews: 340,
    status: "Active",
    initials: "MR",
  },
  {
    id: "PRD-503",
    name: "Sampurna Shree Yantra",
    subtitle: "Heavy Brass Energized",
    category: "Yantras",
    price: 3500,
    stock: 3,
    rating: 4.9,
    reviews: 95,
    status: "Low Stock",
    initials: "SY",
  },
  {
    id: "PRD-504",
    name: "Premium Festive Puja Kit",
    subtitle: "Complete Samagri",
    category: "Puja Kits",
    price: 850,
    stock: 110,
    rating: 4.7,
    reviews: 210,
    status: "Active",
    initials: "PK",
  },
  {
    id: "PRD-505",
    name: "Energized Tiger Eye Bracelet",
    subtitle: "Natural Stone",
    category: "Bracelets",
    price: 699,
    stock: 0,
    rating: 4.6,
    reviews: 88,
    status: "Out of Stock",
    initials: "TE",
  },
  {
    id: "PRD-506",
    name: "Navratna Ring",
    subtitle: "Lab Sanctum Sealed",
    category: "Gemstones",
    price: 12800,
    stock: 18,
    rating: 4.8,
    reviews: 64,
    status: "Draft",
    initials: "NR",
  },
];

const categoryTargets = [
  ["Gemstones", 412],
  ["Puja Kits", 184],
  ["Rudraksha", 320],
  ["Yantras", 164],
  ["Bracelets", 165],
];
const remainingByCategory = categoryTargets.map(([category, count]) => [
  category,
  count -
    featuredProducts.filter((product) => product.category === category).length,
]);
const productNames = {
  Gemstones: [
    "Natural Yellow Sapphire",
    "Blue Sapphire Pendant",
    "Certified Emerald Stone",
    "Ruby Gemstone Ring",
  ],
  "Puja Kits": [
    "Daily Puja Samagri Kit",
    "Festival Lakshmi Puja Kit",
    "Rudrabhishek Puja Kit",
    "Complete Havan Kit",
  ],
  Rudraksha: [
    "7 Mukhi Rudraksha Beads",
    "5 Mukhi Rudraksha Bracelet",
    "Energized Rudraksha Mala",
    "Gauri Shankar Rudraksha",
  ],
  Yantras: [
    "Brass Kuber Yantra",
    "Shree Maha Yantra",
    "Copper Vastu Yantra",
    "Energized Navgraha Yantra",
  ],
  Bracelets: [
    "Natural Amethyst Bracelet",
    "Tiger Eye Healing Bracelet",
    "Seven Chakra Bracelet",
    "Black Onyx Bracelet",
  ],
};
const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
const generatedProducts = [];
let nextId = 507;
let lowStockRemaining = 13;
let outOfStockRemaining = 4;
let draftRemaining = 45;

remainingByCategory.forEach(([category, quantity]) => {
  for (let index = 0; index < quantity; index += 1) {
    const nameList = productNames[category];
    const name = nameList[index % nameList.length];
    let status = "Active";
    let stock = 24 + ((index * 17) % 180);
    if (
      lowStockRemaining > 0 &&
      (nextId % 89 === 0 || (category === "Yantras" && index === 0))
    ) {
      status = "Low Stock";
      stock = 2 + (nextId % 3);
      lowStockRemaining -= 1;
    } else if (outOfStockRemaining > 0 && nextId % 113 === 0) {
      status = "Out of Stock";
      stock = 0;
      outOfStockRemaining -= 1;
    } else if (draftRemaining > 0 && nextId % 23 === 0) {
      status = "Draft";
      draftRemaining -= 1;
    }
    generatedProducts.push({
      id: `PRD-${nextId}`,
      name: `${name}${index >= nameList.length ? ` ${Math.floor(index / nameList.length) + 1}` : ""}`,
      subtitle:
        category === "Gemstones"
          ? "Authenticity Certified"
          : "Energized & Quality Checked",
      category,
      price: [699, 850, 1200, 2100, 3500, 5500, 12800, 15400][nextId % 8],
      stock,
      rating: Number((4.5 + (nextId % 5) * 0.1).toFixed(1)),
      reviews: 35 + ((nextId * 7) % 420),
      status,
      initials: initials(name),
    });
    nextId += 1;
  }
});

// Keep the catalogue totals aligned with the supplied Figma reference.
const statusOrder = ["Low Stock", "Out of Stock", "Draft"];
const statusCounts = statusOrder.reduce((counts, status) => {
  counts[status] = generatedProducts.filter(
    (product) => product.status === status,
  ).length;
  return counts;
}, {});
for (const status of statusOrder) {
  const target =
    status === "Low Stock" ? 13 : status === "Out of Stock" ? 4 : 45;
  let difference = target - statusCounts[status];
  for (const product of generatedProducts) {
    if (difference === 0) break;
    if (status === "Low Stock" && product.status === "Active") {
      product.status = status;
      product.stock = 3;
      difference -= 1;
    } else if (status === "Out of Stock" && product.status === "Active") {
      product.status = status;
      product.stock = 0;
      difference -= 1;
    } else if (status === "Draft" && product.status === "Active") {
      product.status = status;
      difference -= 1;
    }
  }
}

export const initialProducts = [...featuredProducts, ...generatedProducts];
