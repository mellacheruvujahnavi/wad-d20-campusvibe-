// F3 · Feed · Week 8 · the two tabs: Following and 🔥 Trending.
// Use it:  <FeedTabs tab={tab} onChange={setTab} />   (tab is "following" or "trending")
export default function FeedTabs(props) {
  return (
    <ul className="nav nav-tabs mb-3">
      <li className="nav-item">
        <button className={"nav-link" + (props.tab === "following" ? " active" : "")}
                onClick={() => props.onChange("following")}>Following</button>
      </li>
      {/* TODO: the 🔥 Trending tab, the same way (Squad of 2: optional) */}
    </ul>
  );
}
