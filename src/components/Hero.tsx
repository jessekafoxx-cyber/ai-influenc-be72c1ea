import React, { useEffect } from "react";
import { Button } from "./ui/button";
import { CTAButton } from "./CTAButton";
import { Input } from "./ui/input";

export const Hero = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    const wistiaScript = document.createElement("script");
    wistiaScript.src = "https://fast.wistia.net/assets/external/E-v1.js";
    wistiaScript.async = true;
    document.body.appendChild(wistiaScript);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      if (document.body.contains(wistiaScript)) {
        document.body.removeChild(wistiaScript);
      }
    };
  }, []);

  return (
    <section className="pt-8 pb-16 px-4 max-w-6xl mx-auto flex flex-col items-center text-center">
      <h1 className="text-[32px] md:text-5xl lg:text-[56px] font-black tracking-tight leading-[1.2] mb-6 max-w-5xl mx-auto uppercase">
        Our Portfolio Of AI Influencers Makes{" "}
        <span className="text-yellow-500 pr-2">$12K / DAY</span>. We'll Build &
        Launch Your Own AI Influencer Business{" "}
        <span className="text-yellow-500 pr-2">100% DONE FOR YOU</span> WITHIN
        24 HOURS
      </h1>

      <p className="text-sm md:text-base text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-medium">
        Affiliate partners handle all product creation, customer service, tech
        and pay you over $100 per front-end sale on average, plus $1,000+ on the
        backend. This model is 100% faceless, no experience required and you
        just need to post AI content (takes 15 mins a day).
      </p>

      <div className="w-full mx-auto flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
        {/* Left Column */}
        <div className="flex-1 flex flex-col items-center w-full">
          {/* Main Video/Mockup */}
          <div className="w-full aspect-video relative rounded-xl overflow-hidden mb-8 border border-white/10 shadow-2xl bg-black">
            <iframe
              src="https://fast.wistia.net/embed/iframe/2okixfunth"
              title="ai influencer - main vsl (Female Voice) Video"
              allow="autoplay; fullscreen"
              allowTransparency={true}
              frameBorder="0"
              scrolling="no"
              className="w-full h-full wistia_embed"
              name="wistia_embed"
            />
          </div>

          {/* As Seen On */}
          <div className="w-full text-center mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">
              AS SEEN ON
            </p>
            <img
              src="https://room30.ai/press-logos.png"
              alt="Press Logos"
              className="w-full max-w-xl mx-auto opacity-90"
            />
          </div>

          {/* Second Mockup */}
          <div className="w-full flex flex-col items-center text-center">
            <div className="relative w-full max-w-[650px] mx-auto">
              <img
                src="https://vibe.filesafe.space/1786102580501033067/attachments/04fd05c4-fc3c-4cb8-80c1-0fdabb94e763.png"
                alt="$12K in sales proof"
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Form Box */}
        <div
          className="w-full lg:w-[420px] bg-[#151515] rounded-xl overflow-hidden shadow-2xl relative flex-shrink-0"
          id="hero-lead-form"
        >
          {/* Top Banner of the form */}
          <div className="bg-yellow-500 text-black text-[10px] font-bold uppercase tracking-wider py-2.5 px-4 flex items-center justify-between">
            <span>TRUSTED BY 32,000+</span>
            <div className="flex -space-x-1.5">
              <img
                src="https://vibe.filesafe.space/1786102580501033067/attachments/1b9ed013-78cd-44e8-bdd7-a07da6af3ec4.png"
                alt="User 1"
                className="w-5 h-5 rounded-full object-cover border border-[#F9D423]"
              />
              <img
                src="https://vibe.filesafe.space/1786102580501033067/attachments/f6551dd0-a1e4-41c1-8279-6640ec13c001.png"
                alt="User 2"
                className="w-5 h-5 rounded-full object-cover border border-[#F9D423]"
              />
              <img
                src="https://vibe.filesafe.space/1786102580501033067/attachments/471e590a-17c6-4c61-ac59-1013aa89c07e.png"
                alt="User 3"
                className="w-5 h-5 rounded-full object-cover border border-[#F9D423]"
              />
              <img
                src="https://vibe.filesafe.space/1786102580501033067/attachments/45b89f94-8308-42c6-9d24-96a887476a85.png"
                alt="User 4"
                className="w-5 h-5 rounded-full object-cover border border-[#F9D423]"
              />
            </div>
            <span>DIGITAL ENTREPRENEURS</span>
          </div>

          <div className="p-6 md:p-8 flex flex-col items-center bg-[#151515]">
            {/* Product Image inside box */}
            <div className="w-full relative mb-6">
              <img
                src="https://room30.ai/assets/BANNER_MOCKUP_(1)_1778159820574-BcbEylt4.png"
                alt="Product Bundle"
                className="w-full rounded shadow-lg border border-white/5 opacity-90"
              />
            </div>

            <div className="text-center mb-1 flex items-baseline justify-center">
              <span className="text-gray-400 font-bold uppercase tracking-wider text-sm mr-2">
                ONLY
              </span>
              <span className="text-yellow-500 text-[56px] font-black tracking-tighter leading-none mr-3">
                $27
              </span>
              <span className="text-gray-600 text-3xl font-bold line-through decoration-gray-500/50">
                $297
              </span>
            </div>

            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-6">
              ONE-TIME PAYMENT, LIFETIME ACCESS
            </p>

            <div className="w-full text-left">
              <iframe
                src="https://api.leadconnectorhq.com/widget/form/7dNzdnohc5OWt8vZFfzF"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: "12px",
                }}
                id="inline-7dNzdnohc5OWt8vZFfzF"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="AI Influencer Masterclass"
                data-height="undefined"
                data-layout-iframe-id="inline-7dNzdnohc5OWt8vZFfzF"
                data-form-id="7dNzdnohc5OWt8vZFfzF"
                title="AI Influencer Masterclass"
              />
            </div>

            <div className="mt-6 flex flex-col items-center w-full">
              <div className="flex items-center justify-center w-full mb-4">
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/b35c70fd-0f4c-40d5-9d12-20e460a7ff07.png"
                  alt="Secure Checkout Methods"
                  className="w-full max-w-[340px] object-contain opacity-90"
                />
              </div>
              <img
                src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5035f762745222a0f1a9.png"
                alt="24 Hour Delivery Guarantee"
                className="h-28 mt-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
