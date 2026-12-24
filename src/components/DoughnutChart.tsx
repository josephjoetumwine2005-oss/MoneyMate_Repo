import { useMemo } from 'react';

interface DoughnutChartProps {
  data: { label: string; value: number; color: string }[];
}

const RADIUS = 70;
const STROKE = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function DoughnutChart({ data }: DoughnutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  const segments = useMemo(() => {
    let offset = 0;
    return data.map((d) => {
      const fraction = total > 0 ? d.value / total : 0;
      const seg = {
        ...d,
        dash: fraction * CIRCUMFERENCE,
        offset,
        percent: fraction * 100,
      };
      offset += fraction * CIRCUMFERENCE;
      return seg;
    });
  }, [data, total]);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative shrink-0">
        <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Expenses by category">
          <circle
            cx="90"
            cy="90"
            r={RADIUS}
            fill="none"
            stroke="#F3F4F6"
            strokeWidth={STROKE}
          />
          {segments
            .filter((s) => s.dash > 0)
            .map((s) => (
              <circle
                key={s.label}
                cx="90"
                cy="90"
                r={RADIUS}
                fill="none"
                stroke={s.color}
                strokeWidth={STROKE}
                strokeDasharray={`${s.dash} ${CIRCUMFERENCE - s.dash}`}
                strokeDashoffset={-s.offset}
                transform="rotate(-90 90 90)"
                className="transition-all duration-500"
                strokeLinecap="butt"
              />
            ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[10px] uppercase tracking-wide text-gray-400">Total spent</span>
          <span className="text-lg font-bold text-charcoal">
            {total.toLocaleString('en-UG', { maximumFractionDigits: 0 })}
          </span>
          <span className="text-[10px] text-gray-400">UGX</span>
        </div>
      </div>

      <ul className="w-full space-y-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2.5 text-sm">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: d.color }}
            />
            <span className="text-gray-600 flex-1">{d.label}</span>
            <span className="text-gray-400 text-xs tabular-nums">
              {total > 0 ? `${Math.round((d.value / total) * 100)}%` : '0%'}
            </span>
            <span className="text-charcoal font-medium tabular-nums w-20 text-right">
              {d.value.toLocaleString('en-UG', { maximumFractionDigits: 0 })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
