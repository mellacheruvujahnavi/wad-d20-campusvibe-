// Built together in Week 8. Week 9: replace the buttons with <Link to="/feed"> etc.,
// and F2 adds the "Viewing as" picker that calls setMe from MeContext.
export default function Navbar(props) {
  const go = props.onNavigate;

  return (
    <nav className="navbar navbar-expand navbar-dark navbar-vibe">
      <div className="container">
        <button className="navbar-brand btn btn-link" onClick={() => go("home")}>CampusVibe</button>
        <div className="navbar-nav ms-auto">
          <button className="nav-link btn btn-link" onClick={() => go("home")}>Home</button>
          <button className="nav-link btn btn-link" onClick={() => go("feed")}>Feed</button>
          <button className="nav-link btn btn-link" onClick={() => go("discover")}>Discover</button>
          <button className="nav-link btn btn-link" onClick={() => go("new")}>New post</button>
        </div>
        <span className="navbar-text ms-3">@meera.codes</span>
      </div>
    </nav>
  );
}
