# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a simple blog platform built with React 19, TypeScript, and Vite. It features a modern card-based design with light/dark theme support and client-side routing.

## Development Commands

### Running the Application
```bash
npm run dev        # Start development server (default: http://localhost:5173)
npm run build      # Build for production (output: dist/)
npm run preview    # Preview production build (default: http://localhost:4173)
npm run lint       # Run ESLint on the codebase
```

### Known Issue: File Watchers
On Linux systems, the dev server may fail with `ENOSPC: System limit for number of file watchers reached`. If this occurs, use production mode instead:
```bash
npm run build && npm run preview
```

Or increase the file watcher limit:
```bash
sudo sysctl fs.inotify.max_user_watches=524288
```

## Architecture

### Core Application Structure

**Application Entry Point (`src/main.tsx`)**
- Wraps the entire app with `ThemeProvider` for global theme management
- Uses React StrictMode for development checks

**Main App Component (`src/App.tsx`)**
- Sets up React Router with `BrowserRouter`
- Defines route structure: home (`/`) and individual post view (`/post/:id`)
- Renders consistent header (with theme toggle) and footer across all pages

### Routing Architecture

The app uses client-side routing with two main routes:
- `/` - Home page displaying all blog posts in a grid
- `/post/:id` - Individual blog post detail view

Pages are thin wrappers that render components with mock data. To add a new route, update `src/App.tsx` and create a corresponding page in `src/pages/`.

### Theme System

**Global Theme Management**
The theme system is built on React Context and uses CSS custom properties for styling:

1. **ThemeContext** (`src/contexts/ThemeContext.tsx`)
   - Provides `theme` state ('light' | 'dark') and `toggleTheme` function
   - Automatically detects system preference on first load
   - Persists theme choice to localStorage
   - Applies theme by setting `data-theme` attribute on `document.documentElement`

2. **CSS Variables** (`src/index.css`)
   - All colors are defined as CSS custom properties in `:root`
   - Dark theme overrides these variables using `[data-theme='dark']` selector
   - Variables include: `--bg-primary`, `--bg-secondary`, `--text-primary`, `--text-secondary`, `--link-color`, `--tag-bg`, etc.

3. **Theme Toggle** (`src/components/ThemeToggle.tsx`)
   - Circular button in header with sun/moon icons
   - Uses `useTheme()` hook to access theme state

**To use theme in a new component:**
```tsx
import { useTheme } from '../contexts/ThemeContext';

const MyComponent = () => {
  const { theme, toggleTheme } = useTheme();
  // Use theme state or toggleTheme function
};
```

**To add a new themed style:**
1. Add CSS variable to `:root` in `src/index.css` for light mode
2. Add dark mode value in `[data-theme='dark']` selector
3. Use the variable in component CSS: `color: var(--variable-name);`

### Data Layer

**Current Implementation**
- Mock data stored in `src/data/mockPosts.ts`
- Blog posts typed with `BlogPost` interface from `src/types/blog.ts`
- Components receive data via props

**To Replace with Real Data**
1. Create API service in `src/services/` or `src/api/`
2. Update pages to fetch data (consider React Query or SWR for state management)
3. Replace mock data imports with API calls
4. Add loading and error states to components

### Component Architecture

**Presentation Components**
- `BlogList`: Renders grid of blog post cards with excerpts, tags, and metadata
- `BlogPost`: Renders full blog post with simple markdown-like parsing (##, ###, -)
- `ThemeToggle`: Button for toggling light/dark theme

**Page Components**
Pages are thin wrappers that pass mock data to presentation components:
- `Home`: Renders `BlogList` with all posts
- `PostPage`: Renders `BlogPost` for specific post ID

### TypeScript Configuration

The project uses TypeScript with `verbatimModuleSyntax` enabled:
- Type-only imports must use `import type { ... }` syntax
- Applies to types like `ReactNode`, `BlogPost`, etc.
- Build will fail if regular imports are used for types

Example:
```tsx
// Correct
import type { ReactNode } from 'react';

// Incorrect - will cause build error
import { ReactNode } from 'react';
```

## Styling System

**CSS Architecture**
- Global styles and CSS variables in `src/index.css`
- Component-specific styles in `src/App.css`
- No CSS modules or CSS-in-JS libraries used
- All colors reference CSS custom properties for theme support

**Adding New Styles**
- Use CSS custom properties for any color values
- Add transitions for theme-aware properties: `transition: background-color 0.3s ease;`
- Follow existing naming conventions for CSS variables (e.g., `--text-primary`, `--bg-secondary`)

## State Management

**Current State**
- Theme state: React Context (`ThemeContext`)
- Router state: React Router
- No global state management library

**If Adding Global State**
Consider lightweight solutions like Zustand or Jotai that align with the project's minimal approach.
