import { ProtectedRoute } from '../components/ProtectedRoute';
import { PostEditor } from '../components/PostEditor';

export function CreatePostPage() {
  return (
    <ProtectedRoute>
      <PostEditor />
    </ProtectedRoute>
  );
}
