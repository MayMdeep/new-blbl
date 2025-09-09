import { Button } from "./ui/button";
import { Globe, Menu } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageContext";

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="w-full bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo />

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-[#E29C31] transition-colors">
              {t('nav.home')}
            </a>
            <a href="#" className="text-foreground hover:text-[#E29C31] transition-colors">
              {t('nav.businesses')}
            </a>
            <a href="#" className="text-foreground hover:text-[#E29C31] transition-colors">
              {t('nav.neighborhoods')}
            </a>
            <a href="#" className="text-foreground hover:text-[#E29C31] transition-colors">
              {t('nav.about')}
            </a>
          </nav>

          {/* Actions */}
          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-sm hover:bg-[#E29C31]/10"
              onClick={toggleLanguage}
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'العربية' : 'English'}
            </Button>
            <Button variant="outline" size="sm">
              {t('btn.login')}
            </Button>
            <Button className="bg-[#E29C31] hover:bg-[#E29C31]/90" size="sm">
              {t('btn.addBusiness')}
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}