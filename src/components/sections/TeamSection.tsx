import { Code2, Camera, TrendingUp, Globe, Award } from 'lucide-react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'محمدرضا ولی‌زاده',
      role: 'مدیر و توسعه‌دهنده ارشد',
      experience: '۸ سال سابقه',
      skills: ['سئو', 'طراحی سایت', 'کدنویسی'],
      icon: Code2,
      color: 'from-blue-600 to-cyan-500',
    },
    {
      name: 'بهار سپندار',
      role: 'متخصص تولید محتوا',
      experience: 'تولید محتوای حرفه‌ای',
      skills: ['تولید محتوای متنی', 'محتوای بصری', 'عکاسی'],
      icon: Camera,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'آلا رستگار مقدم',
      role: 'استراتژیست سئو',
      experience: 'متخصص استراتژی',
      skills: ['استراتژی سئو', 'تولید محتوا', 'تحلیل داده'],
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      name: 'احسان توسلی',
      role: 'طراح وبسایت',
      experience: '۳ سال سابقه سئو',
      skills: ['طراحی وبسایت', 'سئو', 'UI/UX'],
      icon: Globe,
      color: 'from-cyan-600 to-blue-600',
    },
  ];

  return (
    <section id="team" className="py-20 md:py-28 bg-gradient-to-b from-blue-50/50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="section-kicker">تیم ما</span>
          <h2 className="section-title mb-6">
            متخصصین <span className="text-gradient-gold">حرفه‌ای</span> ما
          </h2>
          <p className="section-lead">
            تیم مشهدسئو متشکل از افراد متخصص و با تجربه در زمینه‌های مختلف دیجیتال مارکتینگ
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="surface-card p-6 hover:shadow-xl hover:shadow-blue-100/70 transition-all group"
            >
              {/* Avatar */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-105 transition-transform`}>
                <member.icon className="h-10 w-10 text-white" />
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="font-bold text-xl text-slate-800 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-bold mb-2">{member.role}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-slate-500 mb-4">
                  <Award className="h-4 w-4" />
                  <span>{member.experience}</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
