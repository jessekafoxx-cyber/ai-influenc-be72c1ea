import React from "react";

export const Comparison = () => {
  const tableRows = [
    [
      "Skool community where the founder never replies",
      "Unlimited 1-on-1 support from a real human",
    ],
    [
      "$2,000 / month group coaching calls",
      "24 / 7 / 365 live chat help inside the portal",
    ],
    [
      "Slack channel of 500 strangers, no answers",
      "Founder AI trained on every lesson and every tool",
    ],
    [
      "Recurring monthly subscription that never ends",
      "One payment. Lifetime access. Zero rebills.",
    ],
    [
      "Office hours twice a week if you can make it",
      "Get help the moment you hit a blocker, any day",
    ],
    [
      "No real face-time with anyone who has actually done it",
      "A 1-on-1 20-minute Zoom onboarding call with the team",
    ],
  ];

  return (
    <section className="py-24 px-4 max-w-[1200px] mx-auto" id="comparison">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="border border-white/10 rounded px-3 py-1.5 mb-6 bg-white/5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">
            One More Thing
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight uppercase tracking-tight">
          You thought that was it?{" "}
          <span className="text-yellow-500">
            Think
            <br className="hidden md:block" /> Again.
          </span>
        </h2>
        <p className="text-[13px] text-white/50 max-w-2xl mx-auto leading-relaxed">
          Everyone else hides behind a Skool community, a $2,000 / month group
          coaching call, or a<br className="hidden md:block" />
          Slack channel that nobody answers. We do the opposite.
        </p>
      </div>

      {/* Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12 items-stretch">
        {/* Left Column - Table */}
        <div className="border border-white/10 rounded-lg overflow-hidden bg-[#050505] flex flex-col h-full">
          {/* Table Header */}
          <div className="grid grid-cols-2 border-b border-white/10 shrink-0">
            <div className="p-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
              Everyone Else
            </div>
            <div className="p-5 border-l border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500">
              AI Influencer Portfolio
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/10 flex-1 flex flex-col">
            {tableRows.map((row, i) => (
              <div key={i} className="grid grid-cols-2 flex-1 items-stretch">
                <div className="p-5 pr-6 flex gap-3 items-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white/20 shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12h8" />
                  </svg>
                  <span className="text-[11px] text-white/40 line-through leading-relaxed">
                    {row[0]}
                  </span>
                </div>
                <div className="p-5 pl-6 border-l border-white/10 flex gap-3 items-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#BF953F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="text-[11px] font-bold text-white/90 leading-relaxed">
                    {row[1]}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer */}
          <div className="p-5 border-t border-white/10 bg-[#0a0a0a] flex items-center gap-3 shrink-0">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#BF953F"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
            >
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
              <path d="M5 3v4M3 5h4" />
            </svg>
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white leading-relaxed">
              No monthly subscription. Part of your one-time
              <br className="hidden sm:block" /> payment.
            </span>
          </div>
        </div>

        {/* Right Column - Chat Mockup */}
        <div className="border border-white/10 rounded-lg bg-[#050505] flex flex-col h-full">
          {/* Chat Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                AI Influencer Portfolio Live Support
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-yellow-500">
                Online Now
              </span>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-6 space-y-6">
            {/* User Msg 1 */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-white/60">M</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold text-white/80">
                    Marcus T.
                  </span>
                  <span className="text-[9px] text-white/30">9:42 AM</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-none p-3.5 text-[11px] text-white/70 leading-relaxed max-w-[90%]">
                  Yo, payment processor question, my Stripe is acting up before
                  launch.
                </div>
              </div>
            </div>

            {/* Founder Msg 1 */}
            <div className="flex gap-3 flex-row-reverse">
              <div className="w-7 h-7 rounded-full bg-white/10 overflow-hidden shrink-0">
                <img
                  src="https://i.pravatar.cc/150?img=11"
                  alt="Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[9px] text-white/30">9:43 AM</span>
                  <span className="text-[10px] font-bold text-white/80">
                    Founder
                  </span>
                </div>
                <div className="bg-yellow-500 text-black font-semibold rounded-lg rounded-tr-none p-3.5 text-[11px] leading-relaxed max-w-[90%]">
                  On it. Send me your Stripe email in DM, I'll fix it inside 10
                  mins.
                </div>
              </div>
            </div>

            {/* User Msg 2 */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-white/60">M</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold text-white/80">
                    Marcus T.
                  </span>
                  <span className="text-[9px] text-white/30">11:18 AM</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-none p-3.5 text-[11px] text-white/70 leading-relaxed max-w-[90%]">
                  Just made my first $97 sale from a single Reel. Thank you
                  Founder.
                </div>
              </div>
            </div>

            {/* Founder Msg 2 */}
            <div className="flex gap-3 flex-row-reverse">
              <div className="w-7 h-7 rounded-full bg-white/10 overflow-hidden shrink-0">
                <img
                  src="https://i.pravatar.cc/150?img=11"
                  alt="Founder"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[9px] text-white/30">11:19 AM</span>
                  <span className="text-[10px] font-bold text-white/80">
                    Founder
                  </span>
                </div>
                <div className="bg-yellow-500 text-black font-semibold rounded-lg rounded-tr-none p-3.5 text-[11px] leading-relaxed max-w-[90%]">
                  Let's go. Drop the Reel in the portal, I'll review it for
                  round two.
                </div>
              </div>
            </div>

            {/* User Msg 3 */}
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-bold text-white/60">M</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold text-white/80">
                    Marcus T.
                  </span>
                  <span className="text-[9px] text-white/30">2:07 PM</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-none p-3.5 text-[11px] text-white/70 leading-relaxed max-w-[90%]">
                  Honestly the support here is wild. I've spent $5K on coaches
                  who reply in 4 days.
                </div>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-5 border-t border-white/10 flex gap-3 mt-auto">
            <input
              type="text"
              placeholder="Type your question..."
              className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-2 text-[12px] text-white outline-none focus:border-white/20 placeholder:text-white/30"
              disabled
            />
            <button className="bg-yellow-500 text-black font-bold text-[10px] uppercase tracking-widest px-6 py-2 rounded">
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
