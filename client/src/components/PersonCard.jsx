// F1 · Profiles · Week 8 · one person card. Everything it shows comes from props.
// Use it:  <PersonCard user={user} />
// Week 9: the name links to "/u/" + user.handle. Week 10: the Follow button calls the API.
export default function PersonCard(props) {
  const user = props.user;

  return (
    <div className="person-card h-100 text-center">
      <div className={"avatar " + user.colour}>{user.avatar}</div>
      <h3 className="h6 mt-2">{user.name}</h3>
      <p className="handle">@{user.handle} · {user.branch} · Year {user.year}</p>
      {/* TODO: the interests, each as <span className="chip">…</span> (use .map with a key) */}
      <button className="btn btn-vibe btn-sm">Follow</button>
    </div>
  );
}
