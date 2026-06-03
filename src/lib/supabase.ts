import { createClient } from '@supabase/supabase-js';
import { STATIC_POSTS } from '../data/staticPosts';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Merge remote (Supabase) posts with local static posts and de-duplicate by slug.
 * Remote posts take priority over local ones if a slug collision occurs.
 */
const mergeWithStaticPosts = (remotePosts: BlogPost[]): BlogPost[] => {
  const seenSlugs = new Set(remotePosts.map((p) => p.slug));
  const localOnly = STATIC_POSTS.filter((p) => !seenSlugs.has(p.slug));
  return [...remotePosts, ...localOnly].sort((a, b) => {
    const da = new Date(a.published_at || a.created_at || 0).getTime();
    const db = new Date(b.published_at || b.created_at || 0).getTime();
    return db - da;
  });
};

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image?: string;
  category_id?: string;
  category?: Category;
  tags?: Tag[];
  status: 'draft' | 'published';
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  created_at?: string;
  updated_at?: string;
  published_at?: string;
}

export const CATEGORIES: Category[] = [
  { id: '1', name: 'سئو و بهینه‌سازی', slug: 'seo', description: 'مقالات مرتبط با سئو' },
  { id: '2', name: 'طراحی وبسایت', slug: 'web-design', description: 'مقالات طراحی وب' },
  { id: '3', name: 'بازاریابی دیجیتال', slug: 'digital-marketing', description: 'بازاریابی آنلاین' },
  { id: '4', name: 'آموزش و راهنما', slug: 'tutorials', description: 'آموزش‌های گام به گام' },
  { id: '5', name: 'اخبار و ترندها', slug: 'news', description: 'اخبار دنیای وب' },
];

export const blogService = {
  async getAll() {
    if (!supabase) return mergeWithStaticPosts([]);

    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return mergeWithStaticPosts((data || []) as BlogPost[]);
    } catch (err) {
      console.warn('Supabase unreachable, falling back to static posts.', err);
      return mergeWithStaticPosts([]);
    }
  },

  async getPublished() {
    if (!supabase) return mergeWithStaticPosts([]);

    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false });
      if (error) throw error;
      return mergeWithStaticPosts((data || []) as BlogPost[]);
    } catch (err) {
      console.warn('Supabase unreachable, falling back to static posts.', err);
      return mergeWithStaticPosts([]);
    }
  },

  async getBySlug(slug: string) {
    const staticMatch = STATIC_POSTS.find((p) => p.slug === slug);

    if (!supabase) {
      if (staticMatch) return staticMatch;
      throw new Error(`Post not found: ${slug}`);
    }

    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single();
      if (error) throw error;
      return data as BlogPost;
    } catch (err) {
      if (staticMatch) return staticMatch;
      throw err;
    }
  },

  async create(post: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>) {
    if (!supabase) {
      throw new Error('Supabase is not configured for local/offline deploy.');
    }

    // Remove fields that don't exist in DB or are empty
    const cleanPost: Record<string, unknown> = {
      title: post.title,
      slug: post.slug,
      content: post.content,
      excerpt: post.excerpt || '',
      featured_image: post.featured_image || null,
      status: post.status,
      seo_title: post.seo_title || null,
      seo_description: post.seo_description || null,
      seo_keywords: post.seo_keywords || null,
      published_at: post.status === 'published' ? new Date().toISOString() : null
    };
    
    const { data, error } = await supabase
      .from('blog_posts')
      .insert([cleanPost])
      .select()
      .single();
    if (error) throw error;
    return data as BlogPost;
  },

  async update(id: string, post: Partial<BlogPost>) {
    if (!supabase) {
      throw new Error('Supabase is not configured for local/offline deploy.');
    }

    // Remove fields that don't exist in DB
    const cleanPost: Record<string, unknown> = {};
    if (post.title !== undefined) cleanPost.title = post.title;
    if (post.slug !== undefined) cleanPost.slug = post.slug;
    if (post.content !== undefined) cleanPost.content = post.content;
    if (post.excerpt !== undefined) cleanPost.excerpt = post.excerpt;
    if (post.featured_image !== undefined) cleanPost.featured_image = post.featured_image || null;
    if (post.status !== undefined) cleanPost.status = post.status;
    if (post.seo_title !== undefined) cleanPost.seo_title = post.seo_title || null;
    if (post.seo_description !== undefined) cleanPost.seo_description = post.seo_description || null;
    if (post.seo_keywords !== undefined) cleanPost.seo_keywords = post.seo_keywords || null;
    
    cleanPost.updated_at = new Date().toISOString();
    if (post.status === 'published' && !post.published_at) {
      cleanPost.published_at = new Date().toISOString();
    }
    
    const { data, error } = await supabase
      .from('blog_posts')
      .update(cleanPost)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as BlogPost;
  },

  async delete(id: string) {
    if (!supabase) {
      throw new Error('Supabase is not configured for local/offline deploy.');
    }

    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
};
