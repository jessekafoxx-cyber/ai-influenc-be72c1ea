import React, { useEffect } from "react";

const examples = [
  { title: "Green Screen Example", wistiaId: "xs74s5oy3c" },
  { title: "Hook + Demo", wistiaId: "lajn8l8c6l" },
  { title: "Speaking Gig Example V2", wistiaId: "xygpn5cibn" },
  { title: "Podcast Example", wistiaId: "70r6bszt0q" },
  { title: "Mark Podc Example", wistiaId: "ok6n9rkz9k" },
  { title: "Highly Edited Talking Head", wistiaId: "y2qn4aj1ml" },
];

export const LiveExamples = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://fast.wistia.net/assets/external/E-v1.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Live Examples
          </p>
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            LIVE EXAMPLES OF{" "}
            <span className="text-yellow-500">AI INFLUENCER VIDEOS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real videos generated inside the AI Influencer Portfolio system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {examples.map((example, idx) => (
            <div key={idx} className="group">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center mb-2">
                {example.title}
              </p>
              <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[9/16]">
                <iframe
                  src={`https://fast.wistia.net/embed/iframe/${example.wistiaId}?videoFoam=true`}
                  title={`${example.title} Video`}
                  allow="autoplay; fullscreen"
                  allowTransparency={true}
                  frameBorder="0"
                  scrolling="no"
                  className="w-full h-full wistia_embed"
                  name="wistia_embed"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <a
            href="#hero-lead-form"
            className="inline-flex flex-col items-center justify-center w-full sm:w-auto px-8 h-16 text-lg font-black bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] text-white"
          >
            GET INSTANT LIFETIME ACCESS
            <span className="block text-[10px] font-normal opacity-80 -mt-1 tracking-normal">
              $27 ONCE. LOGIN EMAILED IN 60 SECONDS. 180-DAY GUARANTEE.
            </span>
          </a>
          <img
            src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5035f762745222a0f1a9.png"
            alt="24 Hour Delivery Guarantee"
            className="h-28 mt-6"
          />
        </div>
      </div>
    </section>
  );
};
