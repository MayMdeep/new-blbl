import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';

export function Logo() {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      className="flex items-center cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Logo Icon with Animation */}
      <motion.div 
        className="relative mr-3"
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.5 }}
      >
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background Circle with Gradient */}
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-deep-blue)" />
              <stop offset="50%" stopColor="var(--color-damascus-gold)" />
              <stop offset="100%" stopColor="var(--color-aleppo-orange)" />
            </linearGradient>
            <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-damascus-gold)" />
              <stop offset="100%" stopColor="var(--color-terracotta)" />
            </linearGradient>
          </defs>
          
          <motion.circle 
            cx="24" 
            cy="24" 
            r="24" 
            fill="url(#bgGradient)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          />
          
          {/* Market Buildings/Stalls */}
          <motion.g
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <rect x="8" y="20" width="7" height="16" fill="url(#buildingGradient)" rx="1.5" />
            <rect x="17" y="17" width="7" height="19" fill="url(#buildingGradient)" rx="1.5" />
            <rect x="26" y="22" width="7" height="14" fill="url(#buildingGradient)" rx="1.5" />
            <rect x="35" y="19" width="6" height="17" fill="url(#buildingGradient)" rx="1.5" />
          </motion.g>
          
          {/* Rooftops */}
          <motion.g
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <polygon points="8,20 11.5,15 15,20" fill="var(--color-deep-blue)" />
            <polygon points="17,17 20.5,12 24,17" fill="var(--color-deep-blue)" />
            <polygon points="26,22 29.5,17 33,22" fill="var(--color-deep-blue)" />
            <polygon points="35,19 38,14 41,19" fill="var(--color-deep-blue)" />
          </motion.g>
          
          {/* Windows/Doors */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.3 }}
          >
            <rect x="9.5" y="26" width="4" height="6" fill="var(--color-deep-blue)" rx="0.5" />
            <rect x="18.5" y="23" width="4" height="6" fill="var(--color-deep-blue)" rx="0.5" />
            <rect x="27.5" y="28" width="4" height="6" fill="var(--color-deep-blue)" rx="0.5" />
            <rect x="36" y="25" width="4" height="6" fill="var(--color-deep-blue)" rx="0.5" />
          </motion.g>
          
          {/* Decorative Market Elements */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, duration: 0.3, type: "spring" }}
          >
            <circle cx="11.5" cy="23" r="1.5" fill="var(--color-damascus-gold)" opacity="0.9" />
            <circle cx="20.5" cy="20" r="1.5" fill="var(--color-damascus-gold)" opacity="0.9" />
            <circle cx="29.5" cy="25" r="1.5" fill="var(--color-damascus-gold)" opacity="0.9" />
            <circle cx="38" cy="22" r="1.5" fill="var(--color-damascus-gold)" opacity="0.9" />
          </motion.g>
          
          {/* Connection Lines */}
          <motion.g
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <path d="M15 26 L17 23" stroke="var(--color-damascus-gold)" strokeWidth="1.5" opacity="0.7" />
            <path d="M24 23 L26 25" stroke="var(--color-damascus-gold)" strokeWidth="1.5" opacity="0.7" />
            <path d="M33 25 L35 22" stroke="var(--color-damascus-gold)" strokeWidth="1.5" opacity="0.7" />
          </motion.g>
        </svg>
      </motion.div>
      
      {/* Logo Text */}
      <div>
        <motion.h1 
          className="text-3xl font-bold leading-none"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className="bg-gradient-to-r from-deep-blue via-damascus-gold to-aleppo-orange bg-clip-text text-transparent">
            {language === 'ar' ? 'بلبــلد' : 'Blbalad'}
          </span>
        </motion.h1>
        <motion.p 
          className="text-xs text-muted-foreground mt-1 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {language === 'ar' ? 'اكتشف حيّك' : 'Discover Local'}
        </motion.p>
      </div>
    </motion.div>
  );
}