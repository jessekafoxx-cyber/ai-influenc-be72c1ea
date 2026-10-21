import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "$27 fees too cheap for a full AI influencer. What's the catch?",
    a: "There is no catch. We use this as a low-ticket acquisition model to build trust. When you make money, you might want to join our higher-tier mastermind later.",
  },
  {
    q: "I've already tried AI avatars and they looked terrible. How is this different?",
    a: "We don't use the standard off-the-shelf presets. We use a custom workflow combining Higgsfield and HeyGen to create unique, hyper-realistic avatars with consistent faces across all videos.",
  },
  {
    q: "I'm not technical. Can I really run an AI influencer?",
    a: "Yes. We build the entire tech stack for you. You just need to be able to click buttons and post videos to social media.",
  },
  {
    q: "Do I need an audience or an email list to start?",
    a: "No. The AI influencer content is designed to go viral and build an audience from zero on TikTok, Instagram Reels, and YouTube Shorts.",
  },
  {
    q: "How long until I actually see results?",
    a: "Many of our members make their first sale within 24-48 hours. The algorithms can pick up your content immediately if you follow the formats.",
  },
  {
    q: "Will this work in my niche?",
    a: "Yes. The AI influencer model works in almost any niche: wealth, health, relationships, software, ecommerce, etc.",
  },
  {
    q: "How much will I need to spend on top for AI credits and tools?",
    a: "The tools we recommend have free tiers that are enough to start. If you want to scale, expect to spend $30-$50/mo on AI credits.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes, we have a 180-day no-questions-asked money-back guarantee.",
  },
  {
    q: "What do I actually get the moment I pay?",
    a: "You get instant access to the portal, the masterclass, the AI tools, and your onboarding call link. We begin building your influencer immediately.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
            FREQUENTLY ASKED <span className="text-yellow-500">QUESTIONS</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border border-white/10 rounded-xl px-6"
            >
              <AccordionTrigger className="text-left font-bold hover:no-underline hover:text-yellow-500">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
