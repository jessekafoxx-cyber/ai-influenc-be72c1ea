import React from "react";

const bonuses = [
  {
    num: "01",
    title: "The Winning Offer Finder Prompt Pack",
    desc: "The exact ClickBank vetting criteria (gravity, 50%+ commission, pain-driven niches) plus copy-paste Claude prompts that shortlist 10 winning offers for you.",
    value: "$297",
  },
  {
    num: "02",
    title: "Audience Research & Avatar Deep-Dive Engine",
    desc: "The research prompt that builds the customer research doc every later prompt feeds off — pains, objections, language, hooks — so your content converts instead of just getting views.",
    value: "$297",
  },
  {
    num: "03",
    title: "Done-For-You Bridge Page Template + Rewrite Prompt",
    desc: "The proven one-screen bridge page (headline, trust line, one big button) as an installable template, plus the Claude prompt that rewrites every word for your offer in one paste.",
    value: "$397",
  },
  {
    num: "04",
    title: "Hyper-Realistic AI Influencer Build Kit",
    desc: "The full character sheet + Higgsfield MCP setup and the Soul-training prompt sequence that locks in one persistent, photorealistic face you can reuse in every image and video forever.",
    value: "$497",
  },
  {
    num: "05",
    title: "Podcast Clip Prompt Pack & Studio Settings",
    desc: "The high-authority podcast-clip script prompt (shocking hook → personal story → education → CTA), the character-swap studio setup, and the exact voice settings for a natural 55-year-old delivery.",
    value: "$397",
  },
  {
    num: "06",
    title: "Selfie Yapping Video Prompt Pack",
    desc: "The 9:16 selfie-style generation prompt and script formula for the raw, talking-to-camera clips that blend straight into the feed — plus the caption workflow.",
    value: "$197",
  },
  {
    num: "07",
    title: "Claymotion Master Prompt (One-Paste Video Machine)",
    desc: "One master prompt that writes the storyboard, generates all 8-10 scenes, animates them, stitches the final cut and adds the narrator voiceover — plus the step-by-step manual version for full control.",
    value: "$397",
  },
  {
    num: "08",
    title: "Vintage Authority Clip Master Prompt",
    desc: 'The old-school "retired nurse" style master prompt that borrows instant trust and authority — 7 scripts, 16:9 generation, stitched output, ready to caption and post.',
    value: "$397",
  },
];

export const Bonuses = () => {
  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Wait, There&apos;s More
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            PLUS 8 BONUSES STACKED ON TOP,{" "}
            <span className="text-yellow-500">FREE</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every bonus below is built into the portal the moment you sign up.
            Not a teaser, not a separate purchase, not an upsell.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {bonuses.map((bonus, idx) => (
            <div
              key={idx}
              className="bg-card border border-white/10 rounded-2xl p-6 flex flex-col h-full hover:border-yellow-500/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-yellow-500">
                  Bonus {bonus.num}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded">
                  Free
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">{bonus.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 flex-grow">
                {bonus.desc}
              </p>
              <div className="flex justify-between items-center pt-4 border-t border-white/10 mt-auto">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">
                  Value
                </span>
                <span className="font-bold line-through opacity-50">
                  {bonus.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center bg-card border border-white/10 rounded-2xl p-8 max-w-3xl mx-auto">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">
              Total Bonus Stack Value
            </p>
            <p className="text-4xl font-black line-through opacity-50">
              $2,876
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm font-bold uppercase tracking-widest text-yellow-500 mb-1">
              Yours Today
            </p>
            <p className="text-4xl font-black text-yellow-500">
              Free, Free, Free
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
