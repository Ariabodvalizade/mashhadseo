import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Eye, PenLine, Plus } from 'lucide-react';
import { blogService, type BlogPost } from '../../lib/supabase';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, published: 0, drafts: 0 });
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const posts = await blogService.getAll();
      setRecentPosts(posts.slice(0, 5));
      setStats({
        total: posts.length,
        published: posts.filter(p => p.status === 'published').length,
        drafts: posts.filter(p => p.status === 'draft').length,
      });
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'کل پست‌ها', value: stats.total, icon: FileText, color: 'from-blue-600 to-blue-400' },
    { label: 'منتشر شده', value: stats.published, icon: Eye, color: 'from-green-600 to-green-400' },
    { label: 'پیش‌نویس', value: stats.drafts, icon: PenLine, color: 'from-yellow-600 to-yellow-400' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">داشبورد</h1>
          <p className="text-slate-500 mt-1">خوش آمدید به پنل مدیریت مشهد سئو</p>
        </div>
        <Link
          to="/admin/posts/new"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          پست جدید
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800">
                  {loading ? '...' : stat.value}
                </p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800">پست‌های اخیر</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {loading ? (
            <div className="p-6 text-center text-slate-500">در حال بارگذاری...</div>
          ) : recentPosts.length === 0 ? (
            <div className="p-6 text-center text-slate-500">
              هنوز پستی ایجاد نشده است.
              <Link to="/admin/posts/new" className="text-blue-600 hover:underline mr-1">
                اولین پست را ایجاد کنید
              </Link>
            </div>
          ) : (
            recentPosts.map((post) => (
              <div key={post.id} className="p-4 hover:bg-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-slate-800">{post.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {new Date(post.created_at!).toLocaleDateString('fa-IR')}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.status === 'published' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {post.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
                  </span>
                  <Link
                    to={`/admin/posts/${post.id}`}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    ویرایش
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
