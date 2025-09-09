import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, Tag, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const offers = [
  {
    id: 1,
    title: "خصم 25% على جميع الوجبات",
    businessName: "مطعم الدمشقي",
    neighborhood: "برزة",
    description: "عرض خاص على جميع أطباق المطبخ الشامي التقليدي",
    discount: "25%",
    validUntil: "31 كانون الثاني",
    image: "https://images.unsplash.com/photo-1604433136066-2ce6d81ffc84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMHJlc3RhdXJhbnQlMjBjYWZlfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "مطاعم",
    timeLeft: "3 أيام",
    isHot: true
  },
  {
    id: 2,
    title: "فحص طبي مجاني",
    businessName: "عيادة الرعاية الطبية",
    neighborhood: "قابون",
    description: "فحص شامل مجاني للمرضى الجدد مع استشارة طبية",
    discount: "مجاني",
    validUntil: "15 شباط",
    image: "https://images.unsplash.com/photo-1644926766675-781c8a4d5e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwYmF6YWFyfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "عيادات",
    timeLeft: "أسبوعين",
    isHot: false
  },
  {
    id: 3,
    title: "تخفيضات الشتاء - حتى 50%",
    businessName: "بوتيك الأناقة",
    neighborhood: "الجوبر",
    description: "تخفيضات كبيرة على مجموعة الشتاء للرجال والنساء",
    discount: "50%",
    validUntil: "28 شباط",
    image: "https://images.unsplash.com/photo-1701896150346-aa40c6510a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWlnaGJvcmhvb2QlMjBzaG9wc3xlbnwxfHx8fDE3NTU4ODA5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "متاجر",
    timeLeft: "شهر",
    isHot: true
  }
];

export function PromotionalOffers() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            العروض والتخفيضات
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            لا تفوت هذه العروض الحصرية من الأعمال المحلية في حيك
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer relative">
              {offer.isHot && (
                <div className="absolute top-3 right-3 z-10">
                  <Badge className="bg-red-500 hover:bg-red-500 text-white animate-pulse">
                    🔥 عرض ساخن
                  </Badge>
                </div>
              )}

              <div className="relative">
                <ImageWithFallback
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 right-3">
                  <div className="bg-[#E29C31] text-white px-3 py-2 rounded-lg">
                    <span className="font-bold text-lg">{offer.discount}</span>
                    <span className="text-sm block">خصم</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg mb-1 line-clamp-1">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground">{offer.businessName}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {offer.category}
                  </Badge>
                </div>

                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  {offer.neighborhood}
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {offer.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      ساري حتى {offer.validUntil}
                    </div>
                    <div className="flex items-center text-orange-600">
                      <Tag className="w-4 h-4 mr-1" />
                      متبقي {offer.timeLeft}
                    </div>
                  </div>

                  <Button className="w-full bg-[#E29C31] hover:bg-[#E29C31]/90">
                    استفد من العرض
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" className="rounded-full">
            عرض جميع العروض
          </Button>
        </div>
      </div>
    </section>
  );
}