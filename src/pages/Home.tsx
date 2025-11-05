import { useState, useEffect } from 'react';
import { BlogList } from '../components/BlogList';
import { fetchPublishedPosts } from '../services/blogService';
import type { BlogPost } from '../types/blog';

export const Home = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublishedPosts()
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Loading posts...</h2>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>No posts yet</h2>
        <p>Check back soon for new content!</p>
      </div>
    );
  }

  return (
    <div className="home">
      <BlogList posts={posts} />
    </div>
  );
};
