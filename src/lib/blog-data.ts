import blogJson from '@/data/blog.json';
import type { BlogArticle, BlogCategory, BlogSection } from '@/types/data.types';

export type { BlogArticle, BlogCategory, BlogSection };

interface BlogJsonPayload {
  categories: ('All' | BlogCategory)[];
  articles: BlogArticle[];
}

const typedBlog = blogJson as BlogJsonPayload;

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = typedBlog.categories;
export const BLOG_ARTICLES: BlogArticle[] = typedBlog.articles;
