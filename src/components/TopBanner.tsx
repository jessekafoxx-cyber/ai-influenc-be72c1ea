import React from "react";
import { Phone } from "lucide-react";

export const TopBanner = () => {
  const today = new Date()
    .toLocaleDateString("en-US", {
      timeZone: "America/New_York",
      weekday: "long",
    })
    .toUpperCase();

  return (
    <div className="w-full bg-[#0a0a0a] border-b border-white/5 py-3 px-4 md:px-8 flex items-center justify-center relative z-50">
      {/* Left: Logo (absolute so pill stays centered) */}
      <div className="flex-shrink-0 absolute left-4 md:left-8 top-1/2 -translate-y-1/2">
        <img
          src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5b8e2b48e84b4fd3fe43.png"
          alt="AI Influencer Publishing"
          className="h-20 md:h-24 object-contain"
        />
      </div>

      {/* Center: Live Pill */}
      <div className="flex items-center bg-[#151515] rounded-full px-4 py-1.5 text-[10px] md:text-xs font-bold tracking-widest uppercase border border-white/5 shadow-sm">
        <div className="flex items-center gap-1.5 mr-3">
          <span className="w-2 h-2 rounded-full bg-[#f0c33a] animate-pulse shadow-[0_0_8px_rgba(240,195,58,0.6)] block" />
          <span className="bg-gradient-to-b from-[#fcebb6] via-[#f0c33a] to-[#c48b11] text-transparent bg-clip-text inline-block">
            LIVE
          </span>
        </div>
        <div className="text-white flex items-center gap-1">
          ONLY <span className="line-through text-gray-500">6</span>{" "}
          <span className="text-white">2</span> BUILDS LEFT FOR {today}
        </div>
      </div>
    </div>
  );
};
