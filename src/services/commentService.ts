import { supabase } from '../lib/supabase';
import type { Comment } from '../types/blog';

/**
 * Fetch all comments for a specific blog post
 */
export async function fetchCommentsByPostId(postId: string): Promise<Comment[]> {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('post_id', postId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }

  return data || [];
}

/**
 * Create a new comment
 */
export async function createComment(
  postId: string,
  content: string,
  authorId: string,
  authorName: string | undefined
): Promise<Comment> {
  const { data, error } = await supabase
    .from('comments')
    .insert({
      post_id: postId,
      content,
      author_id: authorId,
      author_name: authorName || null,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating comment:', error);
    throw error;
  }

  return data;
}

/**
 * Update a comment
 */
export async function updateComment(
  commentId: string,
  content: string
): Promise<Comment> {
  const { data, error } = await supabase
    .from('comments')
    .update({ content })
    .eq('id', commentId)
    .select()
    .single();

  if (error) {
    console.error('Error updating comment:', error);
    throw error;
  }

  return data;
}

/**
 * Delete a comment
 */
export async function deleteComment(commentId: string): Promise<void> {
  const { error } = await supabase
    .from('comments')
    .delete()
    .eq('id', commentId);

  if (error) {
    console.error('Error deleting comment:', error);
    throw error;
  }
}

/**
 * Subscribe to real-time comment updates for a post
 */
export function subscribeToComments(
  postId: string,
  callback: (comment: Comment) => void
) {
  const channel = supabase
    .channel(`comments:${postId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'comments',
        filter: `post_id=eq.${postId}`,
      },
      (payload) => {
        callback(payload.new as Comment);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
