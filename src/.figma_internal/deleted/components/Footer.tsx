import { Separator } from "./ui/separator";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2A5A3C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              بلبــلد
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              منصة اكتشاف الأعمال المحلية التي تربط التجار السوريين بمجتمعاتهم
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 hover:text-[#E29C31] cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-[#E29C31] cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-[#E29C31] cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">الرئيسية</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">الأعمال</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">الأحياء</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">العروض</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">حول بلبلد</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-lg mb-4">الفئات الشائعة</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">مطاعم ومقاهي</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">عيادات طبية</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">متاجر ومحلات</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">خدمات تقنية</a></li>
              <li><a href="#" className="hover:text-[#E29C31] transition-colors">صيدليات</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#E29C31]" />
                <span>info@blbalad.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#E29C31]" />
                <span>+963 11 123 4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-[#E29C31]" />
                <span>دمشق، سوريا</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-600" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-300 text-sm mb-4 md:mb-0">
            © 2025 بلبلد. جميع الحقوق محفوظة.
          </div>
          <div className="flex space-x-6 text-sm text-gray-300">
            <a href="#" className="hover:text-[#E29C31] transition-colors">الخصوصية</a>
            <a href="#" className="hover:text-[#E29C31] transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-[#E29C31] transition-colors">المساعدة</a>
          </div>
        </div>
      </div>
    </footer>
  );
}