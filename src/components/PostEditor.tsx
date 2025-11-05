import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { BlogPost, CreateBlogPostInput, UpdateBlogPostInput } from '../types/blog';
import { useAuth } from '../contexts/AuthContext';
import { createPost, updatePost } from '../services/blogService';

interface PostEditorProps {
  post?: BlogPost;
  isEditing?: boolean;
}

export function PostEditor({ post, isEditing = false }: PostEditorProps) {
  const [title, setTitle] = useState(post?.title || '');
  const [content, setContent] = useState(post?.content || '');
  const [excerpt, setExcerpt] = useState(post?.excerpt || '');
  const [tags, setTags] = useState(post?.tags?.join(', ') || '');
  const [readTime, setReadTime] = useState(post?.read_time || 5);
  const [published, setPublished] = useState(post?.published ?? true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setExcerpt(post.excerpt || '');
      setTags(post.tags.join(', '));
      setReadTime(post.read_time);
      setPublished(post.published);
    }
  }, [post]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title || !content) {
      setError('Title and content are required');
      setLoading(false);
      return;
    }

    if (!user) {
      setError('You must be logged in to create a post');
      setLoading(false);
      return;
    }

    try {
      const postData: CreateBlogPostInput | UpdateBlogPostInput = {
        title,
        content,
        excerpt: excerpt || undefined,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter((t) => t),
        published,
        read_time: readTime,
      };

      if (isEditing && post) {
        await updatePost(post.id, postData);
        navigate(`/post/${post.id}`);
      } else {
        const newPost = await createPost(postData as CreateBlogPostInput, user.id, user.email);
        navigate(`/post/${newPost.id}`);
      }
    } catch (err) {
      setError('Failed to save post. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-editor">
      <h1>{isEditing ? 'Edit Post' : 'Create New Post'}</h1>

      <form onSubmit={handleSubmit} className="editor-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            disabled={loading}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Excerpt</label>
          <textarea
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A brief summary of your post"
            rows={3}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post content here... (supports markdown: ##, ###, -)"
            rows={15}
            disabled={loading}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated)</label>
            <input
              id="tags"
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="React, TypeScript, Web Development"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="readTime">Read Time (minutes)</label>
            <input
              id="readTime"
              type="number"
              value={readTime}
              onChange={(e) => setReadTime(Number(e.target.value))}
              min="1"
              max="120"
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              disabled={loading}
            />
            <span>Publish immediately</span>
          </label>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <div className="editor-actions">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="button-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Saving...' : isEditing ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
}
