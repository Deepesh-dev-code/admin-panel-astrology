import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Card from "../../../components/common/Card";
import SectionHeader from "../../../components/common/SectionHeader";

// Build a smoothed SVG path through the selected period's revenue points.
function createCurve(points) {
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const previous = points[index - 1];
    const midX = (previous.x + point.x) / 2;
    return `${path} C ${midX} ${previous.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, "");
}

function RevenueChart({ revenue }) {
  // The range toggle selects which already-supplied data series is charted.
  const [range, setRange] = useState("7 Days");
  const data = range === "7 Days" ? revenue.weekly : revenue.monthly;
  const points = data.map((item, index) => ({
    x: 34 + (index * 520) / (data.length - 1),
    y: 170 - (item.value / 3) * 132,
    ...item,
  }));
  const curve = createCurve(points);
  const area = `${curve} L ${points[points.length - 1].x} 190 L ${points[0].x} 190 Z`;

  return (
    <Card className="min-h-[292px] p-4 px-[17px] min-[1500px]:min-h-[320px] max-[1100px]:p-[14px] max-[560px]:min-h-0 max-[560px]:px-[11px] max-[560px]:py-[13px]">
      {/* Chart title, range controls, and responsive SVG plot. */}
      <SectionHeader
        icon={ArrowUpRight}
        title="Platform Activity & Revenue"
        action={
          <div
            className="flex items-center rounded-[18px] border border-[#eee9df] bg-[#faf8f4] p-0.5"
            aria-label="Chart range"
          >
            {["7 Days", "30 Days"].map((item) => (
              <button
                className={`cursor-pointer rounded-[14px] border-0 px-[11px] py-[5px] text-[9px] ${range === item ? "bg-[#f3ad1d] font-semibold text-[#201a0e]" : "bg-transparent text-[#8e8981]"} max-[560px]:px-[7px] max-[560px]:text-[8px]`}
                key={item}
                onClick={() => setRange(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        }
      />
      <p className="mt-[3px] ml-[23px] text-[12px] text-[#a09b93] max-[560px]:ml-5 max-[560px]:text-[8px]">
        Weekly overview across Consultations, Puja & Store
      </p>
      <div className="mt-[17px] w-full">
        <svg
          className="block h-[196px] w-full overflow-visible max-[560px]:h-[175px] min-[1500px]:h-[220px]"
          viewBox="0 0 580 220"
          role="img"
          aria-label={`${range} platform revenue chart`}
        >
          <defs>
            <linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#f4b121" stopOpacity=".24" />
              <stop offset="100%" stopColor="#f4b121" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[40, 85, 130, 175].map((y, index) => (
            <g key={y}>
              <line
                x1="30"
                x2="560"
                y1={y}
                y2={y}
                stroke="#eeeae3"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
              <text
                x="0"
                y={y + 4}
                fill="#8f8a82"
                fontFamily="inherit"
                fontSize="10"
              >
                ₹{3 - index}L
              </text>
            </g>
          ))}
          <path d={area} fill="url(#revenue-fill)" />
          <path
            d={curve}
            fill="none"
            stroke="#f0ad20"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          {points.map((point) => (
            <g key={point.day}>
              <circle
                cx={point.x}
                cy={point.y}
                r="3.5"
                fill="#fff"
                stroke="#f0ad20"
                strokeWidth="2"
              />
              <text
                x={point.x}
                y="205"
                textAnchor="middle"
                fill="#8f8a82"
                fontSize="9"
              >
                {point.day}
              </text>
            </g>
          ))}
          <g>
            <rect
              x={points[points.length - 1].x - 42}
              y={points[points.length - 1].y - 31}
              width="66"
              height="20"
              rx="4"
              fill="#fff8e9"
              stroke="#efc35e"
            />
            <text
              x={points[points.length - 1].x - 9}
              y={points[points.length - 1].y - 17}
              fill="#99680a"
              fontSize="9"
              fontWeight="700"
              textAnchor="middle"
            >
              {revenue.latest}
            </text>
          </g>
        </svg>
      </div>
    </Card>
  );
}

export default RevenueChart;
