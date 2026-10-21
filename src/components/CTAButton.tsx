import React from "react";
import { Button } from "./ui/button";
import { usePurchaseModal } from "./PurchaseModalContext";

interface CTAButtonProps {
  className?: string;
  onClick?: () => void;
  size?: "sm" | "default";
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  className,
  onClick,
  size = "default",
}) => {
  const isSm = size === "sm";
  const { open } = usePurchaseModal();

  const handleClick = () => {
    open();
    onClick?.();
  };

  return (
    <Button
      type="submit"
      onClick={handleClick}
      className={`w-full md:w-auto h-auto ${isSm ? "py-2 px-4" : "py-3 md:py-4 px-6 md:px-8"} bg-gradient-to-r from-[#200A38] to-[#9E209E] hover:from-[#2d0e4e] hover:to-[#b525b5] text-white shadow-[0_0_25px_rgba(158,32,158,0.4)] transition-all hover:scale-[1.02] flex flex-col items-center justify-center rounded-xl border border-[#9E209E]/50 group relative ${className || ""}`}
    >
      <div
        className={`flex items-center justify-center ${isSm ? "gap-2" : "gap-3"} mb-0.5 relative z-10`}
      >
        <span
          className={`${isSm ? "text-sm md:text-base" : "text-xl md:text-2xl"} font-black tracking-wide uppercase`}
        >
          YES, BUILD IT FOR ME
        </span>
        <div
          className={`${isSm ? "w-5 h-5" : "w-7 h-7"} rounded-full bg-white flex items-center justify-center text-[#9E209E] flex-shrink-0 group-hover:translate-x-1 transition-transform shadow-sm ml-1`}
        >
          <svg
            width={isSm ? "12" : "16"}
            height={isSm ? "12" : "16"}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>
      <span
        className={`block ${isSm ? "text-[7px] md:text-[8px]" : "text-[9px] md:text-[11px]"} font-bold opacity-90 tracking-widest uppercase relative z-10`}
      >
        YOUR AI INFLUENCER PORTFOLIO, BUILT FOR YOU IN 24 HOURS.
      </span>
    </Button>
  );
};
