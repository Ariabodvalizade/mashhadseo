import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowRight, User, Tag } from 'lucide-react';
import { blogService, type BlogPost } from '../lib/supabase';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const BlogPostPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadPost(slug);
    }
  }, [slug]);

  const loadPost = async (postSlug: string) => {
    try {
      const data = await blogService.getBySlug(postSlug);
      setPost(data);
      
      // Update document title and meta for SEO
      if (data.seo_title) {
        document.title = data.seo_title;
      }
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center py-20">
            <p className="text-slate-500">در حال بارگذاری...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center py-20">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">مقاله یافت نشد</h1>
            <Link to="/blog" className="text-blue-600 hover:underline">
              بازگشت به وبلاگ
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <article className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-4xl mx-auto mb-8">
            <nav className="flex items-center gap-2 text-sm text-slate-500">
              <Link to="/" className="hover:text-blue-600">خانه</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-blue-600">وبلاگ</Link>
              <span>/</span>
              <span className="text-slate-700">{post.title}</span>
            </nav>
          </div>

          {/* Header */}
          <header className="max-w-4xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-500">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {new Date(post.published_at || post.created_at!).toLocaleDateString('fa-IR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                مشهد سئو
              </div>
              {post.seo_keywords && (
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  {post.seo_keywords.split(',')[0]}
                </div>
              )}
            </div>
          </header>

          {/* Featured Image */}
          {post.featured_image && (
            <div className="max-w-4xl mx-auto mb-12">
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          )}

          {/* Content */}
          <div 
            className="max-w-4xl mx-auto prose prose-lg prose-slate prose-headings:text-slate-800 prose-a:text-blue-600 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Back Link */}
          <div className="max-w-4xl mx-auto mt-12 pt-8 border-t border-slate-200">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              <ArrowRight className="h-5 w-5" />
              بازگشت به وبلاگ
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPostPage;
