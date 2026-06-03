import { Quote, Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'علی رضوی',
      role: 'مدیر iPhone Home',
      text: 'اولش خیلی ناامید بودیم چون ۲ سال بود هیچ فروشی نداشتیم. راستش ماه اول و دوم خیلی تغییر خاصی ندیدیم و نگران شدیم، ولی آریا گفت صبر کنید. الان که توی کلمه خرید آیفون قسطی لینک یک هستیم، میفهمم اون صبر ارزشش رو داشت.',
      rating: 5,
    },
    {
      name: 'خانم افسانه برهانی',
      role: 'بنیانگذار Sooshop',
      text: 'فکر نمیکردم بدون تبلیغات پولی بشه توی ۳ ماه به فروش رسید. استراتژی محتوایی که چیدن عالی بود.',
      rating: 5,
    },
    {
      name: 'حمید سلامتی',
      role: 'گروه آکورد',
      text: 'یک تیم حرفه‌ای که هم زبان بیزنس رو میفهمن هم زبان کدنویسی رو. ممنون از زحماتتون.',
      rating: 5,
    },
    {
      name: 'حسین محمدی',
      role: 'مدیر زیبانو',
      text: 'طراحی سایت خیلی شیک و مینیمال انجام شد دقیقا همون چیزی که میخواستیم.',
      rating: 5,
    },
    {
      name: 'Amin Mir',
      role: 'CEO, Alsaed Co (Oman)',
      text: 'To be honest, our website was a disaster. The previous developer destroyed everything. Ariabod\'s team didn\'t just fix it; they built a calculator tool that saved our sales team hours. Highly recommended.',
      rating: 5,
      isEnglish: true,
    },
    {
      name: 'Dr. Amir Beladi',
      role: 'Amir Beladi Polyclinic (Dubai)',
      text: 'Professional and punctual. Understanding the Dubai market is hard for outsiders, but they nailed the local SEO strategy.',
      rating: 5,
      isEnglish: true,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-blue-600 mb-3 block tracking-wide">نظرات مشتریان</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            چرا مشتریان به <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">مشهد سئو</span> اعتماد می‌کنند؟
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            نظرات واقعی از مشتریان ایرانی و بین‌المللی که با خدمات سئو مشهد و طراحی وبسایت ما به موفقیت رسیدند
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-100/50 transition-all relative"
              dir={testimonial.isEnglish ? 'ltr' : 'rtl'}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 left-4">
                <Quote className="h-8 w-8 text-blue-100" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
