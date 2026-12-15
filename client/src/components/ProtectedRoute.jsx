// F3 · Feed · Week 11 · guards a page.
// Visitors (not logged in) go to /login. If role="MODERATOR" is given, students see "Moderators only".
// Use it in App.jsx:  <Route path="feed" element={<ProtectedRoute><FeedPage /></ProtectedRoute>} />
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute(props) {
  const { user } = useAuth();

  // TODO: no user -> return <Navigate to="/login" />
  // TODO: props.role and user.role !== props.role -> "Moderators only. You are logged in as @…"
  return props.children;
}
