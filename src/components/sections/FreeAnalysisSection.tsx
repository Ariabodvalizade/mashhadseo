import { Gift, Zap } from 'lucide-react';

const FreeAnalysisSection = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-blue-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Card */}
          <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-blue-500/20 text-center">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-6">
              <Gift className="h-8 w-8 text-blue-400" />
            </div>

            {/* Content */}
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              تحلیل رایگان کسب‌وکار و پشتیبانی
            </h2>
            <p className="text-slate-300 leading-8 mb-8">
              ما کسب‌وکار و فرصت‌های بازار شما را به صورت اختصاصی تحلیل می‌کنیم تا پتانسیل‌ها و نقشه راه را نشان دهیم. 
              این کاملاً رایگان است! همچنین اگر هر مشکلی در سایت‌تان دارید، فقط پیام بدهید. 
              اکثر اوقات رایگان کمک می‌کنیم! خوشحال می‌شویم که آشنا بشیم. فرصت‌های همکاری بعداً پیش میاد :)
            </p>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg"
            >
              <Zap className="h-5 w-5 text-yellow-500" />
              دریافت کمک رایگان
            </a>

            {/* Note */}
            <p className="text-slate-500 text-sm mt-4">
              بدون نیاز به پرداخت. بدون تعهد.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeAnalysisSection;
