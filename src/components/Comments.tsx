import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { Comment } from '../types/blog';
import {
  fetchCommentsByPostId,
  createComment,
  deleteComment,
  subscribeToComments,
} from '../services/commentService';

interface CommentsProps {
  postId: string;
}

export function Comments({ postId }: CommentsProps) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch initial comments
    fetchCommentsByPostId(postId)
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

    // Subscribe to real-time updates
    const unsubscribe = subscribeToComments(postId, (newComment) => {
      setComments((prev) => [...prev, newComment]);
    });

    return () => {
      unsubscribe();
    };
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!user) {
      setError('You must be logged in to comment');
      return;
    }

    if (!newComment.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    setSubmitting(true);
    try {
      const comment = await createComment(postId, newComment.trim(), user.id, user.email);
      // Only add if not already added by real-time subscription
      setComments((prev) => {
        if (prev.some((c) => c.id === comment.id)) {
          return prev;
        }
        return [...prev, comment];
      });
      setNewComment('');
    } catch (err) {
      setError('Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      alert('Failed to delete comment');
    }
  };

  return (
    <div className="comments-section">
      <h2>Comments ({comments.length})</h2>

      {user ? (
        <form onSubmit={handleSubmit} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts..."
            disabled={submitting}
            rows={4}
          />
          {error && <div className="auth-error">{error}</div>}
          <button type="submit" className="auth-button" disabled={submitting}>
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <div className="comment-form">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Please sign in to leave a comment.
          </p>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p>Loading comments...</p>
        </div>
      ) : comments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            No comments yet. Be the first to comment!
          </p>
        </div>
      ) : (
        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <span className="comment-author">
                  {comment.author_name || 'Anonymous'}
                </span>
                <span className="comment-date">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>
              <div className="comment-content">{comment.content}</div>
              {user && user.id === comment.author_id && (
                <div className="comment-actions">
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="comment-action-button delete"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
