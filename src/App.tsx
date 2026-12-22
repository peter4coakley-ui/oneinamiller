import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "@/router";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useSiteSchema } from "@/hooks/useStructuredData";

function App() {
  useSiteSchema();

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <BrowserRouter basename={__BASE_PATH__}>
          <TooltipProvider>
            <Toaster />
            <AppRoutes />
          </TooltipProvider>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;