// F2 · Posts · Week 8 · the composer: a controlled text box with a live "47 / 280".
// Use it:  <Composer onPost={(text) => ...} />
import { useState } from "react";

const LIMIT = 280;

export default function Composer(props) {
  const [text, setText] = useState("");

  // TODO: tooLong = text.length > LIMIT
  const tooLong = false;

  function post() {
    // TODO: call props.onPost(text.trim()), then clear the box (setText(""))
  }

  return (
    <div className="post-card mb-4">
      <label className="form-label" htmlFor="postText">New post</label>
      <textarea id="postText" className="form-control" rows="4" placeholder="What's happening on campus?"
                value={text} onChange={(event) => setText(event.target.value)} />
      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className={"counter" + (tooLong ? " too-long" : "")}>{text.length} / {LIMIT}</span>
        {/* TODO: disable Post when tooLong or the text is empty */}
        <button className="btn btn-vibe" onClick={post}>Post</button>
      </div>
    </div>
  );
}
