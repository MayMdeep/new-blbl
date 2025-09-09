import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, MapPin, Users, TrendingUp, Star, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";
import { motion } from "motion/react";

export function HeroSection() {
  const { t, isRTL, language } = useLanguage();
  
  const categories = [
    t('categories.restaurants').split(' ')[0],
    t('categories.clinics').split(' ')[0],  
    t('categories.shops').split(' ')[0],
    t('categories.services').split(' ')[0]
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-warm-white via-stone-beige/30 to-damascus-gold/10">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-20 left-10 w-64 h-64 bg-damascus-gold/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-deep-blue/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${isRTL ? '' : ''}`}>
          {/* Content */}
          <motion.div 
            className={`${isRTL ? 'lg:order-2' : 'lg:order-1'}`}
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Animated Badge */}
            <motion.div 
              className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-damascus-gold/20 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <Star className="w-5 h-5 text-damascus-gold mr-2 animate-pulse-slow" />
              <span className="font-medium text-deep-blue">
                {t('hero.statsText')} {t('hero.statsLocation')}
              </span>
            </motion.div>

            {/* Main Heading with Staggered Animation */}
            <div className="mb-8">
              <motion.h1 
                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <motion.span 
                  className="block text-deep-blue"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {t('hero.title')}
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-damascus-gold via-aleppo-orange to-terracotta bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  {t('hero.titleHighlight')}
                </motion.span>
              </motion.h1>
              
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <p className="text-xl lg:text-2xl text-charcoal/80 leading-relaxed max-w-2xl">
                  {t('hero.subtitle')}
                </p>
                
                {/* Animated Trust Indicators */}
                <motion.div 
                  className="flex flex-wrap gap-8 text-sm text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.6 }}
                >
                  <motion.div 
                    className="flex items-center"
                    whileHover={{ scale: 1.05, color: "var(--color-olive-green)" }}
                  >
                    <Users className="w-5 h-5 mr-2 text-olive-green" />
                    <span>500+ {language === 'ar' ? 'عمل محلي' : 'Local Businesses'}</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center"
                    whileHover={{ scale: 1.05, color: "var(--color-aleppo-orange)" }}
                  >
                    <TrendingUp className="w-5 h-5 mr-2 text-aleppo-orange" />
                    <span>{language === 'ar' ? '25+ حي' : '25+ Neighborhoods'}</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center"
                    whileHover={{ scale: 1.05, color: "var(--color-damascus-gold)" }}
                  >
                    <Star className="w-5 h-5 mr-2 text-damascus-gold" />
                    <span>{language === 'ar' ? 'موثوق ومضمون' : 'Trusted & Verified'}</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* Enhanced Search Form with Animation */}
            <motion.div 
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              whileHover={{ shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
            >
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <motion.div 
                  className="relative"
                  whileFocus={{ scale: 1.02 }}
                >
                  <Search className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5`} />
                  <Input 
                    placeholder={t('hero.searchPlaceholder')}
                    className={`${isRTL ? 'pr-12 text-right' : 'pl-12'} h-14 border-2 border-gray-100 focus:border-damascus-gold rounded-2xl text-base transition-all duration-300`}
                  />
                </motion.div>
                <motion.div 
                  className="relative"
                  whileFocus={{ scale: 1.02 }}
                >
                  <MapPin className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5`} />
                  <Input 
                    placeholder={t('hero.locationPlaceholder')}
                    className={`${isRTL ? 'pr-12 text-right' : 'pl-12'} h-14 border-2 border-gray-100 focus:border-damascus-gold rounded-2xl text-base transition-all duration-300`}
                  />
                </motion.div>
              </div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="w-full h-14 bg-gradient-to-r from-deep-blue to-damascus-gold hover:from-damascus-gold hover:to-deep-blue text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                  {t('hero.searchBtn')}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Quick Categories with Stagger Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            >
              <p className="font-medium text-muted-foreground mb-4">{t('hero.browseBy')}</p>
              <motion.div 
                className={`flex flex-wrap gap-3 ${isRTL ? 'justify-end' : 'justify-start'}`}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
              >
                {categories.map((category, index) => (
                  <motion.div
                    key={category}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-full border-deep-blue/30 text-deep-blue hover:bg-deep-blue hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                      {category}
                    </Button>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Enhanced Image Section with Parallax Effect */}
          <motion.div 
            className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <div className="relative">
              {/* Main Image with Hover Effect */}
              <motion.div 
                className="rounded-3xl overflow-hidden shadow-2xl bg-white p-3"
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1738843313162-e310e2329e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwbWFya2V0JTIwdmVuZG9yfGVufDF8fHx8MTc1NTg4MzA1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Middle Eastern market vendor"
                  className="w-full h-[500px] object-cover rounded-2xl"
                />
              </motion.div>
              
              {/* Floating Stats Cards with Animation */}
              <motion.div 
                className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/50"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-damascus-gold to-aleppo-orange rounded-2xl flex items-center justify-center"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <span className="text-white font-bold text-xl">500+</span>
                  </motion.div>
                  <div>
                    <p className="font-bold text-lg text-deep-blue">{t('hero.statsText')}</p>
                    <p className="text-sm text-muted-foreground">{t('hero.statsLocation')}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-damascus-gold/20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 0.6 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="flex items-center space-x-3">
                  <motion.div 
                    className="w-12 h-12 bg-gradient-to-br from-olive-green to-terracotta rounded-xl flex items-center justify-center"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <TrendingUp className="w-6 h-6 text-white" />
                  </motion.div>
                  <div>
                    <p className="font-semibold text-sm text-deep-blue">
                      {language === 'ar' ? 'نمو 25%' : '+25% Growth'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {language === 'ar' ? 'هذا الشهر' : 'This month'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements with Float Animation */}
            <motion.div 
              className="absolute -z-10 top-20 right-20 w-72 h-72 bg-gradient-to-br from-damascus-gold/20 to-aleppo-orange/20 rounded-full blur-3xl"
              animate={{ 
                y: [0, -20, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute -z-10 bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-olive-green/20 to-deep-blue/20 rounded-full blur-2xl"
              animate={{ 
                y: [0, 15, 0],
                scale: [1.1, 1, 1.1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}