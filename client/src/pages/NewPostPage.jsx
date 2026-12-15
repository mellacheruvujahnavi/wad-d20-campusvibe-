// F2 · Posts · Week 8 · the New post page: the Composer, then "Latest on campus".
// Week 8:  load /data/posts.json and /data/users.json in useEffect; show the 5 newest.
//          Post adds the new card to the top of the list in state.
// Week 10: Post calls the API; on 400 show the server's message and keep the text.
import { useEffect, useState } from "react";
import Composer from "../components/Composer.jsx";
import PostCard from "../components/PostCard.jsx";

export default function NewPostPage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // TODO: fetch both JSON files, then setPosts(...) and setUsers(...)
  }, []);

  function addPost(text) {
    // TODO: const newPost = { _id: "new" + Date.now(), authorId: "u1", text, hypeCount: 0, hidden: false,
    //                        createdAt: new Date().toISOString() };
    // TODO: setPosts([...posts, newPost])  (the newest posts are at the END of the list)
  }

  const authorOf = (post) => users.find((user) => user._id === post.authorId);
  // TODO: the 5 newest = the last 5, newest first
  const latest = [];

  return (
    <div>
      <h1>New post</h1>
      <Composer onPost={addPost} />
      <h2 className="h5">Latest on campus</h2>
      {latest.map((post) => (
        <PostCard key={post._id} post={post} author={authorOf(post)} />
      ))}
    </div>
  );
}
