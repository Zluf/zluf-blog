export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  author_id: string;
  author_name: string | null;
  created_at: string;
  updated_at: string;
  published: boolean;
  tags: string[];
  read_time: number;
}

export interface Comment {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string | null;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface CreateBlogPostInput {
  title: string;
  content: string;
  excerpt?: string;
  tags?: string[];
  published?: boolean;
  read_time?: number;
}

export interface UpdateBlogPostInput {
  title?: string;
  content?: string;
  excerpt?: string;
  tags?: string[];
  published?: boolean;
  read_time?: number;
}
