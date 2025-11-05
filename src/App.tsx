import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { PostPage } from './pages/PostPage';
import { AuthPage } from './pages/AuthPage';
import { CreatePostPage } from './pages/CreatePostPage';
import { EditPostPage } from './pages/EditPostPage';
import { ThemeToggle } from './components/ThemeToggle';
import { useAuth } from './contexts/AuthContext';
import './App.css';

function UserNav() {
  const { user, signOut } = useAuth();

  if (!user) {
    return (
      <Link to="/auth" className="nav-button">
        Sign In
      </Link>
    );
  }

  return (
    <div className="user-nav">
      <Link to="/create" className="nav-button">
        New Post
      </Link>
      <span className="user-email">{user.email}</span>
      <button onClick={signOut} className="nav-button sign-out-button">
        Sign Out
      </button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="container header-content">
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div>
                <h1 className="site-title">My Blog</h1>
                <p className="site-description">Thoughts on web development and technology</p>
              </div>
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <UserNav />
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/create" element={<CreatePostPage />} />
            <Route path="/edit/:id" element={<EditPostPage />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2024 My Blog. Built with React and TypeScript.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
