import { STATS_URLS } from '../data/profileKit';

const TOP_LANGS = [
  { name: 'Python', pct: '42.6%', width: 42.6, color: '#FBBF24' },
  { name: 'TypeScript', pct: '29.4%', width: 29.4, color: '#93C5FD' },
  { name: 'Jupyter Notebook', pct: '16.8%', width: 16.8, color: '#F59E0B' },
  { name: 'JavaScript', pct: '11.2%', width: 11.2, color: '#2D6A4F' },
];

const GRAPH_POINTS = [18, 26, 22, 34, 42, 31, 48, 56, 38, 62, 54, 70, 65, 78];

export function WinterStatsCards() {
  const width = 760;
  const height = 148;
  const padX = 28;
  const padTop = 24;
  const padBottom = 26;
  const maxVal = 84;

  const points = GRAPH_POINTS.map((val, idx) => {
    const x =
      padX + (idx / (GRAPH_POINTS.length - 1)) * (width - padX * 2);
    const y =
      padTop + (1 - val / maxVal) * (height - padTop - padBottom);
    return { x, y, val };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
    height - padBottom
  ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* github-readme-stats faithful winter-navy preview */}
        <div
          className="rounded-lg border border-[#3B6998] bg-[#13233F] p-5"
          data-source-url={STATS_URLS.githubStats}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="font-display text-base font-semibold text-[#FBBF24]">
                Harshit Baghel&apos;s GitHub Stats
              </h4>
              <p className="mt-0.5 font-mono text-[11px] text-[#93C5FD]">
                bg_color=13233F · border_color=3B6998
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#FBBF24] bg-[#0B172A]/60 font-mono text-sm font-bold text-[#F8FAFC] tabular-nums">
              A+
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-[#3B6998]/35 pb-1.5">
              <dt className="text-[#E2E8F0]">Total Stars</dt>
              <dd className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                7+
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#3B6998]/35 pb-1.5">
              <dt className="text-[#E2E8F0]">Repositories</dt>
              <dd className="font-mono font-semibold text-[#F8FAFC] tabular-nums">
                4 Featured
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#3B6998]/35 pb-1.5">
              <dt className="text-[#E2E8F0]">Primary Focus</dt>
              <dd className="font-mono font-semibold text-[#93C5FD]">
                AI / NL2SQL
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#3B6998]/35 pb-1.5">
              <dt className="text-[#E2E8F0]">Handle</dt>
              <dd className="font-mono font-semibold text-[#FBBF24]">
                @HarshitBaghel420
              </dd>
            </div>
          </dl>
        </div>

        {/* top-langs faithful winter-navy preview */}
        <div
          className="rounded-lg border border-[#3B6998] bg-[#13233F] p-5"
          data-source-url={STATS_URLS.topLangs}
        >
          <h4 className="font-display text-base font-semibold text-[#FBBF24]">
            Most Used Languages
          </h4>
          <p className="mt-0.5 font-mono text-[11px] text-[#93C5FD]">
            layout=compact · title_color=FBBF24
          </p>

          <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-sm bg-[#0B172A]">
            {TOP_LANGS.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${lang.width}%`, backgroundColor: lang.color }}
                title={`${lang.name}: ${lang.pct}`}
              />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            {TOP_LANGS.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2 text-[#E2E8F0] truncate">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{lang.name}</span>
                </span>
                <span className="font-mono text-[#BAE6FD] tabular-nums">
                  {lang.pct}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* streak-stats card preview */}
      <div
        className="rounded-lg border border-[#3B6998] bg-[#13233F] px-5 py-4"
        data-source-url={STATS_URLS.streakStats}
      >
        <div className="grid grid-cols-1 divide-y divide-[#3B6998]/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-2 text-center sm:py-0 sm:pr-4">
            <p className="font-mono text-xs text-[#93C5FD]">
              Contributions Card
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
              streak-stats.demolab
            </p>
            <p className="mt-0.5 text-xs text-[#E2E8F0]">
              Live count rendered by GitHub
            </p>
          </div>
          <div className="flex flex-col items-center justify-center py-3 sm:py-0">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FBBF24] bg-[#0B172A]/70 font-mono text-xs font-bold text-[#FBBF24]">
              LIVE
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[#FBBF24]">
              Current Streak
            </p>
          </div>
          <div className="py-2 text-center sm:py-0 sm:pl-4">
            <p className="font-mono text-xs text-[#93C5FD]">Theme Tokens</p>
            <p className="mt-1 font-mono text-xs text-[#F8FAFC]">
              ring=#FBBF24 · fire=#F59E0B
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#E2E8F0]">
              bg=#13233F · border=#3B6998
            </p>
          </div>
        </div>
      </div>

      {/* github-readme-activity-graph preview */}
      <div
        className="rounded-lg border border-[#3B6998] bg-[#13233F] p-5"
        data-source-url={STATS_URLS.activityGraph}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-base font-semibold text-[#FBBF24]">
            HarshitBaghel420&apos;s Contribution Graph
          </h4>
          <span className="font-mono text-[11px] text-[#93C5FD]">
            line=FBBF24 · area=2D6A4F · point=BAE6FD
          </span>
        </div>

        <div className="mt-3 overflow-hidden rounded border border-[#3B6998]/35 bg-[#0B172A]/50">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-36 w-full"
            role="img"
            aria-label="Preview of GitHub Winter Navy Activity Graph"
          >
            <defs>
              <linearGradient id="cabinArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2D6A4F" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#13233F" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((ratio) => {
              const y = padTop + ratio * (height - padTop - padBottom);
              return (
                <line
                  key={ratio}
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="#3B6998"
                  strokeOpacity="0.3"
                  strokeDasharray="4 4"
                />
              );
            })}
            <path d={areaPath} fill="url(#cabinArea)" />
            <path
              d={linePath}
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r="3.5"
                fill="#BAE6FD"
                stroke="#13233F"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
