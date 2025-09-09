import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, MapPin, Clock, Phone, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";
import { motion } from "motion/react";

export function FeaturedBusinesses() {
  const { t, language } = useLanguage();
  
  const featuredBusinesses = [
    {
      id: 1,
      name: language === 'ar' ? "مطعم الشام الأصيل" : "Authentic Sham Restaurant",
      category: language === 'ar' ? "مطاعم" : "Restaurants",
      neighborhood: language === 'ar' ? "برزة" : "Barzeh",
      rating: 4.8,
      reviews: 124,
      description: language === 'ar' ? "أطباق شامية تقليدية في أجواء عائلية دافئة مع خدمة ممتازة" : "Traditional Syrian dishes in a warm family atmosphere with excellent service",
      image: "https://images.unsplash.com/photo-1558013050-f8c7dd257fe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeXJpYW4lMjByZXN0YXVyYW50JTIwb3duZXJ8ZW58MXx8fHwxNzU1ODgzMDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "9:00 ص - 11:00 م" : "9:00 AM - 11:00 PM",
      isOpen: true,
      hasOffer: true,
      likes: 89
    },
    {
      id: 2,
      name: language === 'ar' ? "عيادة د. أحمد محمود" : "Dr. Ahmad Mahmoud Clinic",
      category: language === 'ar' ? "عيادات" : "Clinics",
      neighborhood: language === 'ar' ? "قابون" : "Qaboun",
      rating: 4.9,
      reviews: 89,
      description: language === 'ar' ? "استشاري أمراض القلب والأوعية الدموية مع خبرة 15 عاماً" : "Cardiovascular diseases consultant with 15 years experience",
      image: "https://images.unsplash.com/photo-1737275859869-dd67883405be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hc2N1cyUyMHNwaWNlJTIwbWFya2V0fGVufDF8fHx8MTc1NTg4MzA1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "8:00 ص - 4:00 م" : "8:00 AM - 4:00 PM",
      isOpen: false,
      hasOffer: false,
      likes: 67
    },
    {
      id: 3,
      name: language === 'ar' ? "قهوة دمشق" : "Damascus Coffee",
      category: language === 'ar' ? "مقاهي" : "Cafes",
      neighborhood: language === 'ar' ? "الجوبر" : "Jobar",
      rating: 4.7,
      reviews: 67,
      description: language === 'ar' ? "قهوة عربية أصيلة مع حلويات شرقية تقليدية في أجواء راقية" : "Authentic Arabic coffee with traditional Eastern sweets in elegant atmosphere",
      image: "https://images.unsplash.com/photo-1705768300072-bb6a0cbb0e73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwY2FmZXxlbnwxfHx8fDE3NTU4ODMwNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "7:00 ص - 12:00 ص" : "7:00 AM - 12:00 AM",
      isOpen: true,
      hasOffer: true,
      likes: 142
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-stone-beige/20 via-white to-damascus-gold/10 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-damascus-gold rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-deep-blue rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-deep-blue via-damascus-gold to-aleppo-orange bg-clip-text text-transparent">
              {t('featured.title')}
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl lg:text-2xl text-charcoal/70 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('featured.subtitle')}
          </motion.p>
        </motion.div>

        {/* Business Cards */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {featuredBusinesses.map((business) => (
            <motion.div
              key={business.id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 group cursor-pointer border-0 rounded-3xl bg-white/90 backdrop-blur-sm">
                <div className="relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <ImageWithFallback
                      src={business.image}
                      alt={business.name}
                      className="w-full h-64 object-cover"
                    />
                  </motion.div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    {business.hasOffer && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                      >
                        <Badge className="bg-aleppo-orange hover:bg-aleppo-orange text-white px-3 py-1 rounded-full font-medium shadow-lg">
                          {t('featured.specialOffer')}
                        </Badge>
                      </motion.div>
                    )}
                    
                    <motion.div
                      className={`px-3 py-1 rounded-full text-sm font-medium shadow-lg ${
                        business.isOpen 
                          ? 'bg-olive-green text-white' 
                          : 'bg-red-500 text-white'
                      }`}
                      animate={{ 
                        scale: business.isOpen ? [1, 1.05, 1] : 1 
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: business.isOpen ? Infinity : 0 
                      }}
                    >
                      {business.isOpen ? t('featured.open') : t('featured.closed')}
                    </motion.div>
                  </div>

                  {/* Heart Icon */}
                  <motion.button
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart className="w-5 h-5 text-red-500" />
                  </motion.button>
                </div>

                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl mb-2 text-deep-blue line-clamp-1">
                        {business.name}
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1 text-damascus-gold" />
                        {business.neighborhood}
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs bg-damascus-gold/10 text-damascus-gold font-medium">
                      {business.category}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed">
                    {business.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-damascus-gold fill-current" />
                      <span className="font-bold mr-2 text-deep-blue">{business.rating}</span>
                      <span className="text-muted-foreground text-sm">({business.reviews})</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1 text-olive-green" />
                      {business.hours}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <motion.div 
                      className="flex-1"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full bg-gradient-to-r from-deep-blue to-damascus-gold hover:from-damascus-gold hover:to-deep-blue text-white rounded-xl transition-all duration-300">
                        {t('featured.viewDetails')}
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="border-damascus-gold text-damascus-gold hover:bg-damascus-gold hover:text-white rounded-xl transition-all duration-300"
                      >
                        <Phone className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </div>

                  {/* Likes */}
                  <motion.div 
                    className="mt-4 flex items-center justify-center text-xs text-muted-foreground"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Heart className="w-3 h-3 mr-1 text-red-500" />
                    {business.likes} {language === 'ar' ? 'إعجاب' : 'likes'}
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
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
              className="rounded-full border-2 border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {t('featured.viewMore')}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}