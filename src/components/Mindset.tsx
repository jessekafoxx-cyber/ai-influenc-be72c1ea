import React from "react";

const mindsets = [
  {
    q: "Is this just another $27 course that upsells me to $10k?",
    a: "No. The $27 gives you the entire operating system, the tools, the masterclass, and the DFY build. There is no $10k upsell.",
  },
  {
    q: "Who actually are you, and why should I trust you with my money?",
    a: "I've been building and scaling these systems for 10 years. My personal portfolio does $57k a day. The proof is all over this page.",
  },
  {
    q: "I already bought a course/mentorship that didn't work. Why would this be different?",
    a: "Because we actually build the business for you. This isn't a course. It's a Done-For-You service wrapped in an operating system.",
  },
  {
    q: "I'm not technical. Am I going to get lost the second I open the portal?",
    a: "No. Our tools are designed to be 1-click. If you can send an email, you can run this business.",
  },
  {
    q: "Aren't there a thousand free YouTube videos that teach this exact thing?",
    a: "YouTube teaches theory. We give you the exact tools, the exact templates, and the exact DFY build that we use to run our own portfolio.",
  },
  {
    q: "What if I buy it, watch it, and still don't make a single sale? Do I get my money back?",
    a: "Yes. 180-day no-questions-asked money-back guarantee. If you don't like it, you get your $27 back.",
  },
];

export const Mindset = () => {
  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Call On The Voices
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            WHAT MOST PEOPLE ARE{" "}
            <span className="text-yellow-500">THINKING RIGHT NOW</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The exact thoughts running through your head right now. I already
            know them. I already answered them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {mindsets.map((m, idx) => (
            <div
              key={idx}
              className="bg-card border border-white/10 rounded-2xl p-6"
            >
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                <span className="text-yellow-500 font-bold">?</span>
              </div>
              <h4 className="font-bold mb-4">{m.q}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {m.a}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">
            The Only Thing Left Is To Start.
          </p>
          <a
            href="#hero-lead-form"
            className="inline-flex flex-col items-center justify-center w-full sm:w-auto px-8 h-16 text-lg font-black bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] text-white"
          >
            LOCK IN MY LIFETIME ACCESS
            <span className="block text-[10px] font-normal opacity-80 -mt-1 tracking-normal">
              $27 ONCE. NO REBILLS. 180-DAY GUARANTEE.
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
