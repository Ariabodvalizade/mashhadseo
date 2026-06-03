import { Code2, Globe, Phone, MapPin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 text-white py-16" itemScope itemType="https://schema.org/WPFooter">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div itemScope itemType="https://schema.org/Organization">
            <a href="#home" className="flex items-center gap-2 mb-6" itemProp="url">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-xl text-white" itemProp="name">مشهد</span>
                <span className="font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">سئو</span>
                <Globe className="h-4 w-4 text-blue-400" />
              </div>
            </a>
            <p className="text-slate-400 leading-relaxed mb-6" itemProp="description">
              تیم متخصص <strong>خدمات سئو مشهد</strong> و <strong>طراحی وبسایت مشهد</strong> با بیش از ۸ سال تجربه. هزینه طراحی وبسایت مشهد از ۱۰ میلیون تومان.
            </p>
            <a 
              href="https://t.me/AriabodValizadeSEO" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              aria-label="تلگرام مشهد سئو"
            >
              <Send className="h-5 w-5" />
              <span>پیام در تلگرام</span>
            </a>
          </div>

          {/* Quick Links */}
          <nav aria-label="لینک‌های سریع">
            <h4 className="font-semibold text-white mb-6">دسترسی سریع</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-400 hover:text-blue-400 transition-colors">صفحه اصلی</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">خدمات سئو مشهد</a></li>
              <li><a href="#team" className="text-slate-400 hover:text-blue-400 transition-colors">تیم ما</a></li>
              <li><a href="#portfolio" className="text-slate-400 hover:text-blue-400 transition-colors">نمونه کارها</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-blue-400 transition-colors">تماس با ما</a></li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="خدمات">
            <h4 className="font-semibold text-white mb-6">خدمات ما</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">طراحی وبسایت مشهد</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">طراحی وبسایت فروشگاهی مشهد</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">سئو ارگانیک مشهد</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">هزینه سئو مشهد</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-blue-400 transition-colors">وب اپلیکیشن</a></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div itemScope itemType="https://schema.org/LocalBusiness">
            <h4 className="font-semibold text-white mb-6">تماس با ما</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-blue-400" />
                </div>
                <a href="tel:09330777200" className="hover:text-blue-400 transition-colors" itemProp="telephone" dir="ltr">۰۹۳۳۰۷۷۷۲۰۰</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                  <Send className="h-5 w-5 text-blue-400" />
                </div>
                <a href="https://t.me/AriabodValizadeSEO" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">@AriabodValizadeSEO</a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-blue-400" />
                </div>
                <span itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                  <span itemProp="addressLocality">مشهد</span>، <span itemProp="addressCountry">ایران</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700/50 pt-8 text-center text-slate-500">
          <p>© ۱۴۰۳ <a href="https://mashhadseo.net" className="hover:text-blue-400">مشهد سئو</a> - خدمات سئو مشهد و طراحی وبسایت مشهد - تمامی حقوق محفوظ است</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
