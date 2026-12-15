// F1 · Profiles · Week 9 · a profile at /u/:handle, with counts and that person's posts (F2's PostCard).
// Week 9:  from the sample JSON. Week 10: from GET /api/users/:handle, with Follow / Unfollow.
import { useParams } from "react-router-dom"; // Week 9: npm install react-router-dom

export default function ProfilePage() {
  const { handle } = useParams();

  // TODO: load users, posts and follows; find the user with this handle
  // TODO: not found -> <p>No one with that handle</p>
  // TODO: counts: posts (not hidden), followers, following. Meera: 2 · 2 · 4
  return <h1>@{handle}</h1>;
}
