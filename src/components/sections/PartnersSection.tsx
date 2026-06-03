import { Handshake } from 'lucide-react';

const PartnersSection = () => {
  const consultingPartners = [
    'پیشگامان یوزوب',
    'ایرتات',
    'گروه تجاری آکورد',
    'تجهیزات شبکه آروید',
    'شرکت آریا ایمن',
    'برند فوموتک',
  ];

  const seoPartners = [
    'ایران سرور',
    'مشهد هاست',
    'فرامهام',
    'آیفون هوم',
    'تراز ارقام هشتم',
    'استودیو کاخ شاندیز',
    'رستوران ملک شاهان شاندیز',
    'صنایع خم و برشی نوغانی',
    'صنایع فولاد گستر کیان جاودان',
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-6">
            <Handshake className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">مشاوره و همکاری‌ها</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            شرکت‌ها و برندهایی که <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">همکاری</span> داشته‌ایم
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            به عنوان مشاور سئو و استراتژیست دیجیتال با افتخار با شرکت‌های زیر همکاری داشته‌ام
          </p>
        </div>

        {/* Partners Grid */}
        <div className="max-w-4xl mx-auto">
          {/* Consulting Partners */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-slate-800 mb-6 text-center">مشاوره دیجیتال و استراتژی</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {consultingPartners.map((partner, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-xl text-slate-700 font-medium hover:shadow-lg hover:shadow-blue-100/50 transition-all"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>

          {/* SEO Partners */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-6 text-center">همکاری و بهینه‌سازی سئو</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {seoPartners.map((partner, index) => (
                <div
                  key={index}
                  className="px-5 py-2.5 bg-white border border-blue-100 rounded-lg text-slate-600 text-sm hover:border-blue-300 hover:bg-blue-50/50 transition-all"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
