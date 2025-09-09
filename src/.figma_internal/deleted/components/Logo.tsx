import { useLanguage } from './LanguageContext';

export function Logo() {
  const { language } = useLanguage();
  
  return (
    <div className="flex items-center">
      {/* Logo Icon */}
      <div className="relative mr-3">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Circle */}
          <circle cx="20" cy="20" r="20" fill="#2A5A3C" />
          
          {/* Market Stalls/Buildings */}
          <rect x="8" y="18" width="6" height="14" fill="#E29C31" rx="1" />
          <rect x="16" y="15" width="6" height="17" fill="#E29C31" rx="1" />
          <rect x="24" y="20" width="6" height="12" fill="#E29C31" rx="1" />
          
          {/* Rooftops */}
          <polygon points="8,18 11,14 14,18" fill="#2A5A3C" />
          <polygon points="16,15 19,11 22,15" fill="#2A5A3C" />
          <polygon points="24,20 27,16 30,20" fill="#2A5A3C" />
          
          {/* Windows/Doors */}
          <rect x="9.5" y="24" width="3" height="4" fill="#2A5A3C" rx="0.5" />
          <rect x="17.5" y="21" width="3" height="4" fill="#2A5A3C" rx="0.5" />
          <rect x="25.5" y="26" width="3" height="4" fill="#2A5A3C" rx="0.5" />
          
          {/* Small decorative elements (representing market goods) */}
          <circle cx="11" cy="21" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="19" cy="18" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="27" cy="23" r="1" fill="#ffffff" opacity="0.8" />
          
          {/* Connection lines (representing community) */}
          <path d="M14 24 L16 21" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
          <path d="M22 21 L24 23" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        </svg>
      </div>
      
      {/* Logo Text */}
      <div>
        <h1 className="text-2xl font-bold text-[#2A5A3C] leading-none">
          {language === 'ar' ? 'بلبــلد' : 'Blbalad'}
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          {language === 'ar' ? 'اكتشف حيّك' : 'Discover Local'}
        </p>
      </div>
    </div>
  );
}