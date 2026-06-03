import { ArrowLeft, Code2, LineChart, Phone, ShieldCheck, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-24 pb-16" itemScope itemType="https://schema.org/WebPage">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-[620px] h-[620px] -translate-x-1/2 -translate-y-1/2 bg-blue-100/20 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* متن */}
          <div className="text-center lg:text-right order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 border border-blue-100 rounded-full mb-6 shadow-sm shadow-blue-100/60">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-bold text-blue-700">بیش از ۸ سال تجربه در خدمات سئو مشهد و طراحی وبسایت</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight" itemProp="headline">
              <span className="text-gradient-gold">سئو مشهد</span> و طراحی وبسایت حرفه‌ای
            </h1>
            <p className="text-base md:text-xl text-slate-600 mb-8 leading-9" itemProp="description">
              <strong>مشهد سئو</strong> ارائه‌دهنده بهترین <strong>خدمات سئو مشهد</strong> و <strong>طراحی وبسایت مشهد</strong>. 
              طراحی سایت شرکتی و فروشگاهی با وردپرس و ری‌اکت، همراه با سئو تکنیکال، محتوا و مسیر رشد قابل اندازه‌گیری.
            </p>

            {/* دکمه‌های CTA */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="tel:09330777200"
                className="px-8 py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/25"
                itemProp="telephone"
              >
                <Phone className="h-5 w-5" />
                ۰۹۳۳۰۷۷۷۲۰۰
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 bg-white text-blue-700 rounded-xl font-bold border-2 border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                درخواست مشاوره رایگان
                <ArrowLeft className="h-5 w-5" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mt-12">
              {[
                ['+۸', 'سال تجربه'],
                ['+۵۰', 'پروژه موفق'],
                ['۹۱۷K', 'کلیک ارگانیک'],
                ['۳', 'کشور فعال'],
              ].map(([value, label]) => (
                <div key={label} className="bg-white/70 border border-blue-100 rounded-2xl p-4 text-center lg:text-right shadow-sm shadow-blue-100/40">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600">{value}</div>
                  <div className="text-xs text-slate-500 mt-1">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-3 text-sm text-slate-600">
              {[
                [ShieldCheck, 'سئو تکنیکال'],
                [Code2, 'React و وردپرس'],
                [LineChart, 'گزارش رشد'],
              ].map(([Icon, label]) => (
                <span key={label as string} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-blue-600" />
                  {label as string}
                </span>
              ))}
            </div>
          </div>

          {/* تصویر */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl blur-2xl opacity-20 scale-95"></div>
              <img
                src="/Ariabod-Valizade.webp"
                alt="آریابد ولی‌زاده - متخصص سئو مشهد و طراحی وبسایت"
                className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Senior Developer</p>
                    <p className="text-sm text-slate-500">SEO Strategist</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-5 -left-4 bg-white/95 rounded-2xl shadow-xl p-4 border border-blue-100 hidden md:block">
                <div className="text-2xl font-bold text-blue-600">۹۱۷K</div>
                <div className="text-xs text-slate-500">کلیک ارگانیک واقعی</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
