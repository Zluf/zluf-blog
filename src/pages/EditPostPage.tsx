import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { PostEditor } from '../components/PostEditor';
import { fetchPostById } from '../services/blogService';
import { useAuth } from '../contexts/AuthContext';
import type { BlogPost } from '../types/blog';

export function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    if (!id || !user) {
      setLoading(false);
      return;
    }

    fetchPostById(id)
      .then((data) => {
        if (data && data.author_id === user.id) {
          setPost(data);
        } else {
          setUnauthorized(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id, user]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (unauthorized || !post) {
    return <Navigate to="/" replace />;
  }

  return (
    <ProtectedRoute>
      <PostEditor post={post} isEditing={true} />
    </ProtectedRoute>
  );
}
