// F2 · Posts · Week 8 · one post card, used everywhere (F3's FeedPage and F1's ProfilePage reuse it).
// Use it:  <PostCard post={post} author={author} />
// The text is shown with {post.text}: React always shows it as plain text, never as HTML.
import { useState } from "react";

export default function PostCard(props) {
  const post = props.post;
  const author = props.author;

  // temporary: resets on refresh; from Week 10 the server keeps it
  const [hyped, setHyped] = useState(false);

  // TODO: count = post.hypeCount, plus 1 when hyped; label "Hyped" when hyped, else "Hype"
  const count = post.hypeCount;
  const label = "Hype";

  return (
    <div className="post-card mb-3">
      <div className="d-flex align-items-center gap-2">
        <span className={"avatar " + author.colour}>{author.avatar}</span>
        <div>
          <b>{author.name}</b> <span className="handle">@{author.handle}</span>
        </div>
      </div>
      <p className="post-text my-2">{post.text}</p>
      <div className="d-flex justify-content-between">
        <button className={"hype" + (hyped ? " on" : "")} onClick={() => setHyped(!hyped)}>
          🔥 {label} · {count}
        </button>
        <button className="btn btn-link btn-sm">⚑ Report</button>
      </div>
    </div>
  );
}
