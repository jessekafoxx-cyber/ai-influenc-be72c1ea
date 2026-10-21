import React from "react";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-black text-center text-muted-foreground text-sm">
      <div className="max-w-4xl mx-auto px-4">
        <img
          src="https://assets.cdn.filesafe.space/Gcrmq8eBp7d3zxnQAOYh/media/6a7f5b8e2b48e84b4fd3fe43.png"
          alt="AI Influencer Publishing"
          className="h-24 mx-auto mb-8 opacity-50"
        />

        <p className="mb-4">
          DISCLAIMER: The sales figures stated above are my personal sales
          figures and those of our most exceptional clients. Please understand
          my results are not typical, I'm not implying you'll duplicate them (or
          do anything for that matter). I have the benefit of doing this for 10
          years, and have an established following as a result. The average
          person who buys any "how to" information gets little to no results.
          I'm using these references for example purposes only. Your results
          will vary and depend on many factors... including but not limited to
          your background, experience, and work ethic. All business entails risk
          as well as massive and consistent effort and action. If you're not
          willing to accept that, please DO NOT GET THIS PRODUCT.
        </p>

        <div className="flex justify-center gap-4 text-xs">
          <a href="/terms" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="/privacy" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a
            href="/refund-policy"
            className="hover:text-white transition-colors"
          >
            Refund Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
