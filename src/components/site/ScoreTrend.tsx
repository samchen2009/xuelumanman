// 示例数据：null 表示该次考试未录入，图中明确留空
export const sampleExams: { label: string; score: number | null; rank: number | null }[] = [
  { label: "9月月考", score: 108, rank: 86 },
  { label: "10月月考", score: 116, rank: 64 },
  { label: "期中", score: 111, rank: null },
  { label: "11月月考", score: null, rank: null },
  { label: "12月月考", score: 122, rank: 41 },
  { label: "期末", score: 126, rank: 35 },
];

export function ScoreTrend() {
  const W = 460;
  const H = 185;
  const padX = 34;
  const top = 22;
  const bottom = 34;
  const min = 90;
  const max = 140;
  const step = (W - padX * 2) / (sampleExams.length - 1);
  const x = (i: number) => padX + i * step;
  const y = (v: number) => top + (1 - (v - min) / (max - min)) * (H - top - bottom);

  // 把连续有数据的点分段，缺失处断开
  const segments: { i: number; v: number }[][] = [];
  let cur: { i: number; v: number }[] = [];
  sampleExams.forEach((e, i) => {
    if (e.score == null) {
      if (cur.length) segments.push(cur);
      cur = [];
    } else cur.push({ i, v: e.score });
  });
  if (cur.length) segments.push(cur);

  const description = sampleExams
    .map(({ label, score }) => `${label}${score === null ? "未录入" : ` ${score} 分`}`)
    .join("，");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`数学成绩趋势示意图，${description}`}
    >
      {[100, 120, 140].map((g) => (
        <g key={g}>
          <line
            x1={padX}
            x2={W - padX}
            y1={y(g)}
            y2={y(g)}
            className="stroke-border"
            strokeDasharray="3 4"
          />
          <text x={2} y={y(g) + 3} className="fill-muted-foreground text-[14px]">
            {g}
          </text>
        </g>
      ))}
      {segments.map((segment) => {
        const [first, ...rest] = segment;
        if (!first || rest.length === 0) return null;

        const commands = [`M ${x(first.i)},${y(first.v)}`];
        let previous = first;
        for (const point of rest) {
          const mid = (x(previous.i) + x(point.i)) / 2;
          commands.push(`C ${mid},${y(previous.v)} ${mid},${y(point.v)} ${x(point.i)},${y(point.v)}`);
          previous = point;
        }
        return (
          <path
            key={first.i}
            d={commands.join(" ")}
            fill="none"
            className="stroke-primary"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        );
      })}
      {sampleExams.map((e, i) =>
        e.score == null ? (
          <g key={e.label}>
            <line
              x1={x(i)}
              x2={x(i)}
              y1={top}
              y2={H - bottom}
              className="stroke-muted-foreground/40"
              strokeDasharray="2 3"
            />
            <rect
              x={x(i) - 25}
              y={y(118) - 10}
              width={50}
              height={18}
              rx={5}
              className="fill-surface stroke-border"
            />
            <text
              x={x(i)}
              y={y(118) + 3}
              textAnchor="middle"
              className="fill-muted-foreground text-[14px]"
            >
              未录入
            </text>
          </g>
        ) : (
          <g key={e.label}>
            <circle
              cx={x(i)}
              cy={y(e.score)}
              r={3.6}
              className="fill-surface stroke-primary"
              strokeWidth={2}
            />
            <text
              x={x(i)}
              y={y(e.score) - 9}
              textAnchor="middle"
              className="fill-foreground text-[15px] font-medium"
            >
              {e.score}
            </text>
          </g>
        ),
      )}
      {sampleExams.map((e, i) => (
        <text
          key={e.label}
          x={x(i)}
          y={H - 12}
          textAnchor="middle"
          className="fill-muted-foreground text-[15px]"
        >
          {e.label}
        </text>
      ))}
    </svg>
  );
}
