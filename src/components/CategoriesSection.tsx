import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { 
  Utensils, 
  Stethoscope, 
  ShoppingBag, 
  Wrench,
  Coffee,
  Pill,
  Car,
  Scissors
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { motion } from "motion/react";

export function CategoriesSection() {
  const { t } = useLanguage();
  
  const categories = [
    {
      name: t('categories.restaurants'),
      count: "120+",
      icon: Utensils,
      color: "bg-aleppo-orange/10 text-aleppo-orange",
      gradient: "from-aleppo-orange/20 to-terracotta/20"
    },
    {
      name: t('categories.clinics'),
      count: "80+",
      icon: Stethoscope,
      color: "bg-deep-blue/10 text-deep-blue",
      gradient: "from-deep-blue/20 to-damascus-gold/20"
    },
    {
      name: t('categories.shops'),
      count: "200+",
      icon: ShoppingBag,
      color: "bg-damascus-gold/10 text-damascus-gold",
      gradient: "from-damascus-gold/20 to-stone-beige/20"
    },
    {
      name: t('categories.services'),
      count: "45+",
      icon: Wrench,
      color: "bg-olive-green/10 text-olive-green",
      gradient: "from-olive-green/20 to-terracotta/20"
    },
    {
      name: t('categories.cafes'),
      count: "60+",
      icon: Coffee,
      color: "bg-terracotta/10 text-terracotta",
      gradient: "from-terracotta/20 to-aleppo-orange/20"
    },
    {
      name: t('categories.pharmacies'),
      count: "35+",
      icon: Pill,
      color: "bg-red-100 text-red-600",
      gradient: "from-red-100 to-pink-100"
    },
    {
      name: t('categories.automotive'),
      count: "25+",
      icon: Car,
      color: "bg-gray-100 text-gray-600",
      gradient: "from-gray-100 to-slate-100"
    },
    {
      name: t('categories.beauty'),
      count: "40+",
      icon: Scissors,
      color: "bg-pink-100 text-pink-600",
      gradient: "from-pink-100 to-rose-100"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white via-stone-beige/30 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(212,165,116,0.5)_1px,transparent_0)] bg-[size:24px_24px]" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Animation */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-deep-blue via-damascus-gold to-aleppo-orange bg-clip-text text-transparent">
              {t('categories.title')}
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl lg:text-2xl text-charcoal/70 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('categories.subtitle')}
          </motion.p>
        </motion.div>

        {/* Categories Grid with Stagger Animation */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                whileHover={{ 
                  y: -8,
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="relative overflow-hidden p-8 hover:shadow-2xl transition-all duration-500 cursor-pointer group border-0 bg-white/80 backdrop-blur-sm rounded-3xl">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative text-center">
                    <motion.div 
                      className={`w-20 h-20 rounded-3xl ${category.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <IconComponent className="w-10 h-10" />
                    </motion.div>
                    
                    <h3 className="font-bold text-lg mb-2 text-deep-blue group-hover:text-charcoal transition-colors duration-300">
                      {category.name}
                    </h3>
                    
                    <motion.p 
                      className="text-muted-foreground text-sm"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {category.count} {t('categories.title').includes('Category') ? 'businesses' : 'عمل'}
                    </motion.p>
                  </div>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-damascus-gold/30 transition-all duration-300" />
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action with Animation */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              variant="outline" 
              className="rounded-full border-2 border-damascus-gold text-damascus-gold hover:bg-damascus-gold hover:text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              {t('categories.viewAll')}
              <motion.span
                className="ml-2 inline-block"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}