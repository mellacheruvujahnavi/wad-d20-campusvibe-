// CampusVibe · supplied in Week 11. You don't need to change this file.
// Remembers who is logged in and sends their token with every api.js request.
//
// In main.jsx:  <AuthProvider><App /></AuthProvider>
// In any page:  const { user, login, logout } = useAuth();
//               user is null (visitor) or { handle, role, token }
import { createContext, useContext, useState } from "react";
import { setToken } from "../api.js";

const AuthContext = createContext(null);

function loadSavedUser() {
  try {
    const saved = JSON.parse(localStorage.getItem("cv-user"));
    if (saved && saved.token) {
      setToken(saved.token);
      return saved;
    }
  } catch {
    // nothing saved, or not valid JSON
  }
  return null;
}

export function AuthProvider(props) {
  const [user, setUser] = useState(loadSavedUser);

  // Call this with the server's login reply: { token, handle, role }
  function login(reply) {
    const newUser = { handle: reply.handle, role: reply.role, token: reply.token };
    localStorage.setItem("cv-user", JSON.stringify(newUser));
    setToken(reply.token);
    setUser(newUser);
  }

  function logout() {
    localStorage.removeItem("cv-user");
    setToken(null);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user: user, login: login, logout: logout }}>{props.children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
