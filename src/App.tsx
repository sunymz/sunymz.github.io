import { useCallback, useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import TermsModal from "./components/TermsModal";
import CommissionSection from "./sections/CommissionSection";
import CommunitySection from "./sections/CommunitySection";
import EngineeringSection from "./sections/EngineeringSection";
import EnvironmentSection from "./sections/EnvironmentSection";
import Footer from "./sections/Footer";
import HeroOverview from "./sections/HeroOverview";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // ignore storage errors
    }
    if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  });

  const [tosOpen, setTosOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const openTos = useCallback(() => setTosOpen(true), []);
  const closeTos = useCallback(() => setTosOpen(false), []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation theme={theme} onToggleTheme={toggleTheme} onOpenTos={openTos} />

      <main>
        <HeroOverview />
        <EngineeringSection />
        <EnvironmentSection />
        <CommunitySection />
        <CommissionSection onOpenTos={openTos} />
      </main>

      <Footer onOpenTos={openTos} />

      <TermsModal open={tosOpen} onClose={closeTos} />
    </div>
  );
}
