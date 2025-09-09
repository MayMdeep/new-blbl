import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, TrendingUp, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const neighborhoods = [
  {
    name: "برزة",
    arabicName: "برزة",
    businessCount: 156,
    growth: "+23%",
    description: "حي تجاري نشط مع مجموعة متنوعة من المطاعم والمتاجر",
    image: "https://images.unsplash.com/photo-1695920875764-5176cc1d6285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hc2N1cyUyMG1hcmtldCUyMHN0cmVldHxlbnwxfHx8fDE3NTU4ODA5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    popularCategories: ["مطاعم", "مقاهي", "متاجر"],
    isPopular: true
  },
  {
    name: "قابون",
    arabicName: "قابون",
    businessCount: 89,
    growth: "+15%",
    description: "منطقة سكنية هادئة مع عيادات ومحلات تجارية متنوعة",
    image: "https://images.unsplash.com/photo-1644926766675-781c8a4d5e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWRkbGUlMjBlYXN0ZXJuJTIwYmF6YWFyfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    popularCategories: ["عيادات", "صيدليات", "خدمات"],
    isPopular: false
  },
  {
    name: "الجوبر",
    arabicName: "الجوبر",
    businessCount: 78,
    growth: "+18%",
    description: "منطقة تجارية تاريخية مع محلات تقليدية وحديثة",
    image: "https://images.unsplash.com/photo-1701896150346-aa40c6510a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWlnaGJvcmhvb2QlMjBzaG9wc3xlbnwxfHx8fDE3NTU4ODA5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    popularCategories: ["متاجر", "حرف", "تقليدية"],
    isPopular: false
  },
  {
    name: "القصور",
    arabicName: "القصور",
    businessCount: 134,
    growth: "+12%",
    description: "حي راقي مع بوتيكات ومطاعم فاخرة",
    image: "https://images.unsplash.com/photo-1604433136066-2ce6d81ffc84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMHJlc3RhdXJhbnQlMjBjYWZlfGVufDF8fHx8MTc1NTg4MDkwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    popularCategories: ["مطاعم", "بوتيك", "خدمات"],
    isPopular: true
  }
];

export function NeighborhoodSpotlight() {
  return (
    <section className="py-16 bg-gradient-to-br from-[#2A5A3C]/5 to-[#E29C31]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            الأحياء المميزة
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            استكشف الأحياء النشطة في دمشق واكتشف ما يميز كل منها
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {neighborhoods.map((neighborhood, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer relative"
            >
              {neighborhood.isPopular && (
                <div className="absolute top-3 right-3 z-10">
                  <div className="bg-[#E29C31] text-white px-2 py-1 rounded-full text-xs font-medium">
                    شائع
                  </div>
                </div>
              )}

              <div className="relative">
                <ImageWithFallback
                  src={neighborhood.image}
                  alt={neighborhood.arabicName}
                  className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 right-3 text-white">
                  <h3 className="font-bold text-lg">{neighborhood.arabicName}</h3>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-1" />
                    {neighborhood.businessCount} عمل
                  </div>
                  <div className="flex items-center text-sm text-green-600">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {neighborhood.growth}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {neighborhood.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {neighborhood.popularCategories.map((category, catIndex) => (
                    <span 
                      key={catIndex}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <Button variant="outline" className="w-full" size="sm">
                  استكشف {neighborhood.arabicName}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button className="bg-[#2A5A3C] hover:bg-[#2A5A3C]/90 rounded-full">
            عرض جميع الأحياء
          </Button>
        </div>
      </div>
    </section>
  );
}