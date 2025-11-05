-- ============================================
-- Blog Platform Database Schema for Supabase
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- (Dashboard > SQL Editor > New Query)

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- BLOG POSTS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  author_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published BOOLEAN DEFAULT TRUE,
  tags TEXT[] DEFAULT '{}',
  read_time INTEGER DEFAULT 5
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS blog_posts_author_id_idx ON blog_posts(author_id);
CREATE INDEX IF NOT EXISTS blog_posts_created_at_idx ON blog_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS blog_posts_published_idx ON blog_posts(published);

-- ============================================
-- COMMENTS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  author_name TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS comments_post_id_idx ON comments(post_id);
CREATE INDEX IF NOT EXISTS comments_author_id_idx ON comments(author_id);
CREATE INDEX IF NOT EXISTS comments_created_at_idx ON comments(created_at DESC);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on both tables
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- ============================================
-- BLOG POSTS RLS POLICIES
-- ============================================

-- Anyone can view published posts
CREATE POLICY "Anyone can view published posts"
  ON blog_posts
  FOR SELECT
  USING (published = true);

-- Authenticated users can view their own drafts
CREATE POLICY "Users can view their own drafts"
  ON blog_posts
  FOR SELECT
  USING (auth.uid() = author_id);

-- Authenticated users can create posts
CREATE POLICY "Authenticated users can create posts"
  ON blog_posts
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Users can update their own posts
CREATE POLICY "Users can update their own posts"
  ON blog_posts
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- Users can delete their own posts
CREATE POLICY "Users can delete their own posts"
  ON blog_posts
  FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- ============================================
-- COMMENTS RLS POLICIES
-- ============================================

-- Anyone can view comments on published posts
CREATE POLICY "Anyone can view comments on published posts"
  ON comments
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM blog_posts
      WHERE blog_posts.id = comments.post_id
      AND blog_posts.published = true
    )
  );

-- Authenticated users can create comments
CREATE POLICY "Authenticated users can create comments"
  ON comments
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Users can update their own comments
CREATE POLICY "Users can update their own comments"
  ON comments
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- Users can delete their own comments
CREATE POLICY "Users can delete their own comments"
  ON comments
  FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for blog_posts
DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for comments
DROP TRIGGER IF EXISTS update_comments_updated_at ON comments;
CREATE TRIGGER update_comments_updated_at
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- OPTIONAL: Seed some initial data
-- ============================================

-- Note: You can uncomment and run this section after authentication is set up
-- to add some sample posts. Replace 'YOUR_USER_ID' with an actual user ID
-- from your auth.users table.

/*
INSERT INTO blog_posts (title, content, excerpt, author_id, author_name, tags, read_time)
VALUES
  (
    'Getting Started with React 19',
    '## Introduction\n\nReact 19 brings exciting new features to the table.\n\n## Key Features\n\n- Improved performance\n- Better developer experience\n- New hooks and APIs\n\n## Conclusion\n\nReact 19 is a game-changer for modern web development.',
    'Discover the exciting new features in React 19 and how they improve modern web development.',
    'YOUR_USER_ID',
    'Admin',
    ARRAY['React', 'JavaScript', 'Web Development'],
    5
  ),
  (
    'TypeScript Best Practices',
    '## Why TypeScript?\n\nTypeScript adds type safety to JavaScript.\n\n## Best Practices\n\n- Use strict mode\n- Leverage type inference\n- Define interfaces clearly\n\n## Conclusion\n\nTypeScript makes your code more maintainable.',
    'Learn the best practices for writing clean and maintainable TypeScript code.',
    'YOUR_USER_ID',
    'Admin',
    ARRAY['TypeScript', 'Best Practices', 'Programming'],
    8
  );
*/

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Run these queries to verify the setup:
-- SELECT * FROM blog_posts;
-- SELECT * FROM comments;
-- SELECT tablename, policyname FROM pg_policies WHERE schemaname = 'public';
