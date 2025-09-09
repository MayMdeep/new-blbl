import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";

export function HeroSection() {
  const { t, isRTL } = useLanguage();
  
  const categories = [
    t('categories.restaurants').split(' ')[0], // Just "مطاعم" or "Restaurants"
    t('categories.clinics').split(' ')[0], // Just "عيادات" or "Clinics"  
    t('categories.shops').split(' ')[0], // Just "متاجر" or "Shops"
    t('categories.services').split(' ')[0] // Just "خدمات" or "Services"
  ];

  return (
    <section className="relative bg-gradient-to-br from-[#2A5A3C]/10 to-[#E29C31]/10 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${isRTL ? '' : ''}`}>
          {/* Content */}
          <div className={`text-center lg:${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              {t('hero.title')}
              <span className="text-[#E29C31]"> {t('hero.titleHighlight')}</span>
            </h1>
            <p className={`text-xl text-muted-foreground mb-8 max-w-xl ${isRTL ? 'lg:mr-auto' : 'lg:ml-auto lg:mr-0'}`}>
              {t('hero.subtitle')}
            </p>

            {/* Search Form */}
            <div className={`bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto ${isRTL ? 'lg:mr-0' : 'lg:ml-0'}`}>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="relative">
                  <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5`} />
                  <Input 
                    placeholder={t('hero.searchPlaceholder')}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'} h-12`}
                  />
                </div>
                <div className="relative">
                  <MapPin className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5`} />
                  <Input 
                    placeholder={t('hero.locationPlaceholder')}
                    className={`${isRTL ? 'pr-10 text-right' : 'pl-10'} h-12`}
                  />
                </div>
              </div>
              <Button className="w-full h-12 bg-[#E29C31] hover:bg-[#E29C31]/90 text-lg">
                {t('hero.searchBtn')}
              </Button>
            </div>

            {/* Quick Categories */}
            <div className={`mt-8 text-center lg:${isRTL ? 'text-right' : 'text-left'}`}>
              <p className="text-sm text-muted-foreground mb-4">{t('hero.browseBy')}</p>
              <div className={`flex flex-wrap gap-3 justify-center lg:${isRTL ? 'justify-end' : 'justify-start'}`}>
                {categories.map((category) => (
                  <Button key={category} variant="outline" size="sm" className="rounded-full">
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`relative ${isRTL ? 'lg:order-first' : ''}`}>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1695920875764-5176cc1d6285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hc2N1cyUyMG1hcmtldCUyMHN0cmVldHxlbnwxfHx8fDE3NTU4ODA5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Damascus market street"
                className="w-full h-[400px] object-cover"
              />
            </div>
            {/* Floating cards */}
            <div className={`absolute -bottom-6 ${isRTL ? '-right-6' : '-left-6'} bg-white rounded-xl p-4 shadow-lg`}>
              <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                <div className="w-12 h-12 bg-[#E29C31]/20 rounded-full flex items-center justify-center">
                  <span className="text-[#E29C31] font-bold">500+</span>
                </div>
                <div>
                  <p className="font-semibold">{t('hero.statsText')}</p>
                  <p className="text-sm text-muted-foreground">{t('hero.statsLocation')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}