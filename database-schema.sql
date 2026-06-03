-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('سئو و بهینه‌سازی', 'seo', 'مقالات مرتبط با سئو، بهینه‌سازی سایت و رتبه‌بندی گوگل'),
  ('طراحی وبسایت', 'web-design', 'مقالات مرتبط با طراحی وبسایت، UI/UX و توسعه وب'),
  ('بازاریابی دیجیتال', 'digital-marketing', 'مقالات مرتبط با بازاریابی آنلاین و تبلیغات دیجیتال'),
  ('آموزش و راهنما', 'tutorials', 'آموزش‌ها و راهنماهای گام به گام'),
  ('اخبار و ترندها', 'news', 'آخرین اخبار و ترندهای دنیای وب و سئو')
ON CONFLICT (slug) DO NOTHING;

-- Tags Table
CREATE TABLE IF NOT EXISTS tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  featured_image TEXT,
  category_id UUID REFERENCES categories(id),
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE
);

-- Post Tags Junction Table
CREATE TABLE IF NOT EXISTS post_tags (
  post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Create index for faster slug lookups
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at DESC);

-- Disable Row Level Security for simple access (or use policies below)
ALTER TABLE blog_posts DISABLE ROW LEVEL SECURITY;

-- Alternative: If you want RLS enabled, use these policies:
-- ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Allow all access" ON blog_posts FOR ALL USING (true) WITH CHECK (true);
