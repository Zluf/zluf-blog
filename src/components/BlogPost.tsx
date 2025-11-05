import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { BlogPost as BlogPostType } from '../types/blog'
import { fetchPostById, deletePost } from '../services/blogService'
import { useAuth } from '../contexts/AuthContext'
import { Comments } from './Comments'

export const BlogPost = () => {
     const { id } = useParams<{ id: string }>()
     const navigate = useNavigate()
     const { user } = useAuth()
     const [post, setPost] = useState<BlogPostType | null>(null)
     const [loading, setLoading] = useState(true)
     const [error, setError] = useState(false)
     const [deleting, setDeleting] = useState(false)

     useEffect(() => {
          if (!id) {
               setError(true)
               setLoading(false)
               return
          }

          fetchPostById(id)
               .then((data) => {
                    setPost(data)
                    setLoading(false)
               })
               .catch(() => {
                    setError(true)
                    setLoading(false)
               })
     }, [id])

     if (loading) {
          return (
               <div className="post-not-found">
                    <h2>Loading...</h2>
               </div>
          )
     }

     if (error || !post) {
          return (
               <div className="post-not-found">
                    <h2>Post not found</h2>
                    <Link to="/">← Back to Home</Link>
               </div>
          )
     }

     const handleDelete = async () => {
          if (!window.confirm('Are you sure you want to delete this post?')) {
               return
          }

          setDeleting(true)
          try {
               await deletePost(post.id)
               navigate('/')
          } catch (err) {
               alert('Failed to delete post')
               setDeleting(false)
          }
     }

     const isAuthor = user && post && user.id === post.author_id

     return (
          <article className="blog-post">
               <button onClick={() => navigate(-1)} className="back-button">
                    ← Back
               </button>
               <header>
                    <h1>{post.title}</h1>
                    <div className="post-meta">
                         <span className="author">By {post.author_name || 'Anonymous'}</span>
                         <span className="date">
                              {new Date(post.created_at).toLocaleDateString()}
                         </span>
                         <span className="read-time">
                              {post.read_time} min read
                         </span>
                    </div>
                    <div className="tags">
                         {post.tags.map((tag) => (
                              <span key={tag} className="tag">
                                   {tag}
                              </span>
                         ))}
                    </div>
               </header>
               <div className="post-content">
                    {post.content.split('\n').map((paragraph, index) => {
                         if (paragraph.trim().startsWith('##')) {
                              return (
                                   <h2 key={index}>
                                        {paragraph.replace('##', '').trim()}
                                   </h2>
                              )
                         }
                         if (paragraph.trim().startsWith('###')) {
                              return (
                                   <h3 key={index}>
                                        {paragraph.replace('###', '').trim()}
                                   </h3>
                              )
                         }
                         if (paragraph.trim().startsWith('-')) {
                              return (
                                   <li key={index}>
                                        {paragraph.replace('-', '').trim()}
                                   </li>
                              )
                         }
                         if (paragraph.trim()) {
                              return <p key={index}>{paragraph}</p>
                         }
                         return null
                    })}
               </div>

               {isAuthor && (
                    <div className="post-actions">
                         <button
                              onClick={() => navigate(`/edit/${post.id}`)}
                              className="post-action-button"
                              disabled={deleting}
                         >
                              Edit Post
                         </button>
                         <button
                              onClick={handleDelete}
                              className="post-action-button delete"
                              disabled={deleting}
                         >
                              {deleting ? 'Deleting...' : 'Delete Post'}
                         </button>
                    </div>
               )}

               <Comments postId={post.id} />
          </article>
     )
}
