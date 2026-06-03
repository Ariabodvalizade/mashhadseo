import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Eye, ArrowRight, Image, FileText, Search, Code, Tag, Folder } from 'lucide-react';
import { blogService, type BlogPost, CATEGORIES } from '../../lib/supabase';

const PostEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef<HTMLDivElement>(null);
  const isNew = id === 'new';

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'seo'>('content');
  const [htmlMode, setHtmlMode] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  
  const [post, setPost] = useState<Partial<BlogPost>>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featured_image: '',
    category_id: '',
    status: 'draft',
    seo_title: '',
    seo_description: '',
    seo_keywords: '',
  });

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  useEffect(() => {
    if (!isNew && id) {
      loadPost(id);
    }
  }, [id, isNew]);

  const loadPost = async (postId: string) => {
    try {
      const data = await blogService.getBySlug(postId).catch(() => null);
      if (!data) {
        const allPosts = await blogService.getAll();
        const found = allPosts.find(p => p.id === postId);
        if (found) {
          setPost(found);
          if (contentRef.current) {
            contentRef.current.innerHTML = found.content;
          }
        }
      } else {
        setPost(data);
        if (contentRef.current) {
          contentRef.current.innerHTML = data.content;
        }
      }
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\u0600-\u06FFa-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setPost(prev => ({
      ...prev,
      title,
      slug: prev.slug || generateSlug(title),
      seo_title: prev.seo_title || title,
    }));
  };

  const handleContentChange = () => {
    if (contentRef.current) {
      const content = contentRef.current.innerHTML;
      setPost(prev => ({ ...prev, content }));
    }
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    contentRef.current?.focus();
    handleContentChange();
  };

  const insertHeading = (level: number) => {
    execCommand('formatBlock', `h${level}`);
  };

  const insertLink = () => {
    const url = prompt('لینک را وارد کنید:');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const insertImage = () => {
    const url = prompt('آدرس تصویر را وارد کنید:');
    if (url) {
      execCommand('insertImage', url);
    }
  };

  const handleSave = async (status?: 'draft' | 'published') => {
    if (!post.title || !post.content) {
      alert('عنوان و محتوا الزامی است');
      return;
    }

    setSaving(true);
    try {
      const postData = {
        ...post,
        status: status || post.status,
        content: contentRef.current?.innerHTML || post.content,
      } as BlogPost;

      if (isNew) {
        const created = await blogService.create(postData);
        navigate(`/admin/posts/${created.id}`);
      } else {
        await blogService.update(id!, postData);
      }
      alert('پست با موفقیت ذخیره شد');
    } catch (error) {
      console.error('Error saving post:', error);
      alert('خطا در ذخیره پست');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-slate-500">در حال بارگذاری...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/posts')}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold text-slate-800">
            {isNew ? 'پست جدید' : 'ویرایش پست'}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSave('draft')}
            disabled={saving}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            ذخیره پیش‌نویس
          </button>
          <button
            onClick={() => handleSave('published')}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? 'در حال ذخیره...' : 'انتشار'}
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'content'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FileText className="h-4 w-4" />
            محتوا
          </button>
          <button
            onClick={() => setActiveTab('seo')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'seo'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Search className="h-4 w-4" />
            تنظیمات SEO
          </button>
        </div>

        {activeTab === 'content' ? (
          <div className="space-y-6">
            {/* Title */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <input
                type="text"
                placeholder="عنوان پست را وارد کنید..."
                value={post.title}
                onChange={handleTitleChange}
                className="w-full text-2xl font-bold text-slate-800 outline-none placeholder:text-slate-300"
              />
              <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                <span>آدرس:</span>
                <input
                  type="text"
                  value={post.slug}
                  onChange={(e) => setPost(prev => ({ ...prev, slug: e.target.value }))}
                  className="flex-1 text-blue-600 outline-none bg-transparent"
                  placeholder="slug-post"
                />
              </div>
            </div>

            {/* Editor Toolbar */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="flex flex-wrap items-center gap-1 p-3 border-b border-slate-200 bg-slate-50">
                {!htmlMode && (
                  <>
                    <button onClick={() => execCommand('bold')} className="p-2 hover:bg-slate-200 rounded font-bold" title="Bold">B</button>
                    <button onClick={() => execCommand('italic')} className="p-2 hover:bg-slate-200 rounded italic" title="Italic">I</button>
                    <button onClick={() => execCommand('underline')} className="p-2 hover:bg-slate-200 rounded underline" title="Underline">U</button>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                    <button onClick={() => insertHeading(1)} className="p-2 hover:bg-slate-200 rounded text-sm font-bold" title="Heading 1">H1</button>
                    <button onClick={() => insertHeading(2)} className="p-2 hover:bg-slate-200 rounded text-sm font-bold" title="Heading 2">H2</button>
                    <button onClick={() => insertHeading(3)} className="p-2 hover:bg-slate-200 rounded text-sm font-bold" title="Heading 3">H3</button>
                    <button onClick={() => execCommand('formatBlock', 'p')} className="p-2 hover:bg-slate-200 rounded text-sm" title="Paragraph">P</button>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                    <button onClick={() => execCommand('insertUnorderedList')} className="p-2 hover:bg-slate-200 rounded" title="Bullet List">• List</button>
                    <button onClick={() => execCommand('insertOrderedList')} className="p-2 hover:bg-slate-200 rounded" title="Numbered List">1. List</button>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                    <button onClick={insertLink} className="p-2 hover:bg-slate-200 rounded" title="Insert Link">🔗</button>
                    <button onClick={insertImage} className="p-2 hover:bg-slate-200 rounded" title="Insert Image">🖼️</button>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                    <button onClick={() => execCommand('justifyRight')} className="p-2 hover:bg-slate-200 rounded" title="Align Right">⫢</button>
                    <button onClick={() => execCommand('justifyCenter')} className="p-2 hover:bg-slate-200 rounded" title="Align Center">☰</button>
                    <button onClick={() => execCommand('justifyLeft')} className="p-2 hover:bg-slate-200 rounded" title="Align Left">⫤</button>
                    <div className="w-px h-6 bg-slate-300 mx-2" />
                  </>
                )}
                <button 
                  onClick={() => {
                    if (!htmlMode && contentRef.current) {
                      setPost(prev => ({ ...prev, content: contentRef.current?.innerHTML || '' }));
                    }
                    setHtmlMode(!htmlMode);
                  }} 
                  className={`p-2 rounded flex items-center gap-1 ${htmlMode ? 'bg-blue-600 text-white' : 'hover:bg-slate-200'}`} 
                  title="حالت HTML"
                >
                  <Code className="h-4 w-4" />
                  HTML
                </button>
              </div>

              {/* Content Editor */}
              {htmlMode ? (
                <textarea
                  value={post.content}
                  onChange={(e) => setPost(prev => ({ ...prev, content: e.target.value }))}
                  className="w-full min-h-[400px] p-6 outline-none font-mono text-sm bg-slate-900 text-green-400"
                  style={{ direction: 'ltr' }}
                  placeholder="<p>کد HTML خود را اینجا وارد کنید...</p>"
                />
              ) : (
                <div
                  ref={contentRef}
                  contentEditable
                  onInput={handleContentChange}
                  className="min-h-[400px] p-6 outline-none prose prose-slate max-w-none"
                  style={{ direction: 'rtl' }}
                  dangerouslySetInnerHTML={{ __html: post.content || '' }}
                />
              )}
            </div>

            {/* Excerpt */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">خلاصه مطلب</label>
              <textarea
                value={post.excerpt}
                onChange={(e) => setPost(prev => ({ ...prev, excerpt: e.target.value }))}
                placeholder="یک خلاصه کوتاه از محتوای پست..."
                className="w-full h-24 p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 resize-none"
              />
            </div>

            {/* Featured Image */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">تصویر شاخص</label>
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  value={post.featured_image}
                  onChange={(e) => setPost(prev => ({ ...prev, featured_image: e.target.value }))}
                  placeholder="آدرس تصویر شاخص..."
                  className="flex-1 p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                />
                <button className="p-3 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">
                  <Image className="h-5 w-5" />
                </button>
              </div>
              {post.featured_image && (
                <img src={post.featured_image} alt="Preview" className="mt-4 max-h-48 rounded-lg object-cover" />
              )}
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <Folder className="h-4 w-4" />
                دسته‌بندی
              </label>
              <select
                value={post.category_id || ''}
                onChange={(e) => setPost(prev => ({ ...prev, category_id: e.target.value }))}
                className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white"
              >
                <option value="">انتخاب دسته‌بندی...</option>
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                <Tag className="h-4 w-4" />
                برچسب‌ها
              </label>
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  placeholder="برچسب جدید..."
                  className="flex-1 p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  افزودن
                </button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:text-red-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* SEO Preview */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-sm font-medium text-slate-700 mb-4 flex items-center gap-2">
                <Eye className="h-4 w-4" />
                پیش‌نمایش در گوگل
              </h3>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <p className="text-blue-700 text-lg hover:underline cursor-pointer">
                  {post.seo_title || post.title || 'عنوان پست'}
                </p>
                <p className="text-green-700 text-sm mt-1">
                  mashhadseo.net/blog/{post.slug || 'slug'}
                </p>
                <p className="text-slate-600 text-sm mt-1 line-clamp-2">
                  {post.seo_description || post.excerpt || 'توضیحات متا...'}
                </p>
              </div>
            </div>

            {/* SEO Title */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">عنوان SEO</label>
              <input
                type="text"
                value={post.seo_title}
                onChange={(e) => setPost(prev => ({ ...prev, seo_title: e.target.value }))}
                placeholder="عنوان برای موتورهای جستجو..."
                className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
              />
              <p className="text-xs text-slate-500 mt-2">
                {(post.seo_title || '').length}/60 کاراکتر (توصیه: ۵۰-۶۰ کاراکتر)
              </p>
            </div>

            {/* SEO Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">توضیحات متا (Meta Description)</label>
              <textarea
                value={post.seo_description}
                onChange={(e) => setPost(prev => ({ ...prev, seo_description: e.target.value }))}
                placeholder="توضیحات برای نمایش در نتایج جستجو..."
                className="w-full h-24 p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 resize-none"
              />
              <p className="text-xs text-slate-500 mt-2">
                {(post.seo_description || '').length}/160 کاراکتر (توصیه: ۱۲۰-۱۶۰ کاراکتر)
              </p>
            </div>

            {/* SEO Keywords */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">کلمات کلیدی</label>
              <input
                type="text"
                value={post.seo_keywords}
                onChange={(e) => setPost(prev => ({ ...prev, seo_keywords: e.target.value }))}
                placeholder="کلمات کلیدی را با کاما جدا کنید..."
                className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
              />
              <p className="text-xs text-slate-500 mt-2">
                مثال: سئو مشهد, طراحی سایت, بهینه سازی
              </p>
            </div>

            {/* Status */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <label className="block text-sm font-medium text-slate-700 mb-2">وضعیت انتشار</label>
              <select
                value={post.status}
                onChange={(e) => setPost(prev => ({ ...prev, status: e.target.value as 'draft' | 'published' }))}
                className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-blue-500 bg-white"
              >
                <option value="draft">پیش‌نویس</option>
                <option value="published">منتشر شده</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostEditor;
