# Blog Platform - Setup Guide

This guide will help you set up authentication and authorization for the blog platform using Supabase.

## Prerequisites

-    Node.js and npm installed
-    A Supabase account (free tier is sufficient)

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in or create an account
2. Click "New Project"
3. Fill in the project details:
     - **Project Name**: Choose any name (e.g., "Blog Platform")
     - **Database Password**: Create a strong password (save this for later)
     - **Region**: Choose the region closest to you
4. Click "Create new project" and wait for the project to be set up

## Step 2: Get Your Supabase Credentials

1. Once your project is ready, go to **Settings** (gear icon in the sidebar)
2. Navigate to **API** section
3. You'll need two values:
     - **Project URL** (under "Project URL")
     - **anon/public key** (under "Project API keys")

## Step 3: Configure Environment Variables

1. Open the `.env` file in the project root
2. Replace the placeholder values with your actual Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Save the file

## Step 4: Set Up the Database Schema

1. In your Supabase dashboard, go to the **SQL Editor** (in the sidebar)
2. Click "New Query"
3. Open the `supabase-schema.sql` file from your project root
4. Copy all the SQL code from that file
5. Paste it into the SQL Editor in Supabase
6. Click "Run" to execute the SQL

This will create:

-    `blog_posts` table for storing blog posts
-    `comments` table for storing comments
-    Row Level Security (RLS) policies for authorization
-    Indexes for better performance
-    Triggers for automatic timestamp updates

## Step 5: Install Dependencies

```bash
npm install
```

## Step 6: Start the Development Server

```bash
npm run dev
```

Or if you encounter file watcher issues on Linux:

```bash
npm run build && npm run preview
```

## Step 7: Test the Application

1. Open your browser to the URL shown in the terminal (usually http://localhost:5173)
2. Click "Sign In" in the header
3. Create a new account by clicking "Sign Up"
4. Check your email for the confirmation link and click it
5. Once confirmed, sign in with your credentials

## Features Available After Setup

### Authentication

-    ✅ Email/Password sign up and sign in
-    ✅ Email verification (automatic via Supabase)
-    ✅ User session management
-    ✅ Sign out functionality

### Authorization & Content Management

-    ✅ Create new blog posts (authenticated users only)
-    ✅ Edit your own blog posts
-    ✅ Delete your own blog posts
-    ✅ Publish/unpublish posts
-    ✅ View all published posts (everyone)
-    ✅ View your own drafts (only you)

### Comments

-    ✅ View comments on published posts (everyone)
-    ✅ Post comments (authenticated users only)
-    ✅ Delete your own comments
-    ✅ Real-time comment updates

## Row Level Security (RLS) Policies

The database is secured with RLS policies that ensure:

**Blog Posts:**

-    Anyone can view published posts
-    Authors can view their own drafts
-    Only authenticated users can create posts
-    Authors can only edit/delete their own posts

**Comments:**

-    Anyone can view comments on published posts
-    Only authenticated users can create comments
-    Authors can only edit/delete their own comments

## Troubleshooting

### Can't sign in after creating an account

-    Check your email for the verification link
-    Make sure you clicked the confirmation link before trying to sign in

### "Missing Supabase environment variables" error

-    Double-check that your `.env` file has the correct values
-    Make sure the file is named `.env` exactly (not `.env.txt`)
-    Restart your development server after changing the `.env` file

### Database errors when creating posts or comments

-    Make sure you ran the entire `supabase-schema.sql` script
-    Check the Supabase dashboard > Database > Tables to verify the tables exist
-    Check the Authentication > Policies to verify RLS policies are enabled

### File watcher limit errors on Linux

Run this command:

```bash
sudo sysctl fs.inotify.max_user_watches=524288
```

Or use the production build instead:

```bash
npm run build && npm run preview
```

## Optional: Customize Email Templates

1. Go to your Supabase dashboard
2. Navigate to **Authentication** > **Email Templates**
3. Customize the confirmation and password reset emails
4. Update the site URL if deploying to production

## Next Steps

-    Add more features (tags filtering, search, etc.)
-    Deploy to production (Vercel, Netlify, etc.)
-    Add social login providers
-    Implement user profiles
-    Add rich text editor for posts
-    Add image upload functionality

## Support

If you encounter issues:

1. Check the browser console for error messages
2. Check the Supabase logs in the dashboard
3. Verify your environment variables are correct
4. Make sure you ran all the SQL setup steps
