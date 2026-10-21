import React, { useState, useEffect } from "react";
import {
  Mail,
  Volume2,
  Play,
  Settings,
  Maximize,
  Subtitles,
  Key,
  Sliders,
  Rocket,
  BarChart3,
  Check,
  Crown,
  Shield,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ChevronDown,
  CreditCard,
  Clock,
  MessageSquare,
} from "lucide-react";

const DfyAds = () => {
  const [pricingTab, setPricingTab] = useState<"ONE-TIME" | "MONTHLY">(
    "ONE-TIME",
  );
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://fast.wistia.net/assets/external/E-v1.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500/30">
      {/* Navigation */}
      <div className="max-w-[1400px] mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex-shrink-0">
          <img
            src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5b8e2b48e84b4fd3fe43.png"
            alt="AI Influencer Portfolio"
            className="h-12 md:h-14 object-contain"
          />
        </div>

        <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-5 py-2 text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#BF953F] animate-pulse"></span>
            <span className="text-[#BF953F] tracking-widest">LIVE</span>
          </div>
          <span className="text-white/30">|</span>
          <span className="text-white tracking-widest">
            ONLY{" "}
            <span className="line-through text-white/50 decoration-white/50">
              30
            </span>{" "}
            <span className="text-[#BF953F]">2</span> SPOTS LEFT
          </span>
        </div>

        <div className="flex items-center gap-4 text-right">
          <div className="hidden sm:block">
            <div className="text-[9px] text-white/50 uppercase tracking-[0.2em] mb-0.5">
              Got Questions?
            </div>
            <div className="text-sm font-bold tracking-wide">
              hello@yourdomain.com
            </div>
          </div>
          <a
            href="mailto:hello@yourdomain.com"
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FDEB71] to-[#F8D800] flex items-center justify-center text-black shadow-[0_0_15px_rgba(248,216,0,0.3)] hover:scale-105 transition-transform"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-[1000px] mx-auto px-4 pt-12 pb-16 text-center">
        <h1 className="text-[2.5rem] md:text-5xl lg:text-[3.5rem] font-black mb-8 uppercase tracking-tight font-headline leading-[1.1]">
          WE SPEND <span className="text-yellow-500">$15K/DAY</span> PROFITABLY
          ON META ADS. WE WILL CREATE & EDIT{" "}
          <span className="text-yellow-500">300+ ADS</span> A MONTH{" "}
          <span className="text-yellow-500">100% DONE FOR YOU</span>
        </h1>
        <p className="text-white/70 max-w-4xl mx-auto text-lg md:text-[19px] leading-relaxed font-light">
          Our team comes up with the ad concepts and produces scroll-stopping
          static ads for your offer - hook-driven ads, humour ads, meme ads and
          more. We email you a Google Drive link with everything ready to launch
          within 48 hours.
        </p>
      </div>

      {/* Video Player */}
      <div className="max-w-[900px] mx-auto px-4 pb-24">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.05)]">
          <iframe
            src="https://fast.wistia.net/embed/iframe/i3d0sjnp00"
            title="dfy monthly ads (Female Voice) Video"
            allow="autoplay; fullscreen"
            allowTransparency={true}
            frameBorder="0"
            scrolling="no"
            className="w-full h-full wistia_embed"
            name="wistia_embed"
          />
        </div>
      </div>

      {/* Social Proof & Press Section */}
      <div className="max-w-[1000px] mx-auto px-4 pb-24 text-center">
        {/* GET STARTED NOW Button */}
        <div className="flex justify-center mb-12">
          <button className="px-10 py-4 bg-gradient-to-r from-[#2a0740] via-[#7b188c] to-[#a01ca0] hover:from-[#350a50] hover:to-[#be22be] text-white font-bold text-lg rounded-full shadow-[0_0_30px_rgba(158,32,158,0.5)] transition-all hover:scale-105 flex items-center gap-3 tracking-wider uppercase border border-purple-500/40">
            <Key className="w-5 h-5" />
            <span>GET STARTED NOW</span>
          </button>
        </div>

        {/* 34,000+ STUDENTS FROM 86 COUNTRIES */}
        <div className="mb-6">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-white/90">
            34,000+ STUDENTS FROM 86 COUNTRIES
          </p>
        </div>

        {/* Scrolling Flag Marquee */}
        <div className="w-full overflow-hidden py-3 mb-16 flex whitespace-nowrap relative">
          <div className="animate-marquee flex items-center gap-6 min-w-max text-2xl md:text-3xl">
            {[...Array(3)]
              .flatMap(() => [
                "🇩🇰",
                "🇨🇭",
                "🇪🇸",
                "🇮🇹",
                "🇧🇪",
                "🇦🇹",
                "🇫🇮",
                "🇵🇹",
                "🇵🇱",
                "🇺🇸",
                "🇬🇧",
                "🇨🇦",
                "🇩🇪",
                "🇫🇷",
                "🇦🇺",
                "🇳🇱",
                "🇸🇪",
                "🇳🇴",
                "🇮🇪",
                "🇳🇿",
                "🇯🇵",
                "🇸🇬",
                "🇧🇷",
                "🇲🇽",
                "🇿🇦",
                "🇦🇪",
                "🇮🇳",
                "🇬🇷",
                "🇨🇭",
                "🇩🇰",
                "🇪🇸",
                "🇮🇹",
                "🇧🇪",
                "🇦🇹",
                "🇫🇮",
                "🇵🇹",
                "🇵🇱",
                "🇺🇸",
                "🇬🇧",
                "🇨🇦",
                "🇩🇪",
                "🇫🇷",
                "🇦🇺",
                "🇳🇱",
                "🇸🇪",
                "🇳🇴",
                "🇮🇪",
                "🇳🇿",
              ])
              .map((flag, index) => (
                <span
                  key={index}
                  className="inline-block transform hover:scale-125 transition-transform duration-200 drop-shadow-md cursor-default select-none"
                >
                  {flag}
                </span>
              ))}
          </div>
        </div>

        {/* AS SEEN IN THE PRESS */}
        <div className="mb-8">
          <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-white/40">
            AS SEEN IN THE PRESS
          </p>
        </div>

        {/* Press Logos Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          <span className="font-serif font-extrabold text-2xl md:text-3xl tracking-tight text-white/90">
            Forbes
          </span>

          <div className="text-left font-serif font-black leading-tight tracking-tighter">
            <div className="text-lg md:text-xl text-white/90 uppercase border-b border-white/30 pb-0.5">
              DAILY
            </div>
            <div className="text-sm md:text-base text-white/80 uppercase">
              EXPRESS
            </div>
          </div>

          <div className="flex items-center gap-2 font-serif font-bold text-lg md:text-xl text-white/90">
            <span className="inline-block w-3 h-3 rounded-full border-2 border-white"></span>
            <span>INDEPENDENT</span>
          </div>

          <span className="font-serif italic font-bold text-xl md:text-2xl text-white/90">
            Entrepreneur
            <span className="not-italic text-[9px] block uppercase tracking-widest text-center">
              Magazine
            </span>
          </span>

          <div className="font-sans font-black text-sm md:text-base tracking-widest text-white/90 text-left leading-none">
            <div>BUSINESS</div>
            <div className="text-xs text-white/70">INSIDER</div>
          </div>

          <span className="font-sans font-black text-2xl md:text-3xl tracking-tight text-white/90">
            yahoo!{" "}
            <span className="font-light text-xs block text-right tracking-widest text-white/60">
              finance
            </span>
          </span>

          <span className="font-sans font-black text-2xl md:text-3xl tracking-widest text-white/90">
            METRO
          </span>

          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
              2025
            </div>
            <span className="font-mono text-xs font-extrabold tracking-wider text-white">
              HighLevel{" "}
              <span className="text-[9px] block font-normal text-white/60 -mt-1">
                summit
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* THE ADS WE MAKE FOR YOU Section */}
      <div className="max-w-[1200px] mx-auto px-4 pb-32">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#BF953F] mb-3 font-mono">
            LIVE AD EXAMPLES
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-headline mb-4">
            THE ADS WE MAKE FOR YOU.
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
            The exact kind of scroll-stopping ads our team creates and edits for
            you - ready to run the moment they land in your inbox.
          </p>
        </div>

        {/* Ad Gallery Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[
            "https://vibe.filesafe.space/1786102580501033067/attachments/9c1d56ce-5be8-4a65-8920-b09b4f07fe12.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/cc253549-eae8-4a98-ba7e-a933c59c05df.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/1158eef2-ef9f-45d8-9d84-545316b7ec1c.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/4f8c3ff8-c6f5-43ad-9898-050d78977f31.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/4695cf47-8521-43e0-8c9a-58b28446754d.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/41170d9b-5fb4-46c7-b4d9-f7027d065243.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/e6b3ae00-a3bc-4c1f-a881-8748d5ffc5a7.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/7f05497d-cfcb-4ee0-bd3e-08b39508aab6.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/76faeaf4-e7c1-42d7-95a1-7705e2790421.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/78399026-1cfd-45bf-8eb7-2aa3f2cfe138.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/f6ca90a2-61b3-4776-9e67-82e130193087.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/0486a61e-56ac-4df7-a13d-4a28c4aba407.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/a471588f-8e55-4694-8f94-8fbee0ade204.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/ba7d4c08-b7af-4bce-8ea8-026124ad7ad8.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/ff45f22d-aea0-4fe7-8e2a-099efd924c85.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/20360a0d-b90d-44e8-a9e5-6a0c26d49003.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/9c210e9e-064e-4916-b6a7-4be1eecd6914.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/506cf475-b24a-4672-b18f-39d80fff5237.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/92c9c7c4-89f4-4a14-97cd-e7aeffb6554e.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/852092da-fd35-4203-8dc3-b621906132fe.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/4d987f75-2159-47f2-8449-248bb93b0ade.png",
            "https://vibe.filesafe.space/1786102580501033067/attachments/0a61e436-c9a4-45a6-baf0-b0a0e90bb5d1.jpg",
            "https://vibe.filesafe.space/1786102580501033067/attachments/5828a369-2460-49d6-b58a-15042c826a22.jpg",
          ].map((src, index) => (
            <div
              key={index}
              className="break-inside-avoid bg-[#0c0c0c] border border-white/10 rounded-xl overflow-hidden shadow-xl transition-all hover:border-white/20 hover:scale-[1.01]"
            >
              <img
                src={src}
                alt={`Ad Example ${index + 1}`}
                className="w-full h-auto object-cover block"
              />
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS Section (60px space from above) */}
      <div className="pt-[60px] max-w-[1200px] mx-auto px-4 pb-32">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#BF953F] mb-3 font-mono">
            HOW IT WORKS
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight font-headline mb-4">
            FROM ORDER TO RUNNING IN 48 HOURS.
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base font-light leading-relaxed">
            The moment you order, our team gets to work. Here is exactly what
            happens, step by step.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-[1000px] mx-auto">
          {/* Glowing Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#BF953F]/20 via-[#BF953F] to-[#BF953F]/20 shadow-[0_0_15px_rgba(191,149,63,0.5)]"></div>

          <div className="space-y-16 md:space-y-24 relative">
            {/* Step 1 - Left */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              {/* Card - Left on desktop */}
              <div className="w-full md:w-[44%] order-2 md:order-1 transition-all duration-500 hover:translate-y-[-2px]">
                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-2xl hover:border-[#BF953F]/40 hover:shadow-[0_0_30px_rgba(191,149,63,0.15)] transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#2a1f05] border border-[#BF953F]/50 text-[#FCF6BA] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      STEP 1
                    </span>
                    <span className="text-white/40 text-xs font-mono font-medium tracking-widest">
                      STEP 01
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase font-headline tracking-tight mb-3 text-white">
                    PICK YOUR PLAN & ORDER
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    Choose the volume that fits you and check out securely with
                    Stripe. That is the only thing you have to do.
                  </p>
                </div>
              </div>

              {/* Node - Center */}
              <div className="w-12 h-12 rounded-full bg-[#0d0d0d] border border-[#BF953F] text-[#BF953F] flex items-center justify-center z-10 my-4 md:my-0 shadow-[0_0_20px_rgba(191,149,63,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(191,149,63,0.7)] transition-all duration-300 order-1 md:order-2">
                <Key className="w-5 h-5" />
              </div>

              {/* Empty Spacer - Right on desktop */}
              <div className="w-full md:w-[44%] order-3 hidden md:block"></div>
            </div>

            {/* Step 2 - Right */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              {/* Empty Spacer - Left on desktop */}
              <div className="w-full md:w-[44%] hidden md:block"></div>

              {/* Node - Center */}
              <div className="w-12 h-12 rounded-full bg-[#0d0d0d] border border-[#BF953F] text-[#BF953F] flex items-center justify-center z-10 my-4 md:my-0 shadow-[0_0_20px_rgba(191,149,63,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(191,149,63,0.7)] transition-all duration-300">
                <Sliders className="w-5 h-5" />
              </div>

              {/* Card - Right on desktop */}
              <div className="w-full md:w-[44%] transition-all duration-500 hover:translate-y-[-2px]">
                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-2xl hover:border-[#BF953F]/40 hover:shadow-[0_0_30px_rgba(191,149,63,0.15)] transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#2a1f05] border border-[#BF953F]/50 text-[#FCF6BA] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      STEP 2
                    </span>
                    <span className="text-white/40 text-xs font-mono font-medium tracking-widest">
                      STEP 02
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase font-headline tracking-tight mb-3 text-white">
                    WE CREATE & PRODUCE
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    Our team creates concepts and ads for you - all 100% unique
                    static ads ready to run.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 - Left */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              {/* Card - Left on desktop */}
              <div className="w-full md:w-[44%] order-2 md:order-1 transition-all duration-500 hover:translate-y-[-2px]">
                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-2xl hover:border-[#BF953F]/40 hover:shadow-[0_0_30px_rgba(191,149,63,0.15)] transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#2a1f05] border border-[#BF953F]/50 text-[#FCF6BA] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      WITHIN 48 HOURS
                    </span>
                    <span className="text-white/40 text-xs font-mono font-medium tracking-widest">
                      STEP 03
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase font-headline tracking-tight mb-3 text-white">
                    DELIVERED TO YOUR INBOX
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    We email you a Google Drive link with your finished,
                    ready-to-run ads within 48 hours of ordering.
                  </p>
                </div>
              </div>

              {/* Node - Center */}
              <div className="w-12 h-12 rounded-full bg-[#0d0d0d] border border-[#BF953F] text-[#BF953F] flex items-center justify-center z-10 my-4 md:my-0 shadow-[0_0_20px_rgba(191,149,63,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(191,149,63,0.7)] transition-all duration-300 order-1 md:order-2">
                <Rocket className="w-5 h-5" />
              </div>

              {/* Empty Spacer - Right on desktop */}
              <div className="w-full md:w-[44%] order-3 hidden md:block"></div>
            </div>

            {/* Step 4 - Right */}
            <div className="relative flex flex-col md:flex-row items-center justify-between group">
              {/* Empty Spacer - Left on desktop */}
              <div className="w-full md:w-[44%] hidden md:block"></div>

              {/* Node - Center */}
              <div className="w-12 h-12 rounded-full bg-[#0d0d0d] border border-[#BF953F] text-[#BF953F] flex items-center justify-center z-10 my-4 md:my-0 shadow-[0_0_20px_rgba(191,149,63,0.4)] group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(191,149,63,0.7)] transition-all duration-300">
                <BarChart3 className="w-5 h-5" />
              </div>

              {/* Card - Right on desktop */}
              <div className="w-full md:w-[44%] transition-all duration-500 hover:translate-y-[-2px]">
                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-2xl hover:border-[#BF953F]/40 hover:shadow-[0_0_30px_rgba(191,149,63,0.15)] transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[#2a1f05] border border-[#BF953F]/50 text-[#FCF6BA] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      STEP 4
                    </span>
                    <span className="text-white/40 text-xs font-mono font-medium tracking-widest">
                      STEP 04
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black uppercase font-headline tracking-tight mb-3 text-white">
                    YOU RUN & GROW
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    Download your ads, launch them across your accounts and ad
                    platforms, and start driving reach and sales.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Call To Action */}
          <div className="mt-20 flex flex-col items-center text-center">
            <button className="px-10 py-4 bg-gradient-to-r from-[#2a0740] via-[#7b188c] to-[#a01ca0] hover:from-[#350a50] hover:to-[#be22be] text-white font-bold text-lg rounded-full shadow-[0_0_35px_rgba(158,32,158,0.6)] transition-all hover:scale-105 flex items-center gap-3 tracking-wider uppercase border border-purple-500/40">
              <Key className="w-5 h-5" />
              <span>GET STARTED NOW</span>
            </button>

            <div className="mt-10 mb-4">
              <p className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-white/90">
                34,000+ STUDENTS FROM 86 COUNTRIES
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-2xl">
              {[
                "🇺🇸",
                "🇬🇧",
                "🇨🇦",
                "🇦🇺",
                "🇩🇪",
                "🇫🇷",
                "🇳🇱",
                "🇮🇪",
                "🇳🇿",
                "🇸🇪",
                "🇳🇴",
                "🇩🇰",
              ].map((flag, idx) => (
                <span
                  key={idx}
                  className="hover:scale-125 transition-transform cursor-default select-none"
                >
                  {flag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AD PLANS Pricing Section */}
      <div className="pt-[60px] max-w-[1320px] mx-auto px-4 pb-32">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/50 mb-3 font-mono">
            AD PLANS
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight font-headline mb-4 text-white">
            PICK THE PLAN THAT FITS YOU.
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base font-light leading-relaxed">
            Choose a one-time batch or an ongoing monthly supply. Either way,
            your finished ads land in your inbox within 48 hours.
          </p>
        </div>

        {/* Toggle Pills */}
        <div className="flex justify-center mb-16">
          <div className="bg-[#111111] border border-white/10 p-1.5 rounded-full flex items-center gap-1">
            <button
              onClick={() => setPricingTab("ONE-TIME")}
              className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all uppercase ${
                pricingTab === "ONE-TIME"
                  ? "bg-white text-black shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              ONE-TIME
            </button>
            <button
              onClick={() => setPricingTab("MONTHLY")}
              className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider transition-all uppercase flex items-center gap-2 ${
                pricingTab === "MONTHLY"
                  ? "bg-white text-black shadow-md"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span>MONTHLY</span>
              <span className="bg-[#103a1d] text-[#52e881] text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-[#22c55e]/30">
                BEST VALUE
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* BRONZE PLAN */}
          <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-7 flex flex-col justify-between relative hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Key className="w-3.5 h-3.5 text-[#BF953F]" />
                <span>BRONZE</span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl md:text-5xl font-black font-headline text-white">
                  {pricingTab === "ONE-TIME" ? "$297" : "$247"}
                </span>
                <span className="text-xs text-white/50 font-light">
                  {pricingTab === "ONE-TIME" ? "one-time" : "/mo"}
                </span>
              </div>
              <div className="text-[11px] text-white/40 mb-6 font-light">
                {pricingTab === "ONE-TIME"
                  ? "One-time payment - delivered in 48 hours"
                  : "Billed monthly - cancel anytime"}
              </div>

              <div className="border-t border-b border-white/10 py-3.5 mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#BF953F]" />
                <span className="text-sm font-bold text-white">
                  30 static ads a month
                </span>
              </div>

              <ul className="space-y-3.5 text-xs text-white/70 font-light mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We come up with every ad concept for you</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We create and edit every static ad</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Delivered within 48 hours via a Google Drive link</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Hook-driven, humour and meme static ads</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>You just run it, scale your reach and make sales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>100% done for you - no experience needed</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group">
              <span>GET STARTED NOW</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* SILVER PLAN */}
          <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-7 flex flex-col justify-between relative hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Shield className="w-3.5 h-3.5 text-[#BF953F]" />
                <span>SILVER</span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl md:text-5xl font-black font-headline text-white">
                  {pricingTab === "ONE-TIME" ? "$697" : "$497"}
                </span>
                <span className="text-xs text-white/50 font-light">
                  {pricingTab === "ONE-TIME" ? "one-time" : "/mo"}
                </span>
              </div>
              <div className="text-[11px] text-white/40 mb-6 font-light">
                {pricingTab === "ONE-TIME"
                  ? "One-time payment - delivered in 48 hours"
                  : "Billed monthly - cancel anytime"}
              </div>

              <div className="border-t border-b border-white/10 py-3.5 mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#BF953F]" />
                <span className="text-sm font-bold text-white">
                  90 static ads a month
                </span>
              </div>

              <ul className="space-y-3.5 text-xs text-white/70 font-light mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We come up with every ad concept for you</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We create and edit every static ad</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Delivered within 48 hours via a Google Drive link</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Hook-driven, humour and meme static ads</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>You just run it, scale your reach and make sales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>100% done for you - no experience needed</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group">
              <span>GET STARTED NOW</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* GOLD PLAN - MOST POPULAR */}
          <div className="bg-[#0e0914] border-2 border-[#BF953F] rounded-2xl p-7 flex flex-col justify-between relative shadow-[0_0_40px_rgba(191,149,63,0.15)] transform md:-translate-y-2 transition-all">
            {/* MOST POPULAR Pill */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-wider shadow-lg">
              MOST POPULAR
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#BF953F] text-xs font-bold uppercase tracking-widest mb-4 font-mono mt-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#BF953F]" />
                <span>GOLD</span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl md:text-5xl font-black font-headline text-white">
                  {pricingTab === "ONE-TIME" ? "$997" : "$797"}
                </span>
                <span className="text-xs text-white/50 font-light">
                  {pricingTab === "ONE-TIME" ? "one-time" : "/mo"}
                </span>
              </div>
              <div className="text-[11px] text-white/40 mb-6 font-light">
                {pricingTab === "ONE-TIME"
                  ? "One-time payment - delivered in 48 hours"
                  : "Billed monthly - cancel anytime"}
              </div>

              <div className="border-t border-b border-[#BF953F]/30 py-3.5 mb-6 flex items-center gap-2 bg-[#BF953F]/5 rounded-lg px-2">
                <Sparkles className="w-4 h-4 text-[#BF953F]" />
                <span className="text-sm font-bold text-white">
                  150 static ads a month
                </span>
              </div>

              <ul className="space-y-3.5 text-xs text-white/80 font-light mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We come up with every ad concept for you</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We create and edit every static ad</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Delivered within 48 hours via a Google Drive link</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Hook-driven, humour and meme static ads</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>You just run it, scale your reach and make sales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>100% done for you - no experience needed</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3.5 bg-gradient-to-r from-[#2a0740] via-[#7b188c] to-[#a01ca0] hover:from-[#350a50] hover:to-[#be22be] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_20px_rgba(158,32,158,0.5)] flex items-center justify-center gap-2 border border-purple-500/40 group">
              <span>GET STARTED NOW</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* DIAMOND PLAN */}
          <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-7 flex flex-col justify-between relative hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-4 font-mono">
                <Crown className="w-3.5 h-3.5 text-[#BF953F]" />
                <span>DIAMOND</span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl md:text-5xl font-black font-headline text-white">
                  {pricingTab === "ONE-TIME" ? "$1,497" : "$1,297"}
                </span>
                <span className="text-xs text-white/50 font-light">
                  {pricingTab === "ONE-TIME" ? "one-time" : "/mo"}
                </span>
              </div>
              <div className="text-[11px] text-white/40 mb-6 font-light">
                {pricingTab === "ONE-TIME"
                  ? "One-time payment - delivered in 48 hours"
                  : "Billed monthly - cancel anytime"}
              </div>

              <div className="border-t border-b border-white/10 py-3.5 mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#BF953F]" />
                <span className="text-sm font-bold text-white">
                  300 static ads a month
                </span>
              </div>

              <ul className="space-y-3.5 text-xs text-white/70 font-light mb-8">
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We come up with every ad concept for you</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>We create and edit every static ad</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Delivered within 48 hours via a Google Drive link</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>Hook-driven, humour and meme static ads</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>You just run it, scale your reach and make sales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-[#BF953F] shrink-0 mt-0.5" />
                  <span>100% done for you - no experience needed</span>
                </li>
              </ul>
            </div>

            <button className="w-full py-3.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 group">
              <span>GET STARTED NOW</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Footer note under pricing */}
        <div className="mt-16 text-center max-w-lg mx-auto">
          <p className="text-xs text-white/40 mb-1 font-light">
            Don't have accounts to run ads on yet or not sure how?
          </p>
          <p className="text-xs text-[#BF953F] font-medium leading-relaxed">
            See how to set up accounts, Founder's personal account provider and
            private training below.
          </p>
        </div>
      </div>

      {/* QUESTIONS, ANSWERED (FAQ Section) */}
      <div className="pt-8 max-w-[800px] mx-auto px-4 pb-32">
        <div className="text-center mb-10">
          <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-[#BF953F] mb-3 font-mono">
            FAQS
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-headline text-white">
            QUESTIONS, ANSWERED.
          </h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "What exactly do I get?",
              a: "A done-for-you static ads service. Our team comes up with the concepts, creates and edits your static ad creatives for you - mainly hook-driven static ads, humour ads and meme-style ads, plus other proven static ad formats. You pick how much you want, we make it, and you simply run it. No design, no editing, no experience needed.",
            },
            {
              q: "How are the ads delivered?",
              a: "Everything is delivered straight to your inbox. Within 48 hours of your order we send you an email with a Google Drive link containing your finished, ready-to-run ads. Download them, launch them, and you are done.",
            },
            {
              q: "How fast will I get my ads?",
              a: "Fast. Your ads are delivered within 48 hours of placing your order. No long waits and no back-and-forth - you order, we create, and they land in your inbox ready to go.",
            },
            {
              q: "What kind of ads do you make?",
              a: "Static (image-based) ads - mainly hook-driven static ads, humour ads and meme-style ads, the exact formats converting right now across our own campaigns, along with other proven static ad styles. Every ad is concepted, created and edited by our team so it is ready to run the moment you receive it.",
            },
            {
              q: "Do I actually have to do anything?",
              a: "Almost nothing. You do not concept, design or edit a single thing. We produce all of the static ads and send them to you. The only thing left for you to do is launch them across your accounts and ad platforms and let them run.",
            },
            {
              q: "How many ads do I get?",
              a: "It depends on your plan. Bronze is 1 static ad a day (30 a month), Silver is 3 a day (90 a month), Gold is 5 a day (150 a month) and Diamond is 10 a day (300 a month). Pick the volume that fits how fast you want to scale.",
            },
            {
              q: "What is the difference between one-time and monthly?",
              a: "A one-time pack is a single batch of ads you pay for once - perfect for trying it out or topping up. A monthly plan delivers fresh ads every month at a lower price, so you always have new creatives running without having to reorder.",
            },
            {
              q: "Do I need my own accounts to run ads on?",
              a: "Yes - you run the ads on your own social accounts and ad platforms. If you do not have accounts ready, we show you exactly how to get set up, including the providers we use to buy accounts and how to add several accounts for a small one-time setup fee using our blueprint.",
            },
            {
              q: "Do I need any experience?",
              a: "None at all. You do not need to be technical, you do not need an audience, and you do not need to know how to edit. We handle the hard part - you just run what we send you.",
            },
            {
              q: "How does billing work?",
              a: "Everything is billed securely through Stripe. One-time packs are a single payment. Monthly plans bill automatically each month and you can manage or cancel whenever you need to. You will always see exactly what you are paying before you confirm.",
            },
            {
              q: "Can I order more or upgrade later?",
              a: "Yes. Most people start with one plan and scale up as they see what consistent ads do. You can order additional packs or move up to a higher volume plan at any time.",
            },
            {
              q: "What if I have questions before I buy?",
              a: "Use the chat bubble on this page or email us at hello@room30.ai and we will walk you through the plans, the ads and exactly how it all works. No pressure, just answers.",
            },
          ].map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#0b0b0b] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none group"
              >
                <span className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-white/40 transition-transform duration-300 shrink-0 ml-4 ${
                    openFaq === idx ? "rotate-180 text-[#BF953F]" : ""
                  }`}
                />
              </button>

              {openFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-xs text-white/60 font-light leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* FINAL CTA SECTION */}
      <div className="pt-16 pb-24 max-w-[1000px] mx-auto px-4 text-center relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Pill */}
        <div className="inline-flex items-center gap-2 bg-[#121212] border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#BF953F] animate-pulse"></span>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white/90 uppercase font-mono">
            NEW LAUNCH PRICING ENDS SOON
          </span>
        </div>

        {/* Headlines */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight font-headline leading-[1.05] mb-2 text-white">
          STOP GUESSING.
        </h2>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight font-headline leading-[1.05] mb-2 text-yellow-500">
          LET US DO IT.
        </h2>
        <h3 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight font-headline leading-[1.1] mb-8 text-white">
          DELIVERED IN 48 HOURS.
        </h3>

        {/* Paragraph */}
        <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base font-light leading-relaxed mb-10">
          Pick your plan and check out securely. Our team creates all your ads
          and emails you a Google Drive link within 48 hours. No experience
          needed - just download it and run it.
        </p>

        {/* Glowing Button */}
        <div className="flex justify-center mb-10">
          <button className="px-10 py-4 bg-gradient-to-r from-[#2a0740] via-[#7b188c] to-[#a01ca0] hover:from-[#350a50] hover:to-[#be22be] text-white font-bold text-base md:text-lg rounded-full shadow-[0_0_40px_rgba(158,32,158,0.7)] transition-all hover:scale-105 flex items-center gap-3 tracking-wider uppercase border border-purple-500/40">
            <Key className="w-5 h-5" />
            <span>GET MY ADS</span>
          </button>
        </div>

        {/* Students text */}
        <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.25em] text-white/80 mb-6">
          34,000+ STUDENTS FROM 86 COUNTRIES
        </p>

        {/* Country flags */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-2xl mb-10">
          {[
            "🇳🇱",
            "🇮🇪",
            "🇦🇺",
            "🇸🇪",
            "🇳🇴",
            "🇩🇰",
            "🇨🇭",
            "🇪🇸",
            "🇮🇹",
            "🇧🇪",
            "🇦🇹",
            "🇫🇮",
            "🇩🇪",
          ].map((flag, idx) => (
            <span
              key={idx}
              className="hover:scale-125 transition-transform cursor-default select-none"
            >
              {flag}
            </span>
          ))}
        </div>

        {/* Guarantees / trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/50 font-light">
          <div className="flex items-center gap-2">
            <CreditCard className="w-3.5 h-3.5 text-[#BF953F]" />
            <span>Secure Stripe checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#BF953F]" />
            <span>Delivered within 48 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5 text-[#BF953F]" />
            <span>Real humans create every ad</span>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#020202] py-16 text-center text-white/40 text-[11px] font-light leading-relaxed">
        <div className="max-w-[1000px] mx-auto px-6">
          {/* Logo */}
          <div className="mb-4 flex justify-center">
            <img
              src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5b8e2b48e84b4fd3fe43.png"
              alt="AI Influencer Portfolio"
              className="h-12 md:h-14 object-contain"
            />
          </div>

          <p className="mb-6 text-white/40 text-xs">
            Cooke Media Ltd · 71-75 Shelton Street, London, WC2H 9JQ, United
            Kingdom
          </p>

          <p className="mb-6 text-white/50 text-xs">
            © 2026 Cooke Media Ltd. By visiting this page, you agree to our{" "}
            <a
              href="#"
              className="underline hover:text-white transition-colors"
            >
              Terms and Conditions
            </a>
            ,{" "}
            <a
              href="#"
              className="underline hover:text-white transition-colors"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="#"
              className="underline hover:text-white transition-colors"
            >
              Refund Policy
            </a>
            .
          </p>

          <p className="mb-6 text-[10px] text-white/30 max-w-2xl mx-auto">
            This site is not a part of the Facebook website or Facebook Inc.
            Additionally, this site is NOT endorsed by Facebook in any way.
            FACEBOOK is a trademark of FACEBOOK, Inc.
          </p>

          <p className="text-[10px] text-white/25 max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white/40">DISCLAIMER:</strong> The sales
            figures stated on this landing page and discussed are our personal
            sales figures and in some cases the sales figures of previous or
            existing clients. Please understand these results are not typical.
            We're not implying you'll duplicate them (or do anything for that
            matter). The average person who buys "how to" information gets
            little to no results. We're using these references for example
            purposes only. Your results will vary and depend on many factors
            including but not limited to your background, experience, and work
            ethic. All business entails risk as well as massive and consistent
            effort and action. If you're not willing to accept that, please DO
            NOT PURCHASE THIS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DfyAds;
