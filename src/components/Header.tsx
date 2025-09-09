import { Button } from "./ui/button";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import LogoImg from "../assets/Logo2.png"; // ⬅️ Import logo directly

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { key: 'nav.home', href: '#' },
    { key: 'nav.businesses', href: '#' },
    { key: 'nav.neighborhoods', href: '#' },
    { key: 'nav.about', href: '#' }
  ];

  return (
    <>
      <motion.header 
        className="w-full bg-white/95 backdrop-blur-md border-b border-damascus-gold/20 sticky top-0 z-50 shadow-lg"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24"> 
            {/* Logo Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center"
            >
              <img 
                src={LogoImg} 
                alt="Belbalad Logo" 
                className="w-22 h-20 object-contain" 
              />
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.key}
                  href={item.href}
                  className="relative text-foreground hover:text-damascus-gold transition-colors duration-300 font-medium"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                  whileHover={{ y: -2 }}
                >
                  {t(item.key)}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-damascus-gold"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            {/* Actions */}
            <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
              {/* Language Toggle */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-sm hover:bg-damascus-gold/10 hover:text-damascus-gold rounded-xl transition-all duration-300"
                  onClick={toggleLanguage}
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === 'ar' ? 'العربية' : 'English'}
                </Button>
              </motion.div>

              {/* Desktop Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white rounded-xl transition-all duration-300"
                  >
                    {t('btn.login')}
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    className="bg-gradient-to-r from-damascus-gold to-aleppo-orange hover:from-aleppo-orange hover:to-damascus-gold text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
                    size="sm"
                  >
                    {t('btn.addBusiness')}
                  </Button>
                </motion.div>
              </div>

              {/* Mobile Menu Button */}
              <motion.div whileTap={{ scale: 0.95 }} className="md:hidden">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={toggleMenu}
                  className="hover:bg-damascus-gold/10 rounded-xl"
                >
                  <AnimatePresence mode="wait">
                    {isMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="w-5 h-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Menu Content */}
            <motion.div
              className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-damascus-gold/20"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, type: "spring" }}
            >
              <div className="p-6">
                {/* Navigation Links */}
                <nav className="space-y-4 mb-6">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.key}
                      href={item.href}
                      className="block text-lg font-medium text-foreground hover:text-damascus-gold transition-colors duration-300 py-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.3 }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {t(item.key)}
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile Actions */}
                <motion.div
                  className="space-y-3 pt-4 border-t border-damascus-gold/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                >
                  <Button 
                    variant="outline" 
                    className="w-full border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white rounded-xl transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('btn.login')}
                  </Button>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-damascus-gold to-aleppo-orange hover:from-aleppo-orange hover:to-damascus-gold text-white rounded-xl shadow-lg transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('btn.addBusiness')}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
