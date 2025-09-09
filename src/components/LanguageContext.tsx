import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations = {
  ar: {
    // Header
    'nav.home': 'الرئيسية',
    'nav.businesses': 'الأعمال',
    'nav.neighborhoods': 'الأحياء',
    'nav.about': 'حول',
    'btn.login': 'تسجيل الدخول',
    'btn.addBusiness': 'إضافة عملك',
    
    // Hero Section
    'hero.title': 'أحدث العروض ',
    'hero.titleHighlight': 'قريبة منك',
    'hero.subtitle': 'منصة اكتشاف الأعمال المحلية التي تربط التجار السوريين بمجتمعاتهم',
    'hero.searchPlaceholder': 'ماذا تبحث عنه؟',
    'hero.locationPlaceholder': 'أين؟ (الحي)',
    'hero.searchBtn': 'ابحث الآن',
    'hero.browseBy': 'أو تصفح حسب الفئة:',
    'hero.statsText': 'عمل محلي',
    'hero.statsLocation': 'في دمشق',
    
    // Categories
    'categories.title': 'تصفح حسب الفئة',
    'categories.subtitle': 'اكتشف مجموعة متنوعة من الأعمال المحلية في حيك',
    'categories.restaurants': 'مطاعم ومقاهي',
    'categories.clinics': 'عيادات ومراكز طبية',
    'categories.shops': 'متاجر ومحلات',
    'categories.services': 'خدمات تقنية',
    'categories.cafes': 'مقاهي شعبية',
    'categories.pharmacies': 'صيدليات',
    'categories.automotive': 'خدمات سيارات',
    'categories.beauty': 'صالونات تجميل',
    'categories.viewAll': 'عرض جميع الفئات',
    
    // Featured Businesses
    'featured.title': 'الأعمال المميزة',
    'featured.subtitle': 'اكتشف أفضل الأعمال المحلية المختارة بعناية في حيك',
    'featured.specialOffer': 'عرض خاص',
    'featured.open': 'مفتوح',
    'featured.closed': 'مغلق',
    'featured.viewDetails': 'عرض التفاصيل',
    'featured.viewMore': 'عرض المزيد من الأعمال',
    
    // Neighborhoods
    'neighborhoods.title': 'الأحياء المميزة',
    'neighborhoods.subtitle': 'استكشف الأحياء النشطة في دمشق واكتشف ما يميز كل منها',
    'neighborhoods.popular': 'شائع',
    'neighborhoods.explore': 'استكشف',
    'neighborhoods.viewAll': 'عرض جميع الأحياء',
    
    // Offers
    'offers.title': 'العروض والتخفيضات',
    'offers.subtitle': 'لا تفوت هذه العروض الحصرية من الأعمال المحلية في حيك',
    'offers.hotDeal': '🔥 عرض ساخن',
    'offers.discount': 'خصم',
    'offers.validUntil': 'ساري حتى',
    'offers.timeLeft': 'متبقي',
    'offers.getOffer': 'استفد من العرض',
    'offers.viewAll': 'عرض جميع العروض',
    
    // How It Works
    'howItWorks.title': 'كيف يعمل بلبلد؟',
    'howItWorks.subtitle': 'اكتشف الأعمال المحلية في حيك بخطوات بسيطة',
    'howItWorks.step1.title': 'ابحث عن الأعمال',
    'howItWorks.step1.desc': 'ابحث عن المطاعم والمتاجر والخدمات في حيك بسهولة',
    'howItWorks.step2.title': 'اختر حيك',
    'howItWorks.step2.desc': 'حدد موقعك لترى الأعمال القريبة منك مع التفاصيل الكاملة',
    'howItWorks.step3.title': 'اقرأ التقييمات',
    'howItWorks.step3.desc': 'اطلع على تقييمات المستخدمين الآخرين وشارك تجربتك',
    'howItWorks.step4.title': 'تواصل مباشرة',
    'howItWorks.step4.desc': 'اتصل أو احصل على الاتجاهات لزيارة العمل الذي يناسبك',
    'howItWorks.businessOwner': 'هل أنت صاحب عمل؟',
    'howItWorks.businessDesc': 'انضم إلى بلبلد واربط عملك بالمجتمع المحلي',
    'howItWorks.addBusinessFree': 'إضافة عملي مجاناً',
    'howItWorks.learnMore': 'تعرف على المزايا',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.businesses': 'Businesses',
    'nav.neighborhoods': 'Neighborhoods',
    'nav.about': 'About',
    'btn.login': 'Login',
    'btn.addBusiness': 'Add Your Business',
    
    // Hero Section
    'hero.title': 'Discover',
    'hero.titleHighlight': 'Local Businesses',
    'hero.subtitle': 'A local business discovery platform connecting Syrian merchants with their communities',
    'hero.searchPlaceholder': 'What are you looking for?',
    'hero.locationPlaceholder': 'Where? (Neighborhood)',
    'hero.searchBtn': 'Search Now',
    'hero.browseBy': 'Or browse by category:',
    'hero.statsText': 'Local Businesses',
    'hero.statsLocation': 'in Damascus',
    
    // Categories
    'categories.title': 'Browse by Category',
    'categories.subtitle': 'Discover a variety of local businesses in your neighborhood',
    'categories.restaurants': 'Restaurants & Cafes',
    'categories.clinics': 'Medical Clinics',
    'categories.shops': 'Shops & Stores',
    'categories.services': 'Tech Services',
    'categories.cafes': 'Traditional Cafes',
    'categories.pharmacies': 'Pharmacies',
    'categories.automotive': 'Automotive Services',
    'categories.beauty': 'Beauty Salons',
    'categories.viewAll': 'View All Categories',
    
    // Featured Businesses
    'featured.title': 'Featured Businesses',
    'featured.subtitle': 'Discover the best local businesses carefully selected in your neighborhood',
    'featured.specialOffer': 'Special Offer',
    'featured.open': 'Open',
    'featured.closed': 'Closed',
    'featured.viewDetails': 'View Details',
    'featured.viewMore': 'View More Businesses',
    
    // Neighborhoods
    'neighborhoods.title': 'Featured Neighborhoods',
    'neighborhoods.subtitle': 'Explore active neighborhoods in Damascus and discover what makes each unique',
    'neighborhoods.popular': 'Popular',
    'neighborhoods.explore': 'Explore',
    'neighborhoods.viewAll': 'View All Neighborhoods',
    
    // Offers
    'offers.title': 'Offers & Discounts',
    'offers.subtitle': 'Don\'t miss these exclusive offers from local businesses in your neighborhood',
    'offers.hotDeal': '🔥 Hot Deal',
    'offers.discount': 'OFF',
    'offers.validUntil': 'Valid until',
    'offers.timeLeft': 'Left',
    'offers.getOffer': 'Get Offer',
    'offers.viewAll': 'View All Offers',
    
    // How It Works
    'howItWorks.title': 'How Blbalad Works?',
    'howItWorks.subtitle': 'Discover local businesses in your neighborhood with simple steps',
    'howItWorks.step1.title': 'Search for Businesses',
    'howItWorks.step1.desc': 'Easily search for restaurants, shops, and services in your neighborhood',
    'howItWorks.step2.title': 'Choose Your Area',
    'howItWorks.step2.desc': 'Set your location to see nearby businesses with complete details',
    'howItWorks.step3.title': 'Read Reviews',
    'howItWorks.step3.desc': 'Check reviews from other users and share your own experience',
    'howItWorks.step4.title': 'Connect Directly',
    'howItWorks.step4.desc': 'Call or get directions to visit the business that suits you',
    'howItWorks.businessOwner': 'Are you a business owner?',
    'howItWorks.businessDesc': 'Join Blbalad and connect your business with the local community',
    'howItWorks.addBusinessFree': 'Add My Business Free',
    'howItWorks.learnMore': 'Learn About Benefits',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} className={isRTL ? 'text-right' : 'text-left'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}