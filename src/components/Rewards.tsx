import React from "react";
import { CTAButton } from "./CTAButton";
const rewards = [
  {
    amount: "$1,000",
    title: "Starter Club",
    desc: "We send you an exclusive gift pack in the post",
    icon: "🎁",
  },
  {
    amount: "$10,000",
    title: "Momentum Builder",
    desc: "Exclusive merch drop + shoutout on our socials",
    icon: "🔥",
  },
  {
    amount: "$100,000",
    title: "Six-Figure Club",
    desc: "1-on-1 private coaching call with Founder",
    icon: "📞",
  },
  {
    amount: "$1,000,000",
    title: "Millionaire's Circle",
    desc: "Custom trophy presented to you at our next Mastermind event",
    icon: "🏆",
  },
  {
    amount: "$10,000,000",
    title: "Empire Builder",
    desc: "Engraved plaque + permanent spot on our Wall of Legends + lifetime VIP Mastermind access",
    icon: "👑",
  },
  {
    amount: "$25,000,000",
    title: "Legend Status",
    desc: "Founder personally flies out to you and spends a full day building your next move together",
    icon: "✈️",
  },
];

export const Rewards = () => {
  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            Unlock Real Rewards
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            HIT MILESTONES. <span className="text-yellow-500">WIN PRIZES.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our digital entrepreneurs track their revenue inside the portal.
            When you hit a milestone, you unlock exclusive rewards that get
            bigger as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {rewards.map((reward, idx) => (
            <div
              key={idx}
              className="bg-card border border-white/10 rounded-2xl p-8 text-center hover:border-yellow-500/30 transition-colors flex flex-col h-full"
            >
              <div className="text-4xl mb-4">{reward.icon}</div>
              <h3 className="text-3xl font-black text-yellow-500 mb-2">
                {reward.amount}
              </h3>
              <p className="font-bold mb-4">{reward.title}</p>
              <p className="text-sm text-muted-foreground mt-auto">
                {reward.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-8">
            Every milestone is tracked automatically inside your portal. No
            catches - just results.
          </p>
          <CTAButton
            onClick={() =>
              document
                .getElementById("hero-lead-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="w-full sm:w-auto max-w-xl mx-auto"
          />
        </div>
      </div>
    </section>
  );
};
