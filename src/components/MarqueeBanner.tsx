import React from "react";

export const MarqueeBanner = () => {
  return (
    <div className="w-full bg-black border-y border-white/10 py-3 overflow-hidden flex whitespace-nowrap relative z-10">
      <div className="animate-marquee flex items-center gap-8 min-w-max">
        {[...Array(12)].map((_, i) => (
          <React.Fragment key={i}>
            <span className="text-xs font-bold uppercase tracking-widest text-white">
              180-DAY MONEY-BACK GUARANTEE
            </span>
            <span className="text-yellow-500">⭐</span>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              32,000+ DIGITAL ENTREPRENEURS IN LAST 12 MONTHS
            </span>
            <span className="text-yellow-500">⭐</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
