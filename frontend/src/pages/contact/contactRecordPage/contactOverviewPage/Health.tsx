import {
  Sparkles,
  RotateCw,
  FileText,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { MdEmail } from "react-icons/md";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../../../../ui/tooltip";

// ---------- Gauge ----------
const GAUGE_SEGMENTS = [
  "#EF4444", // red
  "#FB923C", // orange
  "#FACC15", // amber/yellow
  "#FDE047", // yellow
  "#86EFAC", // light green
  "#22C55E", // green
];

const polarToCartesian = (
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
) => {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy - r * Math.sin(angleRad),
  };
};

const describeArc = (
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) => {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = startAngle - endAngle <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
};

type SentimentGaugeProps = {
  value: number; // 0 (very negative) - 100 (very positive), 50 = neutral
  label: string;
};

function SentimentGauge({ value, label }: SentimentGaugeProps) {
  const cx = 110;
  const cy = 112;
  const outerR = 90;
  const innerR = 68;
  const strokeWidth = outerR - innerR;
  const bandR = (outerR + innerR) / 2;

  const segmentCount = GAUGE_SEGMENTS.length;
  const step = 180 / segmentCount;
  const boundaries = Array.from(
    { length: segmentCount + 1 },
    (_, i) => 180 - i * step,
  );

  const needleAngle = 180 - (value / 100) * 180;
  const needleEnd = polarToCartesian(cx, cy, innerR - 4, needleAngle);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 135" width={220} height={135}>
        {GAUGE_SEGMENTS.map((color, i) => (
          <path
            key={color}
            d={describeArc(cx, cy, bandR, boundaries[i], boundaries[i + 1])}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
        ))}
        <line
          x1={cx}
          y1={cy}
          x2={needleEnd.x}
          y2={needleEnd.y}
          stroke="#1f2937"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <span className="text-2xl">{label}</span>
      <span className="text-gray-600">Sentiment</span>
    </div>
  );
}

// ---------- Component ----------
function Health() {
  const generatedAt = new Date().toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="bg-white flex flex-col shadow-xl rounded-2xl">
      <div className="flex flex-row items-center justify-between h-full w-full py-3 px-5">
        <span className="font-bold">Sentiment</span>
        <span className="inline-flex items-center gap-1 rounded-md bg-linear-to-r from-pink-600 to-orange-500 px-2 py-0.5 text-xs font-semibold text-white">
          <Sparkles size={12} />
          AI
        </span>
      </div>

      <div className="flex flex-row justify-between gap-6 px-5">
        <div className="flex flex-col max-w-xl">
          <span className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            Generated {generatedAt}
            <button className="cursor-pointer hover:text-gray-700">
              <RotateCw size={14} />
            </button>
          </span>

          <p className="text-sm leading-relaxed mb-5">
            Sentiment is neutral because the only recent activity is an outbound
            note saying &ldquo;hello hell,&rdquo; with no customer response or
            substantive feedback. Engagement remains unclear, so consider
            sending a brief follow-up to confirm the customer&rsquo;s status and
            needs.
          </p>

          <button className="w-fit flex flex-row items-center gap-2 border px-4 py-2 rounded-full cursor-pointer hover:bg-[#E0FCFA]">
            <MdEmail />
            <span>Create an email</span>
          </button>
        </div>

        <SentimentGauge value={50} label="Neutral" />
      </div>

      <div className="flex items-center gap-2 px-5 mt-5">
        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-gray-200">
          <FileText size={13} />
        </span>
        <span className="text-sm">1 Source</span>
      </div>

      <div className="flex m-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="p-2 hover:bg-gray-300 rounded cursor-pointer">
              <ThumbsUp size={15} />
            </span>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>This is What I expected </p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="p-2 rounded hover:bg-gray-300 cursor-pointer">
              <ThumbsDown size={15} />
            </span>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>This is not what I expected</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}

export default Health;
