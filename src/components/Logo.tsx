import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import LogoImg from '../assets/Logo.png'; // import the logo image

export function Logo() {
  const { language } = useLanguage();

  return (
    <motion.div
      className="flex items-center cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Logo Image with hover animation */}

        <img
          src={LogoImg}
          alt="Belbalad Logo"
          className="w-24 h-24 -my-2 object-contain"
        />
      {/* </motion.div> */}


    </motion.div>
  );
}
