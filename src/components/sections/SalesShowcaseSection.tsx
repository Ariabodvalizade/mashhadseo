import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

const SalesShowcaseSection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const salesData = [
    {
      title: 'فروشگاه اپل',
      image: '/sales-apple.png',
      category: 'محصولات اپل',
    },
    {
      title: 'فروشگاه لوازم آرایشی',
      image: '/sales-cosmetics.png',
      category: 'لوازم آرایشی و بهداشتی',
    },
    {
      title: 'فروشگاه لوازم ورزشی',
      image: '/sales-sports.png',
      category: 'تجهیزات ورزشی',
    },
    {
      title: 'فروشگاه تجهیزات هوشمند',
      image: '/sales-smart.png',
      category: 'خانه هوشمند',
    },
    {
      title: 'فروشگاه پوشاک',
      image: '/sales-clothing.png',
      category: 'لباس و پوشاک',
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full mb-6">
            <ShoppingBag className="h-4 w-4 text-blue-300" />
            <span className="text-sm font-bold text-blue-300">نمونه فروش فروشگاه‌های اینترنتی</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            عدد فروش <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">واقعی</span> پروژه‌ها
          </h2>
          <p className="text-lg text-slate-400 leading-8">
            اسکرین‌شات از پنل مدیریت فروشگاه‌های اینترنتی که طراحی و سئو کرده‌ایم
          </p>
        </div>

        {/* Sales Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {salesData.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(item.image)}
              className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all"
            >
              <div className="aspect-[2/1] bg-white overflow-hidden">
                <img
                  src={item.image}
                  alt={`نمونه فروش ${item.title}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
              </div>
              <div className="p-3 bg-slate-800/80">
                <p className="text-white font-medium text-sm">{item.title}</p>
                <p className="text-slate-400 text-xs">{item.category}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-slate-500 text-sm mt-8">
          برای مشاهده جزئیات روی هر تصویر کلیک کنید
        </p>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-auto">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
            <img
              src={selectedImage}
              alt="نمونه فروش"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default SalesShowcaseSection;
