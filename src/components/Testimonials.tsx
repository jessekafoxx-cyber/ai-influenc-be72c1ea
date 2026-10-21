import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import { CTAButton } from "./CTAButton";

const testimonials = [
  {
    name: "Sarah Jenkins",
    handle: "@sarahj_creates",
    content:
      "I've bought so many courses in the past that just left me with more work to do. This is the first time I actually had everything built FOR me. The AI influencer they delivered is stunning, and the step-by-step knowledge is exactly what I needed to run it. Game changer.",
    avatar: "SJ",
  },
  {
    name: "Marcus T.",
    handle: "@marcus_ecom",
    content: "Incredibly easy process. Highly recommend.",
    avatar: "MT",
  },
  {
    name: "Elena Rodriguez",
    handle: "@elena_digital",
    content:
      "The quality of the done-for-you assets is unmatched. I was skeptical about how realistic the AI influencer would look, but it's flawless. What really surprised me though was the curriculum—it's not just fluff, it's actionable strategies that I could implement immediately.",
    avatar: "ER",
  },
  {
    name: "David Chen",
    handle: "@davidc_marketing",
    content:
      "Finally, something that actually delivers on its promises. I've been burned by 'done-for-you' services before that just hand you a generic template. The team built a custom, highly engaging AI persona and gave me the exact playbook to monetize it. The support is just the cherry on top.",
    avatar: "DC",
  },
  {
    name: "Amanda L.",
    handle: "@amanda_builds",
    content: "Mind-blowing quality. The AI content engine is so smooth.",
    avatar: "AL",
  },
  {
    name: "James Wilson",
    handle: "@jwilson_growth",
    content:
      "I'm not a tech person at all. The fact that they set up the entire backend, the bridge pages, and the influencer itself meant I could just focus on the strategy they teach in the course. It saved me months of frustration.",
    avatar: "JW",
  },
  {
    name: "Rachel Kim",
    handle: "@rachelk_social",
    content: "Best investment I've made this year. Period.",
    avatar: "RK",
  },
  {
    name: "Tom Barker",
    handle: "@tom_b_hustle",
    content:
      "I've tried every side hustle out there. Dropshipping, affiliate marketing, SMMA... you name it. The problem was always the execution. With this, the execution is handled by experts, and you just steer the ship using their proven strategies. The prompt packs alone are worth the price of admission.",
    avatar: "TB",
  },
  {
    name: "Jessica M.",
    handle: "@jess_media",
    content: "The vintage authority clips are pure gold. So easy to use.",
    avatar: "JM",
  },
  {
    name: "Brian Cooper",
    handle: "@bcoop_ecom",
    content:
      "I was blown away by how fast they delivered. Within 24 hours, I had a fully functional AI influencer ready to go. The training videos are concise and straight to the point. No 2-hour long theoretical lectures, just 'click here, do this, get this result'. Exactly how a program should be.",
    avatar: "BC",
  },
  {
    name: "Sophie Turner",
    handle: "@sophie_t_digital",
    content:
      "Absolutely brilliant. The bridge page template converts like crazy.",
    avatar: "ST",
  },
  {
    name: "Michael Chang",
    handle: "@mchang_ai",
    content:
      "What sets this apart is the combination of Done-For-You and education. Usually, you have to choose one or the other. Here, you get a premium asset built for you, AND you learn exactly how to leverage it. It's the perfect hybrid model.",
    avatar: "MC",
  },
  {
    name: "Chloe V.",
    handle: "@chloe_v_creates",
    content:
      "I love that I don't have to show my face on camera anymore. The AI influencer handles all the content, and it looks so natural. The podcast clip strategies are my favorite part of the curriculum.",
    avatar: "CV",
  },
  {
    name: "Ryan Peters",
    handle: "@ryanp_marketing",
    content:
      "Incredible value. The prompt library is extensive and actually works.",
    avatar: "RP",
  },
  {
    name: "Olivia H.",
    handle: "@olivia_h_social",
    content:
      "I was struggling to find a winning offer. The offer finder prompt pack solved that in 10 minutes. Combined with the custom AI influencer they built, everything just clicked into place.",
    avatar: "OH",
  },
  {
    name: "Daniel Foster",
    handle: "@dfoster_growth",
    content:
      "The support team is incredible. Any time I had a question about the AI operating system, they were there to help. It really feels like they want you to succeed.",
    avatar: "DF",
  },
  {
    name: "Emma W.",
    handle: "@emma_w_digital",
    content: "So simple, yet so effective. Highly recommended for beginners.",
    avatar: "EW",
  },
  {
    name: "Kevin Brooks",
    handle: "@kbrooks_ecom",
    content:
      "I've spent thousands on courses that just collected digital dust. This is different because you get a tangible asset delivered to you immediately. It forces you to take action because the hardest part (the build) is already done for you. The training is just the roadmap to drive the Ferrari they hand you.",
    avatar: "KB",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 px-4 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-black to-black pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="text-yellow-500 font-bold uppercase tracking-widest mb-4">
            Real Results
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase">
            Don't Just Take Our Word For It
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what happens when you finally get the hard work done for you.
          </p>
        </div>

        <div
          className="relative flex flex-col gap-6 overflow-hidden py-4 w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          {/* Row 1 */}
          <div className="flex w-max gap-6 animate-marquee hover:[animation-play-state:paused]">
            {[...testimonials.slice(0, 9), ...testimonials.slice(0, 9)].map(
              (testimonial, i) => (
                <div
                  key={`r1-${i}`}
                  className="w-[320px] md:w-[400px] flex-shrink-0 bg-card border border-white/10 rounded-2xl p-6 shadow-xl hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-10 w-10 border border-white/10">
                      <AvatarFallback className="bg-purple-900/50 text-purple-200">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="font-bold text-sm">{testimonial.name}</p>
                        <BadgeCheck className="w-4 h-4 text-purple-500" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.handle}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
              ),
            )}
          </div>

          {/* Row 2 */}
          <div
            className="flex w-max gap-6 animate-marquee hover:[animation-play-state:paused]"
            style={{ animationDirection: "reverse" }}
          >
            {[...testimonials.slice(9, 18), ...testimonials.slice(9, 18)].map(
              (testimonial, i) => (
                <div
                  key={`r2-${i}`}
                  className="w-[320px] md:w-[400px] flex-shrink-0 bg-card border border-white/10 rounded-2xl p-6 shadow-xl hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-10 w-10 border border-white/10">
                      <AvatarFallback className="bg-purple-900/50 text-purple-200">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="font-bold text-sm">{testimonial.name}</p>
                        <BadgeCheck className="w-4 h-4 text-purple-500" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.handle}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <CTAButton
            onClick={() =>
              document
                .getElementById("hero-lead-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
};
