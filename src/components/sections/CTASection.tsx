import { Send, Linkedin } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            آماده رشد هستید؟
          </h2>
          <p className="text-lg text-slate-400 mb-12 leading-relaxed">
            من ایمیل‌های زنجیره‌ای استفاده نمی‌کنم. ارتباط مستقیم و سریع از طریق تلگرام را ترجیح می‌دهم.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Telegram */}
            <a
              href="https://t.me/AriabodValizadeSEO"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl transition-colors group shadow-lg shadow-blue-500/20"
            >
              <Send className="h-6 w-6" />
              <div className="text-right">
                <p className="text-xs text-blue-200 mb-0.5">پیام در تلگرام</p>
                <p className="font-bold text-lg">@AriabodValizadeSEO</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/ariabodvalizadeh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-8 py-4 bg-white/10 hover:bg-white/15 text-white rounded-2xl transition-colors group border border-white/10"
            >
              <Linkedin className="h-6 w-6" />
              <div className="text-right">
                <p className="text-xs text-blue-200 mb-0.5">ارتباط در</p>
                <p className="font-bold text-lg">LinkedIn Profile</p>
              </div>
            </a>
          </div>

          {/* Note */}
          <p className="text-slate-500 text-sm mt-8">
            توجه: فقط درخواست‌های جدی. در حال حاضر ظرفیت ۲ پروژه جدید را دارم.
          </p>

          {/* Phone */}
          <div className="mt-6">
            <a href="tel:09330777200" className="text-blue-400 hover:text-blue-300 font-medium" dir="ltr">
              +98 933 077 7200
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
