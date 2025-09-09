import { LanguageProvider } from "./components/LanguageContext";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CategoriesSection } from "./components/CategoriesSection";
import { FeaturedBusinesses } from "./components/FeaturedBusinesses";
import { NeighborhoodSpotlight } from "./components/NeighborhoodSpotlight";
import { PromotionalOffers } from "./components/PromotionalOffers";
import { HowItWorks } from "./components/HowItWorks";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <HeroSection />
          <CategoriesSection />
          <FeaturedBusinesses />
          <NeighborhoodSpotlight />
          <PromotionalOffers />
          <HowItWorks />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}