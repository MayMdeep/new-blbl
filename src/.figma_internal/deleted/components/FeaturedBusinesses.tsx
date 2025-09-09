import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, MapPin, Clock, Phone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "./LanguageContext";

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
      description: language === 'ar' ? "أطباق شامية تقليدية في أجواء عائلية دافئة" : "Traditional Syrian dishes in a warm family atmosphere",
      image: "https://images.unsplash.com/photo-1604433136066-2ce6d81ffc84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMHJlc3RhdXJhbnQlMjBjYWZlfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "9:00 ص - 11:00 م" : "9:00 AM - 11:00 PM",
      isOpen: true,
      hasOffer: true
    },
    {
      id: 2,
      name: language === 'ar' ? "عيادة د. أحمد محمود" : "Dr. Ahmad Mahmoud Clinic",
      category: language === 'ar' ? "عيادات" : "Clinics",
      neighborhood: language === 'ar' ? "قابون" : "Qaboun",
      rating: 4.9,
      reviews: 89,
      description: language === 'ar' ? "استشاري أمراض القلب والأوعية الدموية" : "Cardiovascular diseases consultant",
      image: "https://images.unsplash.com/photo-1644926766675-781c8a4d5e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwYmF6YWFyfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "8:00 ص - 4:00 م" : "8:00 AM - 4:00 PM",
      isOpen: false,
      hasOffer: false
    },
    {
      id: 3,
      name: language === 'ar' ? "بوتيك الأناقة" : "Elegance Boutique",
      category: language === 'ar' ? "متاجر" : "Shops",
      neighborhood: language === 'ar' ? "الجوبر" : "Jobar",
      rating: 4.7,
      reviews: 67,
      description: language === 'ar' ? "أحدث صيحات الموضة النسائية بأسعار مناسبة" : "Latest women's fashion trends at affordable prices",
      image: "https://images.unsplash.com/photo-1701896150346-aa40c6510a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWlnaGJvcmhvb2QlMjBzaG9wc3xlbnwxfHx8fDE3NTU4ODA5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      hours: language === 'ar' ? "10:00 ص - 8:00 م" : "10:00 AM - 8:00 PM",
      isOpen: true,
      hasOffer: true
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {t('featured.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('featured.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBusinesses.map((business) => (
            <Card key={business.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="relative">
                <ImageWithFallback
                  src={business.image}
                  alt={business.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {business.hasOffer && (
                  <Badge className="absolute top-3 right-3 bg-[#E29C31] hover:bg-[#E29C31] text-white">
                    {t('featured.specialOffer')}
                  </Badge>
                )}
                <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${
                  business.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {business.isOpen ? t('featured.open') : t('featured.closed')}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{business.name}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1" />
                      {business.neighborhood}
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {business.category}
                  </Badge>
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {business.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-semibold mr-1">{business.rating}</span>
                    <span className="text-muted-foreground text-sm">({business.reviews})</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-1" />
                    {business.hours}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-[#2A5A3C] hover:bg-[#2A5A3C]/90">
                    {t('featured.viewDetails')}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" className="rounded-full">
            {t('featured.viewMore')}
          </Button>
        </div>
      </div>
    </section>
  );
}