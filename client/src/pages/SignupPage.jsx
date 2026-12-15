// CampusVibe · supplied layout (Week 11). F2 · Posts adds the logic.
// TODO (F2):
//  1. Keep name, email, handle, password, branch and year in useState (controlled inputs).
//  2. On submit: await signup({ name, email, handle, password, branch, year: Number(year) });  (from ../api.js)
//  3. On success go to the Login page. On error (409 email or handle used, 400 weak password) show error.message.

export default function SignupPage() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h1 className="h3 mb-3">Join CampusVibe</h1>
        <form>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Full name</label>
            <input className="form-control" id="name" type="text" placeholder="Kavya" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input className="form-control" id="email" type="email" placeholder="kavya@campusvibe.test" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="handle">@handle</label>
            <input className="form-control" id="handle" type="text" placeholder="kavya.k" />
            <div className="form-text">3 to 15 lowercase letters, numbers or dots</div>
          </div>
          <div className="row">
            <div className="col mb-3">
              <label className="form-label" htmlFor="branch">Branch</label>
              <select className="form-select" id="branch">
                <option>CSE</option><option>ECE</option><option>EEE</option><option>IT</option><option>MECH</option>
              </select>
            </div>
            <div className="col mb-3">
              <label className="form-label" htmlFor="year">Year</label>
              <select className="form-select" id="year">
                <option>1</option><option>2</option><option>3</option><option>4</option>
              </select>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-control" id="password" type="password" />
            <div className="form-text">At least 8 characters, with a letter and a number</div>
          </div>
          <button className="btn btn-vibe w-100" type="submit">Sign up</button>
        </form>
      </div>
    </div>
  );
}
