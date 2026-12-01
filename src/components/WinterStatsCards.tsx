import winterStatsUrl from '../../assets/winter-stats.svg';
import winterActivityGraphUrl from '../../assets/winter-activity-graph.svg';
import { STREAK_CARD_URL } from '../data/profileKit';

export function WinterStatsCards() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden">
        <img
          src={winterStatsUrl}
          alt="Harshit Baghel Winter Summary and Top Languages"
          className="block w-full h-auto"
        />
      </div>

      <div className="overflow-hidden">
        <img
          src={winterActivityGraphUrl}
          alt="Harshit Baghel 30-Day Contribution Activity Graph"
          className="block w-full h-auto"
        />
      </div>

      {/* Curved Streak Preview Card matching border_radius=18 */}
      <div
        className="rounded-[18px] border border-[#7F6678] bg-[#22192B] px-5 py-4"
        data-source-url={STREAK_CARD_URL}
      >
        <div className="grid grid-cols-1 divide-y divide-[#7F6678]/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-2 text-center sm:py-0 sm:pr-4">
            <p className="font-mono text-xs text-[#DAA48D]">
              Contributions Card
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#F7ECE5]">
              streak-stats.demolab
            </p>
            <p className="mt-0.5 text-xs text-[#EDE4EA]">
              Live count rendered by GitHub
            </p>
          </div>
          <div className="flex flex-col items-center justify-center py-3 sm:py-0">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#E9A773] bg-[#16101E]/75 font-mono text-xs font-bold text-[#E9A773]">
              LIVE
            </div>
            <p className="mt-1.5 text-xs font-semibold text-[#E9A773]">
              Current Streak
            </p>
          </div>
          <div className="py-2 text-center sm:py-0 sm:pl-4">
            <p className="font-mono text-xs text-[#DAA48D]">Curved Frame</p>
            <p className="mt-1 font-mono text-xs text-[#F7ECE5]">
              border_radius=18 · ring=#E9A773
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#EDE4EA]">
              bg=#22192B · border=#7F6678
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
