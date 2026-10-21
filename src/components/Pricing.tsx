import React from "react";
import { CTAButton } from "./CTAButton";
export const Pricing = () => {
  const features = [
    "100% Done-For-You AI Influencer (Built In 24h)",
    "10+ Different Images in 4 Different Settings",
    "AI Influencer Portfolio Masterclass",
    "All Prompt Packs (Vintage, Viral, Claymotion & More)",
    "Full Access To The AI Influencer Portfolio Portal",
    "AI Operating System (8 Tools)",
    "1500+ Proven Hook Library + Hormozi Top 100",
    "DFY Bridge + Sales Page + Canva Templates",
    "ManyChat DM Auto-Reply Setup",
    "1-on-1 Chat Support & AI Consulting",
  ];

  return (
    <section
      className="py-20 px-4 max-w-[1000px] mx-auto text-center"
      id="offer"
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className="w-12 h-[1px] bg-yellow-500/50"></div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500">
          Limited Time Offer
        </p>
        <div className="w-12 h-[1px] bg-yellow-500/50"></div>
      </div>

      <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-tight">
        Your Full AI Influencer.
        <br />
        One Price.
      </h2>

      <div className="flex justify-center mb-6">
        <div className="w-8 h-[2px] bg-yellow-500"></div>
      </div>

      <p className="text-base text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
        One payment. Lifetime access. Your custom AI influencer built
        <br className="hidden md:block" />
        and delivered inside 24 hours.
      </p>

      {/* Main Pricing Card */}
      <div className="bg-[#050505] border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative text-left">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 mb-8">
          {features.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-4 border-b border-white/5 last:border-b-0 md:last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] flex items-center justify-center shrink-0">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="black"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <span className="text-[13px] text-white/80">{item}</span>
              </div>
              <span className="text-[9px] font-bold text-yellow-500 uppercase tracking-widest ml-4 shrink-0">
                Included
              </span>
            </div>
          ))}
        </div>

        {/* Unfair Advantage Box */}
        <div className="border border-white/10 rounded-xl p-6 bg-[#0a0a0a] flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] flex items-center justify-center shrink-0 opacity-80">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="black"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
                Unfair Advantage
              </span>
              <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">
                Included With Your Purchase
              </span>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">
              1-on-1 Live Chat Support From Our Team
            </h4>
            <p className="text-[13px] text-white/50 leading-relaxed">
              Real humans, not just AI. Get unstuck fast with direct help from
              our team. We typically reply within 12 hours.
            </p>
          </div>
        </div>

        {/* Pricing Summary Container */}
        <div className="border border-white/10 rounded-2xl p-8 md:p-12 bg-[#080808] text-center flex flex-col items-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2">
            Total Value Of Everything Above
          </p>
          <div className="relative inline-block mb-8">
            <span className="text-4xl md:text-5xl font-black text-white">
              $13,455
            </span>
            <div className="absolute top-1/2 left-[-10%] right-[-10%] h-[3px] bg-yellow-500 -translate-y-1/2 rotate-[-2deg]"></div>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">
            Usual Price
          </p>
          <div className="text-2xl md:text-3xl font-black text-red-600 line-through decoration-red-600 decoration-4 mb-8">
            $97
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500 mb-2">
            Today&apos;s Exclusive Price
          </p>
          <div className="flex items-baseline justify-center gap-2 mb-8">
            <span className="text-6xl md:text-8xl font-black tracking-tighter text-yellow-500">
              $27
            </span>
            <span className="text-sm font-bold text-white/50 lowercase">
              one-time
            </span>
          </div>

          <CTAButton
            onClick={() =>
              document
                .getElementById("hero-lead-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="w-full max-w-[500px] mb-6"
          />

          <img
            src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5035f762745222a0f1a9.png"
            alt="24 Hour Delivery Guarantee - If your custom AI influencer isn't delivered within 24 hours, you get lifetime priority support + 10 free AI credits"
            className="h-28 w-auto mb-8"
          />

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-[11px] text-white/30 font-medium">
            <span>Instant Access</span>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/20"></span>
            <span>One-Time Payment</span>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/20"></span>
            <span>Lifetime Updates</span>
          </div>
        </div>
      </div>
    </section>
  );
};
