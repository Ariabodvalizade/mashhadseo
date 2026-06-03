import { useState } from 'react';
import { Code2, X, Calculator, Smartphone } from 'lucide-react';

const CodingShowcaseSection = () => {
  const [selectedImages, setSelectedImages] = useState<string[] | null>(null);

  const codingProjects = [
    {
      title: 'پاپ‌آپ راهنمای خرید هوشمند آیفون',
      description: 'یک پاپ‌آپ تعاملی که به کاربران کمک می‌کند بر اساس نیاز و بودجه، بهترین مدل آیفون را انتخاب کنند. این ابزار در دو مرحله اطلاعات را جمع‌آوری و پیشنهاد هوشمند ارائه می‌دهد.',
      images: ['/iphone-guide-1.png', '/iphone-guide-2.png'],
      icon: Smartphone,
      tags: ['JavaScript', 'UX Design', 'Interactive'],
    },
    {
      title: 'ماژول محاسبه اقساط هوشمند',
      description: 'افزونه سفارشی برای محاسبه خودکار اقساط کالا بر اساس پیش‌پرداخت و مدت زمان پرداخت مورد نیاز مشتری. این ماژول مستقیماً در صفحه محصول نمایش داده می‌شود.',
      images: ['/installment-calc.png'],
      icon: Calculator,
      tags: ['PHP', 'WooCommerce', 'AJAX'],
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-blue-50/50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-6">
            <Code2 className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">نمونه کدنویسی سفارشی</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">کدنویسی</span> اختصاصی
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            علاوه بر طراحی سایت و سئو، ابزارها و ماژول‌های سفارشی برای بهبود تجربه کاربری و افزایش فروش می‌سازیم
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {codingProjects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-blue-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-100/50 transition-all"
            >
              {/* Preview Images */}
              <button
                onClick={() => setSelectedImages(project.images)}
                className="w-full relative group"
              >
                <div className="grid grid-cols-2 gap-1 p-2 bg-slate-100">
                  {project.images.slice(0, 2).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${project.title} - مرحله ${idx + 1}`}
                      className="w-full h-32 object-cover object-top rounded-lg"
                      loading="lazy"
                    />
                  ))}
                  {project.images.length === 1 && <div className="w-full h-32 bg-slate-200 rounded-lg" />}
                </div>
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-white px-4 py-2 rounded-lg text-blue-600 font-medium text-sm shadow-lg transition-opacity">
                    مشاهده تصاویر
                  </span>
                </div>
              </button>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                    <project.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{project.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedImages && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImages(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] overflow-auto">
            <button
              onClick={() => setSelectedImages(null)}
              className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
            <div className="space-y-4">
              {selectedImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`تصویر ${idx + 1}`}
                  className="w-full h-auto rounded-xl"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CodingShowcaseSection;
