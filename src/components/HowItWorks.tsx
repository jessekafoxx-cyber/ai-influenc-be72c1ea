import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CTAButton } from "./CTAButton";

const steps = [
  {
    id: 1,
    badges: [
      { text: "WITHIN 24 HOURS", type: "gold" },
      { text: "100% DONE FOR YOU", type: "gold" },
      { text: "WE DO THIS", type: "green" },
    ],
    title: "We Build Your AI Influencer",
    description:
      "You sign up, fill in a short brief, and our team builds your custom AI influencer from scratch and drops it straight into your AI Influencer Portfolio account. While we build, you start the masterclass so you're ready to post the moment your influencer is live.",
    points: [
      "Custom AI influencer built and trained for your account",
      "Branded sales page and email automations installed",
      "Masterclass access unlocks the second you sign up",
    ],
    image: "https://room30.ai/assets/1_1778161198760-DXTtyfBE.png",
  },
  {
    id: 2,
    badges: [
      { text: "TAKES 5 MINUTES", type: "gold" },
      { text: "ZERO PRODUCT CREATION", type: "gold" },
      { text: "YOU DO THIS", type: "purple" },
    ],
    title: "Pick A Proven Winning Affiliate Offer",
    description:
      "Open your portal, browse our curated Clickbank and affiliate marketplace catalog, and pick from top-converting offers that have generated over $50,000 in a single day. One click, grab your affiliate link. The product, funnel, and backend are already built. You don't create anything.",
    points: [
      "Pick from a vetted catalog of $50K/day proven affiliate offers",
      "One click grabs your unique affiliate link",
      "No funnels, no copy, no products to build - ever",
    ],
    image: "https://room30.ai/assets/2_1778161198760-CDLMWstI.png",
  },
  {
    id: 3,
    badges: [
      { text: "UNDER 30 MIN A DAY", type: "gold" },
      { text: "FACELESS, AUTOMATABLE", type: "gold" },
      { text: "YOU DO THIS", type: "purple" },
    ],
    title: "Promote With AI Content",
    description:
      "Post AI-generated faceless content with your influencer. No filming. No editing. No showing your face. Most members fully automate this and the entire posting workflow takes under 30 minutes a day. Algorithms push your content. Buyers click your link.",
    points: [
      "AI generates the content - you just approve and post",
      "Fully automatable inside the portal if you want it hands-off",
      "Faceless: no filming, no editing, no personal brand",
    ],
    image: "https://room30.ai/assets/3_1778161198759-BlOQuaQ1.png",
  },
  {
    id: 4,
    badges: [
      { text: "FIRST SALES IN 48H", type: "gold" },
      { text: "$100 TO $10K PER SALE", type: "gold" },
      { text: "PARTNERS HANDLE ALL", type: "green" },
    ],
    title: "Affiliate Partners Pay You. They Handle Everything Else.",
    description:
      "When someone clicks your link and buys, affiliate partners pay you anywhere from $100 on a front-end sale up to $10,000 on a backend close. The affiliate partners handle all customer service, tech, support, refunds, and fulfillment. You just collect payouts. This is the most hands-off automated business model that exists today.",
    points: [
      "$100+ on average per front-end sale, up to $10K on backend",
      "Affiliate partners handle customer service, tech, refunds, fulfillment - all of it",
      "Payouts hit your account directly on a clear, recurring schedule",
    ],
    image: "https://room30.ai/assets/4_1778161198758-BrOMfW8A.png",
  },
];

export const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageContainerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const windowHeight = window.innerHeight;

      // Calculate which step is most visible
      let currentActive = 1;
      stepRefs.current.forEach((step, index) => {
        if (!step) return;
        const rect = step.getBoundingClientRect();
        // If the top of the step is above the middle of the screen
        if (rect.top < windowHeight * 0.6) {
          currentActive = index + 1;
        }
      });

      setActiveStep(currentActive);

      // Subtle Parallax Effect for Images
      imageContainerRefs.current.forEach((container) => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.top < windowHeight && rect.bottom > 0) {
          const distanceFromCenter =
            rect.top + rect.height / 2 - windowHeight / 2;
          const yOffset = distanceFromCenter * 0.1; // 10% parallax factor
          container.style.transform = `translateY(${yOffset}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate timeline height based on active step
  const getTimelineHeight = () => {
    if (activeStep === 1) return "15%";
    if (activeStep === 2) return "45%";
    if (activeStep === 3) return "75%";
    return "100%";
  };

  return (
    <section className="py-24 px-4 border-t border-white/10 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            The AI Influencer Portfolio Operating Model
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 uppercase leading-tight font-headline">
            How We Build, Launch & Run
            <br />
            <span className="text-yellow-500">Your AI Influencer Business</span>
          </h2>
          <div className="w-12 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Four steps. We do step 1, step 2 and step 4. You spend under 30
            minutes a day on step 3. The
            <br className="hidden md:block" /> rest of your day stays yours.
          </p>
        </div>

        <div className="relative" ref={containerRef}>
          {/* Vertical Timeline Background */}
          <div className="absolute left-8 md:left-1/2 md:-ml-px top-0 bottom-0 w-0.5 bg-white/10 hidden md:block"></div>
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/10 md:hidden"></div>

          {/* Vertical Timeline Active (Gold) */}
          <div
            className="absolute left-8 md:left-1/2 md:-ml-px top-0 w-0.5 bg-gradient-to-b from-yellow-500 to-yellow-600 transition-all duration-700 ease-out hidden md:block shadow-[0_0_15px_rgba(234,179,8,0.5)]"
            style={{ height: getTimelineHeight() }}
          ></div>
          <div
            className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-yellow-500 to-yellow-600 transition-all duration-700 ease-out md:hidden shadow-[0_0_15px_rgba(234,179,8,0.5)]"
            style={{ height: getTimelineHeight() }}
          ></div>

          <div className="space-y-24 md:space-y-32">
            {steps.map((step, index) => {
              const isActive = activeStep >= step.id;
              const isEven = index % 2 !== 0;

              return (
                <div
                  key={step.id}
                  ref={(el) => (stepRefs.current[index] = el)}
                  className={`relative flex flex-col md:flex-row items-center gap-12 transition-all duration-700 ${isActive ? "opacity-100" : "opacity-40 grayscale-[50%]"}`}
                >
                  {/* Step Number Circle */}
                  <div className="absolute left-8 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black transition-all duration-500 border-2 font-headline
                      ${
                        isActive
                          ? "bg-black border-yellow-500 text-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]"
                          : "bg-black border-white/20 text-white/40"
                      }`}
                    >
                      0{step.id}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div
                    className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? "md:order-2 md:pl-16" : "md:pr-16 md:text-right"}`}
                  >
                    <div
                      className={`flex flex-wrap gap-2 mb-6 ${isEven ? "justify-start" : "md:justify-end justify-start"}`}
                    >
                      {step.badges.map((badge, i) => (
                        <span
                          key={i}
                          className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border
                            ${
                              badge.type === "gold"
                                ? "border-yellow-500/30 text-yellow-500"
                                : badge.type === "green"
                                  ? "border-emerald-500/30 text-emerald-500"
                                  : "border-purple-500/30 text-purple-500"
                            }`}
                        >
                          {badge.text}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-3xl md:text-4xl font-black mb-4 uppercase font-headline">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {step.description}
                    </p>

                    <ul
                      className={`space-y-4 text-left ${!isEven && "md:inline-block"}`}
                    >
                      {step.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2
                            className={`w-6 h-6 flex-shrink-0 mt-0.5 ${isActive ? "text-yellow-500" : "text-muted-foreground"}`}
                          />
                          <span className="text-base text-foreground/90">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Image Container */}
                  <div
                    className={`w-full md:w-1/2 pl-24 md:pl-0 ${isEven ? "md:order-1 md:pr-16" : "md:pl-16"}`}
                  >
                    <div
                      className={`relative rounded-2xl overflow-hidden border transition-all duration-700 ${isActive ? "border-yellow-500/20 shadow-[0_0_50px_rgba(234,179,8,0.1)]" : "border-white/10"}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10 pointer-events-none"></div>
                      <div
                        ref={(el) => (imageContainerRefs.current[index] = el)}
                        className="w-full h-full will-change-transform"
                      >
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-auto object-cover transform scale-110 hover:scale-[1.15] transition-transform duration-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 flex flex-col items-center">
          <CTAButton
            onClick={() =>
              document
                .getElementById("hero-lead-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="max-w-xl"
          />

          <img
            src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5035f762745222a0f1a9.png"
            alt="24 Hour Delivery Guarantee"
            className="h-28 md:h-32 mt-8 object-contain hover:scale-105 transition-transform"
          />
        </div>
      </div>
    </section>
  );
};
