import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PurchaseModalProvider } from "@/components/PurchaseModalContext";
import { PurchaseModal } from "@/components/PurchaseModal";
import Index from "./pages/Index";
import DfyChoice from "./pages/DfyChoice";
import DfyAds from "./pages/DfyAds";
import DfyContent from "./pages/DfyContent";
import Waitlist from "./pages/Waitlist";
import RefundPolicy from "./pages/RefundPolicy";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <PurchaseModalProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dfy-choice" element={<DfyChoice />} />
            <Route path="/dfy-ads" element={<DfyAds />} />
            <Route path="/dfy-content" element={<DfyContent />} />
            <Route path="/waitlist" element={<Waitlist />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <PurchaseModal />
      </TooltipProvider>
    </PurchaseModalProvider>
  </QueryClientProvider>
);

export default App;
