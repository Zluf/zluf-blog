import { supabase } from '../lib/supabase';
import type { BlogPost, CreateBlogPostInput, UpdateBlogPostInput } from '../types/blog';

/**
 * Fetch all published blog posts
 */
export async function fetchPublishedPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }

  return data || [];
}

/**
 * Fetch a single blog post by ID
 */
export async function fetchPostById(id: string): Promise<BlogPost | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching post:', error);
    return null;
  }

  return data;
}

/**
 * Fetch all posts by a specific author
 */
export async function fetchPostsByAuthor(authorId: string): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('author_id', authorId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching author posts:', error);
    throw error;
  }

  return data || [];
}

/**
 * Create a new blog post
 */
export async function createPost(
  post: CreateBlogPostInput,
  authorId: string,
  authorName: string | undefined
): Promise<BlogPost> {
  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      ...post,
      author_id: authorId,
      author_name: authorName || null,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating post:', error);
    throw error;
  }

  return data;
}

/**
 * Update an existing blog post
 */
export async function updatePost(
  postId: string,
  updates: UpdateBlogPostInput
): Promise<BlogPost> {
  const { data, error } = await supabase
    .from('blog_posts')
    .update(updates)
    .eq('id', postId)
    .select()
    .single();

  if (error) {
    console.error('Error updating post:', error);
    throw error;
  }

  return data;
}

/**
 * Delete a blog post
 */
export async function deletePost(postId: string): Promise<void> {
  const { error } = await supabase
    .from('blog_posts')
    .delete()
    .eq('id', postId);

  if (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
}
