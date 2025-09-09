import { Card } from "./ui/card";
import { Search, MapPin, Star, Smartphone } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "ابحث عن الأعمال",
    description: "ابحث عن المطاعم والمتاجر والخدمات في حيك بسهولة",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: MapPin,
    title: "اختر حيك",
    description: "حدد موقعك لترى الأعمال القريبة منك مع التفاصيل الكاملة",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Star,
    title: "اقرأ التقييمات",
    description: "اطلع على تقييمات المستخدمين الآخرين وشارك تجربتك",
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    icon: Smartphone,
    title: "تواصل مباشرة",
    description: "اتصل أو احصل على الاتجاهات لزيارة العمل الذي يناسبك",
    color: "bg-purple-100 text-purple-600"
  }
];

export function HowItWorks() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            كيف يعمل بلبلد؟
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            اكتشف الأعمال المحلية في حيك بخطوات بسيطة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center relative">
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gray-200 z-0 transform -translate-x-1/2">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-[#E29C31] rounded-full"></div>
                  </div>
                )}

                <Card className="p-6 hover:shadow-lg transition-all duration-200 relative z-10 bg-white border-0">
                  <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <div className="mb-3">
                    <div className="w-8 h-8 bg-[#E29C31] text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                      {index + 1}
                    </div>
                    <h3 className="font-bold text-lg mb-2">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-[#2A5A3C] to-[#E29C31] p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">
              هل أنت صاحب عمل؟
            </h3>
            <p className="mb-6 text-lg opacity-90">
              انضم إلى بلبلد واربط عملك بالمجتمع المحلي
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#2A5A3C] px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                إضافة عملي مجاناً
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#2A5A3C] transition-colors">
                تعرف على المزايا
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}