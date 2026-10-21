import React from "react";
import { Megaphone, Clapperboard, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DfyChoice = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-3xl w-full text-center mb-16 mt-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-yellow-500 mb-4">
          Choose Your Service
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tight font-headline">
          What do you want{" "}
          <span className="text-yellow-500">done for you?</span>
        </h1>
        <p className="text-white/50 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Pick the service you want our team to handle. Both are 100% done for
          you and delivered ready to launch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full mb-12">
        {/* Card 1 */}
        <Link
          to="/dfy-ads"
          className="bg-[#070707] border border-white/5 rounded-2xl p-8 md:p-10 flex flex-col items-start hover:border-white/10 transition-all hover:translate-y-[-2px] cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-yellow-500/5 border border-yellow-500/20 flex items-center justify-center mb-8">
            <Megaphone className="text-yellow-500 w-5 h-5" strokeWidth={2} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500 mb-2">
            Done For You
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-4 font-headline">
            DFY Ads
          </h2>
          <p className="text-white/50 text-[15px] mb-12 leading-relaxed">
            Our team creates and edits 300+ scroll-stopping static ads a month
            for your offer - 100% done for you.
          </p>
          <div className="mt-auto flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-white group-hover:text-yellow-500 transition-colors">
            View DFY Ads{" "}
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Card 2 */}
        <Link
          to="/dfy-content"
          className="bg-[#070707] border border-white/5 rounded-2xl p-8 md:p-10 flex flex-col items-start hover:border-white/10 transition-all hover:translate-y-[-2px] cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-xl bg-yellow-500/5 border border-yellow-500/20 flex items-center justify-center mb-8">
            <Clapperboard className="text-yellow-500 w-5 h-5" strokeWidth={2} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500 mb-2">
            Done For You
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight mb-4 font-headline">
            DFY Content
          </h2>
          <p className="text-white/50 text-[15px] mb-12 leading-relaxed">
            Our team produces a month of short-form content for your brand -
            scripted, edited and ready to post.
          </p>
          <div className="mt-auto flex items-center text-[11px] font-bold uppercase tracking-[0.15em] text-white group-hover:text-yellow-500 transition-colors">
            View DFY Content{" "}
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default DfyChoice;
