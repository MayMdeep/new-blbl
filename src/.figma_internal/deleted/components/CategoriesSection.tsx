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

export function CategoriesSection() {
  const { t } = useLanguage();
  
  const categories = [
    {
      name: t('categories.restaurants'),
      count: "120+",
      icon: Utensils,
      color: "bg-orange-100 text-orange-600"
    },
    {
      name: t('categories.clinics'),
      count: "80+",
      icon: Stethoscope,
      color: "bg-green-100 text-green-600"
    },
    {
      name: t('categories.shops'),
      count: "200+",
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600"
    },
    {
      name: t('categories.services'),
      count: "45+",
      icon: Wrench,
      color: "bg-purple-100 text-purple-600"
    },
    {
      name: t('categories.cafes'),
      count: "60+",
      icon: Coffee,
      color: "bg-amber-100 text-amber-600"
    },
    {
      name: t('categories.pharmacies'),
      count: "35+",
      icon: Pill,
      color: "bg-red-100 text-red-600"
    },
    {
      name: t('categories.automotive'),
      count: "25+",
      icon: Car,
      color: "bg-gray-100 text-gray-600"
    },
    {
      name: t('categories.beauty'),
      count: "40+",
      icon: Scissors,
      color: "bg-pink-100 text-pink-600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {t('categories.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('categories.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-200 cursor-pointer group hover:scale-105 border-0 bg-white"
              >
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold mb-1 text-sm">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    {category.count} {t('categories.title').includes('Category') ? 'businesses' : 'عمل'}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" className="rounded-full">
            {t('categories.viewAll')}
          </Button>
        </div>
      </div>
    </section>
  );
}