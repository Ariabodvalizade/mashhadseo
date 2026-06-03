import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'هزینه سئو سایت در مشهد چقدر است؟',
      answer: 'هزینه سئو مشهد بسته به نوع پلن متفاوت است. پلن سئو ارگانیک از ۸ میلیون تومان ماهانه شروع می‌شود که شامل تحقیق کلمات کلیدی، بهینه‌سازی تکنیکال، ۱۰ مقاله سئو محور و لینک‌سازی داخلی است. پلن‌های پیشرفته‌تر با آف‌پیج و رپورتاژ از ۱۸ تا ۴۰ میلیون تومان ماهانه هستند.',
    },
    {
      question: 'هزینه طراحی سایت در مشهد چقدر است؟',
      answer: 'هزینه طراحی وبسایت مشهد بر اساس نوع سایت و پیچیدگی پروژه تعیین می‌شود. طراحی سایت وردپرسی شرکتی از ۱۰ تا ۴۰ میلیون، فروشگاهی از ۱۵ تا ۵۰ میلیون تومان. طراحی با ری‌اکت شرکتی از ۳۰ میلیون و فروشگاهی از ۷۰ میلیون تومان شروع می‌شود.',
    },
    {
      question: 'چقدر طول می‌کشد تا نتایج سئو را ببینیم؟',
      answer: 'معمولاً ۳ تا ۶ ماه زمان نیاز است تا نتایج قابل توجه سئو مشاهده شود. البته این بستگی به رقابت کلمات کلیدی، وضعیت فعلی سایت و استراتژی اجرا شده دارد. برخی مشتریان ما در ۳ ماه به رتبه ۱ رسیده‌اند.',
    },
    {
      question: 'آیا سایت را از صفر طراحی می‌کنید؟',
      answer: 'بله، ما سایت را از صفر و کاملاً سفارشی طراحی می‌کنیم. از وردپرس برای پروژه‌های سریع‌تر و از React/Next.js برای وب اپلیکیشن‌های پیشرفته استفاده می‌کنیم. تمام سایت‌ها با بهترین استانداردهای سئو طراحی می‌شوند.',
    },
    {
      question: 'آیا بعد از اتمام پروژه پشتیبانی دارید؟',
      answer: 'بله، پشتیبانی رایگان به مدت ۳ ماه بعد از تحویل پروژه ارائه می‌دهیم. همچنین اگر هر مشکلی در سایت‌تان دارید، حتی اگر مشتری ما نیستید، پیام بدهید. اکثر اوقات رایگان کمک می‌کنیم!',
    },
    {
      question: 'تفاوت سئو ارگانیک و آف‌پیج چیست؟',
      answer: 'سئو ارگانیک شامل بهینه‌سازی داخلی سایت (تکنیکال، محتوا، سرعت) است. سئو آف‌پیج شامل فعالیت‌های خارج از سایت مثل لینک‌سازی خارجی، رپورتاژ آگهی و کمپین‌های تبلیغاتی است که اعتبار سایت را در نظر گوگل افزایش می‌دهد.',
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 bg-gradient-to-b from-blue-50/50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="section-kicker">سوالات متداول</span>
          <h2 className="section-title mb-6">
            پاسخ سوالات شما درباره <span className="text-gradient-gold">سئو و طراحی سایت</span>
          </h2>
          <p className="section-lead">
            سوالات رایج درباره هزینه سئو مشهد، هزینه طراحی وبسایت مشهد و خدمات ما
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-blue-100/70 transition-all"
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-right"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-right" itemProp="name">{faq.question}</h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-blue-600 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div
                  className="px-6 pb-5"
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="pr-14">
                    <p className="text-slate-600 leading-8" itemProp="text">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
