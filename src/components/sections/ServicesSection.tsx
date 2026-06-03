import { Globe, Code2, Search, Rocket, Zap, Shield, Check, ArrowLeft } from 'lucide-react';

const ServicesSection = () => {
  const webDesignServices = [
    {
      title: 'طراحی وبسایت وردپرسی شرکتی مشهد',
      price: '۱۰ تا ۴۰ میلیون تومان',
      description: 'هزینه طراحی وبسایت مشهد بر اساس نیاز مشتری و پیچیدگی پروژه',
      icon: Globe,
    },
    {
      title: 'طراحی وبسایت فروشگاهی مشهد',
      price: '۱۵ تا ۵۰ میلیون تومان',
      description: 'فروشگاه آنلاین کامل با ووکامرس - طراحی وبسایت فروشگاهی مشهد',
      icon: Globe,
    },
    {
      title: 'طراحی سایت ری‌اکت شرکتی',
      price: 'از ۳۰ میلیون تومان',
      description: 'سایت مدرن و سریع با تکنولوژی React - طراحی وبسایت مشهد',
      icon: Code2,
    },
    {
      title: 'طراحی سایت ری‌اکت فروشگاهی',
      price: 'از ۷۰ میلیون تومان',
      description: 'وب اپلیکیشن فروشگاهی پیشرفته مشهد',
      icon: Code2,
    },
  ];

  const seoPlans = [
    {
      title: 'خدمات سئو مشهد - پلن اول',
      price: '۸ میلیون تومان',
      period: 'ماهانه',
      features: [
        'تحقیق کلمات کلیدی',
        'بهینه‌سازی تکنیکال وبسایت',
        'بهبود سرعت و امنیت',
        '۱۰ مقاله سئو محور (۱۰۰۰-۱۲۰۰ کلمه)',
        'تصاویر اختصاصی',
        'لینک‌سازی داخلی',
      ],
      highlighted: false,
    },
    {
      title: 'سئو ارگانیک مشهد - پلن دوم',
      price: '۱۲ میلیون تومان',
      period: 'ماهانه',
      features: [
        'تمام امکانات پلن اول',
        '۱۸ مقاله سئو محور',
        'تحلیل رقبا',
        'گزارش‌دهی هفتگی',
      ],
      highlighted: false,
    },
    {
      title: 'سئو مشهد + آف‌پیج - پلن اول',
      price: '۱۸ میلیون تومان',
      period: 'ماهانه',
      features: [
        'خدمات سئو ارگانیک کامل',
        'لینک‌سازی خارجی',
        'تهیه رپورتاژ آگهی',
        'کمپین فروش',
      ],
      highlighted: true,
    },
    {
      title: 'هزینه سئو مشهد - پلن دوم',
      price: '۲۵ میلیون تومان',
      period: 'ماهانه',
      features: [
        'تمام امکانات پلن قبل',
        'هزینه بیشتر روی تبلیغات',
        'گسترش لینک‌سازی',
        'استراتژی محتوا پیشرفته',
      ],
      highlighted: false,
    },
    {
      title: 'سئو حرفه‌ای مشهد - پلن سوم',
      price: '۴۰ میلیون تومان',
      period: 'ماهانه',
      features: [
        'تمام امکانات پلن قبل',
        'تمرکز روی تسریع در فروش',
        'لینک‌سازی خارجی فشرده‌تر',
        'رپورتاژ هرماه',
        'مدیریت کامل کمپین',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-white" itemScope itemType="https://schema.org/Service">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="section-kicker">خدمات سئو مشهد و طراحی وبسایت</span>
          <h2 className="section-title mb-6" itemProp="name">
            از ظاهر حرفه‌ای تا رشد واقعی در گوگل
          </h2>
          <p className="section-lead" itemProp="description">
            هزینه طراحی وبسایت مشهد از ۱۰ میلیون تومان | هزینه سئو مشهد ماهانه ۸ میلیون | طراحی وبسایت فروشگاهی مشهد
          </p>
        </div>

        {/* Web Design Services */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 text-blue-600 font-bold">
                <Code2 className="h-5 w-5" />
                طراحی وبسایت
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800">طراحی وبسایت با ظاهر حرفه‌ای و ساختار آماده سئو</h3>
            </div>
            <a href="#portfolio" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
              دیدن نمونه‌کارها
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {webDesignServices.map((service, index) => (
              <div
                key={index}
                className="surface-card p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <service.icon className="h-7 w-7 text-blue-600" />
                </div>
                <h4 className="font-bold text-lg mb-2 text-slate-800 leading-8">{service.title}</h4>
                <p className="text-2xl font-bold text-blue-600 mb-2">{service.price}</p>
                <p className="text-sm text-slate-600 leading-7">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SEO Services */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-3 text-blue-600 font-bold">
                <Search className="h-5 w-5" />
                خدمات سئو
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800">پلن‌های رشد با گزارش‌پذیری و مسیر اجرایی روشن</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seoPlans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white shadow-xl shadow-blue-500/25 md:scale-[1.03]'
                    : 'bg-white border border-blue-100 hover:shadow-xl hover:shadow-blue-100/70'
                }`}
              >
                {plan.highlighted && (
                  <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold mb-4">
                    پیشنهاد ویژه
                  </span>
                )}
                <h4 className={`font-bold text-lg mb-2 ${plan.highlighted ? 'text-white' : 'text-slate-800'}`}>
                  {plan.title}
                </h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className={`text-3xl font-bold ${plan.highlighted ? 'text-white' : 'text-blue-600'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-slate-500'}`}>
                    / {plan.period}
                  </span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className={`h-5 w-5 flex-shrink-0 ${plan.highlighted ? 'text-cyan-100' : 'text-blue-600'}`} />
                      <span className={`text-sm ${plan.highlighted ? 'text-white/90' : 'text-slate-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center mt-6 px-6 py-3 rounded-xl font-bold transition-colors ${
                    plan.highlighted
                      ? 'bg-white text-blue-600 hover:bg-blue-50'
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25'
                  }`}
                >
                  شروع همکاری
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Web Application */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12 border border-blue-100 overflow-hidden relative">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                  <Rocket className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">وب اپلیکیشن و کدنویسی سفارشی</h3>
              </div>
              <p className="text-slate-600 leading-8 mb-6">
                پروژه‌های کدنویسی سفارشی و وب اپلیکیشن نیاز به بررسی دقیق دارند. با ما تماس بگیرید تا پروژه شما را بررسی کرده و بهترین راه‌حل را پیشنهاد دهیم.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span>عملکرد بالا</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>امنیت بالا</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Code2 className="h-5 w-5 text-blue-600" />
                  <span>کد تمیز</span>
                </div>
              </div>
            </div>
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25"
              >
                درخواست مشاوره رایگان
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
