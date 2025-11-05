import { Link } from 'react-router-dom'
import type { BlogPost } from '../types/blog'

interface BlogListProps {
     posts: BlogPost[]
}

export const BlogList = ({ posts }: BlogListProps) => {
     return (
          <div className="blog-list">
               <h1>Blog Posts</h1>
               <div className="posts-grid">
                    {posts.map((post) => (
                         <article key={post.id} className="post-card">
                              <h2>
                                   <Link to={`/post/${post.id}`}>
                                        {post.title}
                                   </Link>
                              </h2>
                              <div className="post-meta">
                                   <span className="author">
                                        By {post.author_name || 'Anonymous'}
                                   </span>
                                   <span className="date">
                                        {new Date(
                                             post.created_at
                                        ).toLocaleDateString()}
                                   </span>
                                   <span className="read-time">
                                        {post.read_time} min read
                                   </span>
                              </div>
                              <p className="excerpt">{post.excerpt || ''}</p>
                              <div className="tags">
                                   {post.tags.map((tag) => (
                                        <span key={tag} className="tag">
                                             {tag}
                                        </span>
                                   ))}
                              </div>
                              <Link
                                   to={`/post/${post.id}`}
                                   className="read-more"
                              >
                                   Read More →
                              </Link>
                         </article>
                    ))}
               </div>
          </div>
     )
}
