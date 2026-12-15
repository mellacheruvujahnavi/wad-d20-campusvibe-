// F3 · Feed · Week 9 · the moderator's frame: a sidebar and an <Outlet /> for the page inside.
// Show it only when me is the moderator (u9) — Week 11 makes that a real role check.
import { Link, Outlet } from "react-router-dom";

export default function ModLayout() {
  return (
    <div className="row">
      <aside className="col-md-3 col-lg-2">
        <h2 className="h6">Moderator</h2>
        <nav className="nav flex-column">
          <Link className="nav-link" to="/mod/reports">Vibe check</Link>
        </nav>
      </aside>
      <section className="col-md-9 col-lg-10">
        <Outlet />
      </section>
    </div>
  );
}
