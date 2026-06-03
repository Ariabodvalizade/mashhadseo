import { Search, ClipboardList, Code2, TrendingUp } from 'lucide-react';

const HowWeWorkSection = () => {
  const steps = [
    {
      icon: Search,
      title: 'تحلیل و بررسی',
      description: 'وضعیت فعلی سایت، رقبا و فرصت‌های بازار را تحلیل می‌کنیم تا نقاط قوت و ضعف مشخص شود.',
    },
    {
      icon: ClipboardList,
      title: 'استراتژی و برنامه‌ریزی',
      description: 'یک نقشه راه سفارشی متناسب با اهداف کسب‌وکار و بودجه شما طراحی می‌کنیم.',
    },
    {
      icon: Code2,
      title: 'اجرا و توسعه',
      description: 'پیاده‌سازی با کد تمیز و بهترین روش‌های سئو برای حداکثر عملکرد.',
    },
    {
      icon: TrendingUp,
      title: 'رشد و مقیاس‌پذیری',
      description: 'مانیتورینگ مداوم، بهینه‌سازی و گزارش‌دهی برای تضمین روند صعودی.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-bold text-blue-300 mb-3 block">روال انجام پروژه</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            روال انجام پروژه
          </h2>
          <p className="text-lg text-slate-400 leading-8">
            یک نقشه راه ۴ مرحله‌ای اثبات‌شده برای موفقیت دیجیتال شما
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* خط اتصال */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-l from-blue-500/50 to-transparent -translate-x-1/2" />
              )}

              <div className="text-center bg-slate-800/40 border border-blue-500/20 rounded-2xl p-6 h-full backdrop-blur-sm">
                {/* آیکون */}
                <div className="w-24 h-24 rounded-full border-2 border-blue-500/30 bg-slate-800/50 flex items-center justify-center mx-auto mb-6 relative">
                  <step.icon className="h-10 w-10 text-blue-400" />
                  {/* شماره مرحله */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                </div>

                {/* محتوا */}
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-7">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
