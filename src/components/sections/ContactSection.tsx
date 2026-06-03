import { Phone, MapPin, Send, Clock } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="section-kicker">تماس با ما</span>
          <h2 className="section-title mb-6">
            آماده <span className="text-gradient-gold">همکاری</span> هستیم
          </h2>
          <p className="section-lead">
            برای شروع همکاری یا مشاوره رایگان با ما تماس بگیرید
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="surface-card p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">شماره تماس</h4>
                  <a href="tel:09330777200" className="text-slate-600 hover:text-blue-600 transition-colors" dir="ltr">۰۹۳۳۰۷۷۷۲۰۰</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">آدرس</h4>
                  <p className="text-slate-600">مشهد، ایران</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">ساعات کاری</h4>
                  <p className="text-slate-600">شنبه تا پنج‌شنبه - ۹ صبح تا ۶ عصر</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                  <Send className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">تلگرام</h4>
                  <a href="https://t.me/AriabodValizadeSEO" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-600 transition-colors">@AriabodValizadeSEO</a>
                </div>
              </div>
            </div>

            {/* Telegram CTA */}
            <a
              href="https://t.me/AriabodValizadeSEO"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3"
            >
              <Send className="h-5 w-5" />
              پیام در تلگرام
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
