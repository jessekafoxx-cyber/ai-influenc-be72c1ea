import React, { useEffect } from "react";
import { CTAButton } from "./CTAButton";
export const RefundRate = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://fast.wistia.net/assets/external/E-v1.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="py-20 px-4 bg-black border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
          The Quality Deficit
        </p>
        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
          22,000 SALES. <span className="text-yellow-500">153 REFUNDS.</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          A 0.6% refund rate. That means 99.4% of people who buy this product
          keep it.
        </p>

        <div className="bg-card border border-white/10 rounded-2xl p-6 shadow-2xl relative mb-12">
          <div className="aspect-video relative rounded-xl overflow-hidden">
            <iframe
              src="https://fast.wistia.net/embed/iframe/4cdpzs1wd6?videoFoam=true"
              title="Refund Rate Proof Video"
              allow="autoplay; fullscreen"
              allowTransparency={true}
              frameBorder="0"
              scrolling="no"
              className="w-full h-full wistia_embed"
              name="wistia_embed"
            />
          </div>

          <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/10">
            <div>
              <p className="text-3xl font-black">22,000</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                Sales
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-yellow-500">153</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                Refunds
              </p>
            </div>
            <div>
              <p className="text-3xl font-black">0.6%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                Refund Rate
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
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
