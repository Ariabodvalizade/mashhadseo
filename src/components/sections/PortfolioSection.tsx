import { useState } from 'react';
import { ExternalLink, X, ShoppingCart, Building2, Smartphone, Home, Palette, Shield } from 'lucide-react';

const PortfolioSection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const projects = [
    {
      title: 'iPhone Home',
      url: 'https://iphonehome.co',
      screenshot: '/iphonehome.png',
      category: 'سئو و طراحی سایت فروشگاهی',
      description: 'فروشگاه آیفون که ۲ سال فروش نداشت. با بازطراحی UI و سئو تکنیکال به رتبه ۱ کلمات "خرید آیفون قسطی" و "آیفون دست دوم" رسید.',
      result: 'رتبه ۱ گوگل برای کلمات کلیدی اصلی',
      tags: ['E-commerce', 'سئو مشهد', 'طراحی سایت'],
      icon: Smartphone,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      title: 'Sooshop',
      url: 'https://sooshop.org',
      screenshot: '/sooshop.png',
      category: 'طراحی سایت فروشگاهی از صفر',
      description: 'ساخت فروشگاه لوازم آرایشی از صفر با تمرکز روی سئو ارگانیک. بدون تبلیغات پولی در ۳ ماه به فروش رسید.',
      result: 'فروش چشمگیر فقط با سئو ارگانیک در ۳ ماه',
      tags: ['طراحی از صفر', 'سئو ارگانیک', 'فروشگاهی'],
      icon: ShoppingCart,
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'گروه تجاری آکورد',
      url: 'https://accord-group.ir',
      screenshot: '/accord.png',
      category: 'طراحی سایت شرکتی',
      description: 'طراحی وبسایت شرکتی برای گروه تجاری آکورد با تمرکز بر معرفی خدمات و محصولات.',
      result: 'افزایش اعتبار برند و جذب مشتری',
      tags: ['شرکتی', 'برندینگ', 'طراحی سایت'],
      icon: Building2,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'زیبانو',
      url: 'https://zibano.org',
      screenshot: '/zibanoo.png',
      category: 'طراحی سایت و سئو',
      description: 'طراحی سایت شیک و مینیمال برای برند زیبایی با بهینه‌سازی کامل سئو.',
      result: 'طراحی مینیمال و حرفه‌ای',
      tags: ['زیبایی', 'مینیمال', 'سئو'],
      icon: Palette,
      color: 'from-cyan-600 to-blue-500',
    },
    {
      title: 'آریا ایمن',
      url: 'https://ariaimenco.com',
      screenshot: '/Ariaimen.png',
      category: 'طراحی سایت صنعتی',
      description: 'طراحی وبسایت برای شرکت تجهیزات ایمنی و حفاظتی.',
      result: 'افزایش فروش B2B',
      tags: ['صنعتی', 'B2B', 'تجهیزات'],
      icon: Shield,
      color: 'from-blue-600 to-cyan-600',
    },
    {
      title: 'خانه هوشمند',
      url: 'https://khunehushmand.com',
      screenshot: '/khunehushmand.png',
      category: 'فروشگاه تجهیزات هوشمند',
      description: 'طراحی و سئو فروشگاه آنلاین تجهیزات خانه هوشمند.',
      result: 'رشد فروش آنلاین',
      tags: ['هوشمند', 'E-commerce', 'IoT'],
      icon: Home,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'TRK - تدبیر ره آورد خیام',
      url: 'https://trkhayam.com',
      screenshot: '/trkhayam.png',
      category: 'تولیدکننده تجهیزات هوشمند',
      description: 'طراحی وبسایت برای تولیدکننده تجهیزات هوشمند‌سازی منزل بر پایه IoT.',
      result: 'معرفی محصولات و افزایش فروش B2B',
      tags: ['IoT', 'خانه هوشمند', 'تولیدکننده'],
      icon: Home,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="section-kicker">نمونه کارهای سئو مشهد</span>
          <h2 className="section-title mb-6">
            پروژه‌های <span className="text-gradient-gold">موفق</span> ما
          </h2>
          <p className="section-lead">
            نتایج واقعی از پروژه‌های طراحی وبسایت مشهد و خدمات سئو مشهد برای مشتریان ایرانی و بین‌المللی
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <article
              key={index}
              className="surface-card overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/70 transition-all group"
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              {/* Image */}
              <button
                onClick={() => setSelectedImage(project.screenshot)}
                className="relative block w-full h-56 overflow-hidden bg-blue-50 text-right"
              >
                <img
                  src={project.screenshot}
                  alt={`اسکرین‌شات ${project.title}`}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className={`absolute top-4 right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                  <project.icon className="h-6 w-6 text-white" />
                </div>
                <div className="absolute bottom-4 right-4 left-4">
                  <h3 className="text-xl font-bold text-white mb-1" itemProp="name">{project.title}</h3>
                  <p className="text-white/80 text-sm">{project.category}</p>
                </div>
              </button>

              <div className="h-1 bg-gradient-to-l from-blue-500 via-cyan-400 to-blue-500" />

              {/* Content */}
              <div className="p-6">
                <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100 mb-4">
                  <p className="text-xs text-slate-500 mb-1">نتیجه کلیدی</p>
                  <p className="font-bold text-sm text-blue-600">{project.result}</p>
                </div>

                <p className="text-slate-600 text-sm leading-7 mb-4" itemProp="description">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-100"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    مشاهده سایت
                  </a>
                  <button
                    onClick={() => setSelectedImage(project.screenshot)}
                    className="px-4 py-2.5 border border-blue-200 text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-50 transition-colors"
                  >
                    اسکرین‌شات
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Screenshot Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-auto bg-white rounded-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
            <img
              src={selectedImage}
              alt="اسکرین‌شات وبسایت"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
