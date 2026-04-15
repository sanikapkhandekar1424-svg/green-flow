interface MoistureRingProps {
  value: number; // 0–100
  size?: number;
  strokeWidth?: number;
}

function getMoistureColor(value: number): string {
  if (value >= 50) return "oklch(0.55 0.18 150)"; // green
  if (value >= 30) return "oklch(0.74 0.18 45)"; // amber
  return "oklch(0.55 0.22 25)"; // red
}

function getMoistureTrackColor(value: number): string {
  if (value >= 50) return "oklch(0.85 0.08 150)";
  if (value >= 30) return "oklch(0.88 0.08 70)";
  return "oklch(0.88 0.08 30)";
}

export function MoistureRing({
  value,
  size = 72,
  strokeWidth = 7,
}: MoistureRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.max(0, Math.min(100, value));
  const dashOffset = circumference - (clampedValue / 100) * circumference;
  const center = size / 2;
  const color = getMoistureColor(clampedValue);
  const trackColor = getMoistureTrackColor(clampedValue);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: "stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </svg>
      {/* Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-sm font-bold font-mono leading-none"
          style={{ color }}
        >
          {clampedValue}%
        </span>
        <span className="text-[9px] text-muted-foreground leading-none mt-0.5">
          H₂O
        </span>
      </div>
    </div>
  );
}
