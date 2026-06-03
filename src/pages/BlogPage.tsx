import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowLeft, BookOpen, Search } from 'lucide-react';
import { blogService, type BlogPost } from '../lib/supabase';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const BlogPage = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await blogService.getPublished();
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    (post.excerpt && post.excerpt.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              وبلاگ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">مشهد سئو</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              مقالات تخصصی در زمینه سئو، طراحی وبسایت و بازاریابی دیجیتال
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="جستجو در مقالات..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pr-12 pl-4 py-4 bg-white border border-blue-100 rounded-2xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="text-center py-20 text-slate-500">در حال بارگذاری...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <BookOpen className="h-20 w-20 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">
                {search ? 'مقاله‌ای با این عنوان یافت نشد' : 'هنوز مقاله‌ای منتشر نشده است'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-blue-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-100/50 transition-all group"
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
                    <h2 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                    >
                      ادامه مطلب
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
