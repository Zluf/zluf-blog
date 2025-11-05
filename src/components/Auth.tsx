import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export function Auth() {
     const [isLogin, setIsLogin] = useState(true)
     const [email, setEmail] = useState('')
     const [password, setPassword] = useState('')
     const [error, setError] = useState('')
     const [loading, setLoading] = useState(false)
     const [successMessage, setSuccessMessage] = useState('')

     const { signIn, signUp } = useAuth()
     const navigate = useNavigate()

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault()
          setError('')
          setSuccessMessage('')
          setLoading(true)

          // Basic validation
          if (!email || !password) {
               setError('Please fill in all fields')
               setLoading(false)
               return
          }

          if (password.length < 6) {
               setError('Password must be at least 6 characters')
               setLoading(false)
               return
          }

          try {
               if (isLogin) {
                    const { error } = await signIn(email, password)
                    if (error) {
                         setError(error.message)
                    } else {
                         navigate('/')
                    }
               } else {
                    const { error } = await signUp(email, password)
                    if (error) {
                         setError(error.message)
                    } else {
                         setSuccessMessage(
                              'Account created! Please check your email to verify your account.'
                         )
                         setEmail('')
                         setPassword('')
                    }
               }
          } catch (err) {
               setError('An unexpected error occurred')
          } finally {
               setLoading(false)
          }
     }

     return (
          <div className="auth-container">
               <div className="auth-card">
                    <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                    <p className="auth-subtitle">
                         {isLogin
                              ? 'Sign in to manage your blog posts'
                              : 'Sign up to start creating content'}
                    </p>

                    <form onSubmit={handleSubmit} className="auth-form">
                         <div className="form-group">
                              <label htmlFor="email">Email</label>
                              <input
                                   id="email"
                                   type="email"
                                   value={email}
                                   onChange={(e) => setEmail(e.target.value)}
                                   placeholder="your@email.com"
                                   disabled={loading}
                                   autoComplete="email"
                              />
                         </div>

                         <div className="form-group">
                              <label htmlFor="password">Password</label>
                              <input
                                   id="password"
                                   type="password"
                                   value={password}
                                   onChange={(e) => setPassword(e.target.value)}
                                   placeholder="••••••••"
                                   disabled={loading}
                                   autoComplete={
                                        isLogin
                                             ? 'current-password'
                                             : 'new-password'
                                   }
                              />
                         </div>

                         {error && <div className="auth-error">{error}</div>}
                         {successMessage && (
                              <div className="auth-success">
                                   {successMessage}
                              </div>
                         )}

                         <button
                              type="submit"
                              className="auth-button"
                              disabled={loading}
                         >
                              {loading
                                   ? 'Loading...'
                                   : isLogin
                                   ? 'Sign In'
                                   : 'Sign Up'}
                         </button>
                    </form>

                    <div className="auth-toggle">
                         {isLogin
                              ? "Don't have an account? "
                              : 'Already have an account? '}
                         <button
                              type="button"
                              onClick={() => {
                                   setIsLogin(!isLogin)
                                   setError('')
                                   setSuccessMessage('')
                              }}
                              className="auth-toggle-button"
                              disabled={loading}
                         >
                              {isLogin ? 'Sign Up' : 'Sign In'}
                         </button>
                    </div>
               </div>
          </div>
     )
}
