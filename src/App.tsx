import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Welcome from "./pages/Welcome";
import Imparfait from "./pages/Imparfait";
import Subjonctif from "./pages/Subjonctif";
import Imperatif from "./pages/Imperatif";
import PasseCompose from "./pages/PasseCompose";
import MixedReview from "./pages/MixedReview";
import Summary from "./pages/Summary";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/imparfait" element={<Imparfait />} />
          <Route path="/subjonctif" element={<Subjonctif />} />
          <Route path="/imperatif" element={<Imperatif />} />
          <Route path="/passe-compose" element={<PasseCompose />} />
          <Route path="/mixed-review" element={<MixedReview />} />
          <Route path="/summary" element={<Summary />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
