import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowLeft, BookOpen } from 'lucide-react';
import { blogService, type BlogPost } from '../../lib/supabase';

const BlogSection = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await blogService.getPublished();
      setPosts(data.slice(0, 3));
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="blog" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="section-kicker">وبلاگ مشهد سئو</span>
          <h2 className="section-title mb-6">
            آخرین <span className="text-gradient-gold">مقالات</span> آموزشی
          </h2>
          <p className="section-lead">
            مقالات تخصصی در زمینه سئو، طراحی وبسایت و بازاریابی دیجیتال
          </p>
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="text-center py-12 text-slate-500">در حال بارگذاری...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">به زودی مقالات جدید منتشر خواهد شد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="surface-card overflow-hidden hover:shadow-xl hover:shadow-blue-100/70 transition-all group"
              >
                {post.featured_image && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.published_at || post.created_at!).toLocaleDateString('fa-IR')}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-7 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
                  >
                    ادامه مطلب
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* View All Link */}
        {posts.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              مشاهده همه مقالات
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
