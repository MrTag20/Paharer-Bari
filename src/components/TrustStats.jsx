import { Users, Star, Headphones } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const iconMap = {
  'stat-1': Users,
  'stat-2': Star,
  'stat-3': Headphones,
};

export default function TrustStats() {
  const { statistics } = siteConfig;

  return (
    <section className="relative z-20 -mt-6 sm:-mt-8 max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
      {/* Clean 3-column trust bar on all screen sizes */}
      <div className="bg-white rounded-2xl shadow-lg shadow-[#062B50]/8 border border-slate-100 py-3 px-2 sm:py-4 sm:px-6 travel-card-shadow">
        <div className="grid grid-cols-3 divide-x divide-slate-100 items-center">
          {statistics.map((stat) => {
            const IconComponent = iconMap[stat.id] || Users;

            return (
              <div
                key={stat.id}
                className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center sm:text-left px-1.5 sm:px-4 min-w-0"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#EAF6FF] text-[#087FCB] flex items-center justify-center shrink-0">
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-1.5">
                    <span className="font-sans text-sm sm:text-lg lg:text-xl font-extrabold text-[#062B50] tracking-tight leading-tight">
                      {stat.number}
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-700 leading-tight">
                      {stat.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-normal leading-tight hidden lg:block truncate max-w-[200px] mt-0.5">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
