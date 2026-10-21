import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { usePurchaseModal } from "./PurchaseModalContext";

const GUARANTEE_IMG =
  "https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5035f762745222a0f1a9.png";

export const PurchaseModal = () => {
  const { isOpen, close } = usePurchaseModal();

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Purchase AI Influencer Masterclass"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={close}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Close button */}
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white/70 ring-offset-background transition hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <X className="h-5 w-5" />
        </button>

        {/* 2-column grid */}
        <div className="grid w-full grid-cols-1 md:grid-cols-2">
          {/* LEFT — product mockup + trust */}
          <div className="hidden md:flex flex-col justify-center gap-6 border-r border-white/10 bg-gradient-to-b from-[#0d0d0d] to-[#070707] p-8 lg:p-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-500/80">
              AI Influencer Portfolio
            </p>
            <img
              src="https://room30.ai/assets/BANNER_MOCKUP_(1)_1778159820574-BcbEylt4.png"
              alt="AI Influencer Portfolio product bundle mockup"
              className="w-full rounded-xl border border-white/10 shadow-lg"
            />
            <div className="space-y-4">
              <div className="flex items-baseline justify-center gap-3">
                <span className="text-gray-400 font-bold uppercase tracking-wider text-sm">
                  Only
                </span>
                <span className="text-yellow-500 text-5xl font-black tracking-tighter leading-none">
                  $27
                </span>
                <span className="text-gray-600 text-2xl font-bold line-through decoration-gray-500/50">
                  $297
                </span>
              </div>
              <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                One-time payment, lifetime access
              </p>
              <img
                src={GUARANTEE_IMG}
                alt="24 Hour Delivery Guarantee"
                className="mx-auto h-24 w-auto object-contain"
              />
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="flex flex-col bg-[#151515]">
            {/* Top banner */}
            <div className="flex items-center justify-between bg-yellow-500 px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-black">
              <span>Trusted by 32,000+</span>
              <div className="flex -space-x-1.5">
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/1b9ed013-78cd-44e8-bdd7-a07da6af3ec4.png"
                  alt="Customer avatar"
                  className="h-5 w-5 rounded-full border border-[#F9D423] object-cover"
                />
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/f6551dd0-a1e4-41c1-8279-6640ec13c001.png"
                  alt="Customer avatar"
                  className="h-5 w-5 rounded-full border border-[#F9D423] object-cover"
                />
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/471e590a-17c6-4c61-ac59-1013aa89c07e.png"
                  alt="Customer avatar"
                  className="h-5 w-5 rounded-full border border-[#F9D423] object-cover"
                />
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/45b89f94-8308-42c6-9d24-96a887476a85.png"
                  alt="Customer avatar"
                  className="h-5 w-5 rounded-full border border-[#F9D423] object-cover"
                />
              </div>
              <span className="hidden sm:inline">Digital Entrepreneurs</span>
            </div>

            <div className="flex flex-1 flex-col items-center p-6 md:p-8">
              {/* Mobile-only mockup + price */}
              <div className="mb-6 w-full md:hidden">
                <img
                  src="https://room30.ai/assets/BANNER_MOCKUP_(1)_1778159820574-BcbEylt4.png"
                  alt="AI Influencer Portfolio product bundle mockup"
                  className="w-full rounded-xl border border-white/10 shadow-lg"
                />
                <div className="mt-4 flex items-baseline justify-center gap-3">
                  <span className="text-gray-400 font-bold uppercase tracking-wider text-sm">
                    Only
                  </span>
                  <span className="text-yellow-500 text-4xl font-black tracking-tighter leading-none">
                    $27
                  </span>
                  <span className="text-gray-600 text-xl font-bold line-through decoration-gray-500/50">
                    $297
                  </span>
                </div>
              </div>

              <div className="w-full flex-1">
                <iframe
                  src="https://api.leadconnectorhq.com/widget/form/7dNzdnohc5OWt8vZFfzF"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                    borderRadius: "12px",
                  }}
                  id="modal-inline-7dNzdnohc5OWt8vZFfzF"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="AI Influencer Masterclass"
                  data-height="undefined"
                  data-layout-iframe-id="modal-inline-7dNzdnohc5OWt8vZFfzF"
                  data-form-id="7dNzdnohc5OWt8vZFfzF"
                  title="AI Influencer Masterclass"
                  className="min-h-[420px]"
                />
              </div>

              <div className="mt-6 flex w-full flex-col items-center">
                <img
                  src="https://vibe.filesafe.space/1786102580501033067/attachments/b35c70fd-0f4c-40d5-9d12-20e460a7ff07.png"
                  alt="Secure checkout methods"
                  className="max-w-[340px] object-contain opacity-90"
                />
                <img
                  src={GUARANTEE_IMG}
                  alt="24 Hour Delivery Guarantee"
                  className="mt-4 h-24 w-auto object-contain md:hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
