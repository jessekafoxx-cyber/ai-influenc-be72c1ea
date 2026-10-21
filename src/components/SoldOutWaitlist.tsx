import { useState } from "react";
import { Lock, Mail, KeyRound } from "lucide-react";
import { trackFormSubmit } from "@/lib/formTracking";

// Swap these for your real brand + inbox.
const BRAND = { first: "AI INFLUENCER", accent: "PUBLISHING" };
const CONTACT_EMAIL = "hello@aiinfluencerpublishing.com";

export const SoldOutWaitlist = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showAccessInput, setShowAccessInput] = useState(false);
  const [showEmailInput, setShowEmailInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    trackFormSubmit({
      formId: "ai-influencer-waitlist",
      formName: "AI Influencer Waitlist",
      email,
    });
    setSubmitted(true);
    window.location.href =
      "https://api.leadconnectorhq.com/widget/booking/h46ecYGujTsMzsydlHY7";
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-6 py-12 font-sans"
      style={{
        background:
          "#08080a radial-gradient(ellipse 900px 600px at 50% 35%, rgba(60,45,15,0.35), transparent 70%), radial-gradient(ellipse 1200px 800px at 50% 100%, rgba(30,20,5,0.3), transparent 60%)",
        color: "#f3f1ea",
      }}
    >
      <div className="relative w-full max-w-[540px] rounded-[28px] border border-white/[0.08] bg-white/[0.025] backdrop-blur-xl px-10 py-14 text-center">
        {/* bottom ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 left-[10%] right-[10%] h-16 blur-2xl -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(201,164,76,0.35), transparent 80%)",
          }}
        />

        <div className="text-[28px] font-bold tracking-[0.04em]">
          {BRAND.first}
          <span className="text-[#d4af5f]">{BRAND.accent}</span>
        </div>

        <div className="inline-flex items-center gap-2 mt-7 px-[18px] py-2 rounded-full border border-white/20 bg-white/[0.05] text-xs font-bold tracking-[0.12em] text-white/70">
          <Lock size={12} strokeWidth={2.5} />
          FULLY RENTED OUT
        </div>

        <h1
          className="mt-6 font-extrabold leading-none tracking-tight"
          style={{
            fontSize: "clamp(40px, 8vw, 60px)",
            background:
              "linear-gradient(180deg, #f0d896 0%, #c9a44c 55%, #a8842f 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          SOLD OUT.
        </h1>

        <p className="mt-5 text-[15px] leading-relaxed text-[#9ca3af] max-w-[400px] mx-auto">
          Every AI influencer account is currently rented out. Bookings and new
          rentals are closed for now. Leave us a message and we'll email you the
          moment an account opens back up.
        </p>

        {submitted ? (
          <p className="mt-7 text-sm font-medium text-[#d4af5f]">
            You're on the list — we'll email you the moment a room opens.
          </p>
        ) : showEmailInput ? (
          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row gap-2 justify-center"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full sm:w-auto flex-1 max-w-[240px] rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#d4af5f]/50"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-[15px] text-sm font-bold tracking-[0.04em] text-[#1a1408] shadow-[0_8px_24px_rgba(201,164,76,0.25)] transition-transform hover:-translate-y-px"
              style={{
                background: "linear-gradient(180deg, #e4c878 0%, #c9a44c 100%)",
              }}
            >
              <Mail size={16} strokeWidth={2.5} />
              JOIN THE WAITLIST
            </button>
          </form>
        ) : (
          <button
            onClick={() => setShowEmailInput(true)}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full px-8 py-[15px] text-sm font-bold tracking-[0.04em] text-[#1a1408] shadow-[0_8px_24px_rgba(201,164,76,0.25)] transition-transform hover:-translate-y-px"
            style={{
              background: "linear-gradient(180deg, #e4c878 0%, #c9a44c 100%)",
            }}
          >
            <Mail size={16} strokeWidth={2.5} />
            JOIN THE WAITLIST
          </button>
        )}

        <div className="mt-6 text-[13px] text-[#8b93a1]">
          Questions? Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-[#d0d0c8] hover:text-[#d4af5f]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-7 h-px w-full bg-white/[0.08]" />

        {showAccessInput ? (
          <form
            className="mt-6 flex gap-2 justify-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Access code"
              className="w-40 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-center text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#d4af5f]/50"
            />
            <button
              type="submit"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium hover:border-white/20"
            >
              Enter
            </button>
          </form>
        ) : (
          <button
            onClick={() => setShowAccessInput(true)}
            className="inline-flex items-center gap-2 mt-6 text-[13px] font-semibold text-[#8b93a1] hover:text-[#b0b6c0] transition-colors"
          >
            <KeyRound size={13} strokeWidth={2.5} />
            Have an access code?
          </button>
        )}
      </div>
    </div>
  );
};
