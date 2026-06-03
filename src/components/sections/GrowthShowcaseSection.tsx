import { TrendingUp, MousePointer, Eye, Target } from 'lucide-react';

const GrowthShowcaseSection = () => {
  const projects = [
    {
      title: 'پروژه فروشگاهی',
      image: '/search-console-2.png',
      stats: {
        clicks: '۹۱۷K',
        impressions: '۱۱.۷M',
        ctr: '۷.۸٪',
        position: '۵.۲',
      },
      description: 'رشد چشمگیر از صفر تا ۹۱۷ هزار کلیک در یک سال',
      highlight: true,
    },
    {
      title: 'پروژه خدماتی',
      image: '/search-console-3.png',
      stats: {
        clicks: '۱۰۴K',
        impressions: '۲.۷۳M',
        ctr: '۳.۸٪',
        position: '۹.۴',
      },
      description: 'افزایش پایدار ترافیک ارگانیک در ۶ ماه',
      highlight: false,
    },
    {
      title: 'پروژه شرکتی',
      image: '/search-console-1.png',
      stats: {
        clicks: '۷۵.۴K',
        impressions: '۶۷۵K',
        ctr: '۱۱.۲٪',
        position: '۱۳.۲',
      },
      description: 'نرخ کلیک بالا با بهینه‌سازی متا',
      highlight: false,
    },
    {
      title: 'پروژه جدید',
      image: '/search-console-4.png',
      stats: {
        clicks: '۳۷۰',
        impressions: '۱۵۳K',
        ctr: '۰.۲٪',
        position: '۹.۳',
      },
      description: 'روند صعودی در ۳ ماه اول',
      highlight: false,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="section-kicker">نتایج واقعی سرچ کنسول</span>
          <h2 className="section-title mb-6">
            <span className="text-gradient-gold">رشد ترافیک</span> پروژه‌های ما
          </h2>
          <p className="section-lead">
            اسکرین‌شات‌های واقعی از Google Search Console که نشان‌دهنده رشد ترافیک ارگانیک پروژه‌های سئو مشهد است
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden border ${
                project.highlight ? 'border-blue-300 shadow-xl shadow-blue-100/70' : 'border-blue-100'
              } hover:shadow-xl hover:shadow-blue-100/70 transition-all`}
            >
              {/* Image */}
              <div className="relative">
                {project.highlight && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-full z-10">
                    بهترین نتیجه
                  </div>
                )}
                <img
                  src={project.image}
                  alt={`نمودار رشد ${project.title} در سرچ کنسول گوگل`}
                  className="w-full h-56 object-contain bg-white p-3"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{project.description}</p>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="text-center p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <MousePointer className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                    <div className="font-bold text-blue-600 text-sm">{project.stats.clicks}</div>
                    <div className="text-xs text-slate-500">کلیک</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <Eye className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                    <div className="font-bold text-blue-600 text-sm">{project.stats.impressions}</div>
                    <div className="text-xs text-slate-500">نمایش</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <TrendingUp className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                    <div className="font-bold text-blue-600 text-sm">{project.stats.ctr}</div>
                    <div className="text-xs text-slate-500">CTR</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                    <Target className="h-4 w-4 text-blue-600 mx-auto mb-1" />
                    <div className="font-bold text-blue-600 text-sm">{project.stats.position}</div>
                    <div className="text-xs text-slate-500">رتبه</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-slate-500 text-sm mt-8">
          تمام اسکرین‌شات‌ها مستقیماً از Google Search Console گرفته شده‌اند
        </p>
      </div>
    </section>
  );
};

export default GrowthShowcaseSection;
