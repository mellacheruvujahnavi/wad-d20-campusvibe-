// CampusVibe · supplied layout (Week 11). F1 · Profiles adds the logic.
// TODO (F1):
//  1. Keep email and password in useState (controlled inputs).
//  2. On submit: const reply = await login(email, password);   (from ../api.js)
//  3. Save it with login from useAuth() (call it saveLogin to avoid the same name), then go to /feed.
//  4. On error, show error.message in the red alert.

export default function LoginPage() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h1 className="h3 mb-3">Log in</h1>
        <form>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input className="form-control" id="email" type="email" placeholder="meera@campusvibe.test" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-control" id="password" type="password" />
          </div>
          <button className="btn btn-vibe w-100" type="submit">Log in</button>
        </form>
        {/* <div className="alert alert-danger mt-3">Email or password is incorrect</div> */}
        <p className="mt-3">New here? Create an account</p>
      </div>
    </div>
  );
}
