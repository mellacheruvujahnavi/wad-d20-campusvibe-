// F3 · Feed · Week 8 · the Feed.
// Week 8:  load posts, follows and users in useEffect. Following = Meera (u1) and the 4 people she follows,
//          newest first (14 posts). Trending = the 10 most-hyped visible posts (s21 first).
//          Every post is drawn with F2's PostCard: that's composition.
// Week 10: GET /api/feed?page= (10 per page, the supplied Pager) and /api/trending.
import { useEffect, useState } from "react";
import FeedTabs from "../components/FeedTabs.jsx";
import PostCard from "../components/PostCard.jsx";

export default function FeedPage() {
  const [tab, setTab] = useState("following");
  const [posts, setPosts] = useState([]);
  const [follows, setFollows] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // TODO: fetch /data/posts.json, /data/follows.json and /data/users.json -> the three setters
  }, []);

  // TODO: following = posts by "u1" and the ids Meera follows, not hidden, newest first
  const following = [];
  // TODO: trending = visible posts sorted by hypeCount (highest first), first 10
  const trending = [];

  const shown = tab === "following" ? following : trending;
  const authorOf = (post) => users.find((user) => user._id === post.authorId);

  return (
    <div>
      <FeedTabs tab={tab} onChange={setTab} />
      {shown.map((post) => (
        <PostCard key={post._id} post={post} author={authorOf(post)} />
      ))}
    </div>
  );
}
