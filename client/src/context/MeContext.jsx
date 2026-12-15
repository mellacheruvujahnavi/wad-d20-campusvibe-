// F2 · Posts · Week 9 · "who am I?" for the whole app.
// In main.jsx:  <MeProvider><App /></MeProvider>
// In any component:  const { me, setMe } = useMe();   (me is a user id: "u1" Meera, "u3" Ananya, "u9" Moderator)
// The Navbar's "Viewing as" picker calls setMe. The Composer and every 🔥 button read me.
// Week 10: also tell api.js who is asking: setUserId(me).
import { createContext, useContext, useState } from "react";

const MeContext = createContext(null);

export function MeProvider(props) {
  const [me, setMe] = useState("u1");

  // TODO (Week 10): useEffect(() => setUserId(me), [me]);   (import { setUserId } from "../api.js")

  return <MeContext.Provider value={{ me, setMe }}>{props.children}</MeContext.Provider>;
}

export function useMe() {
  return useContext(MeContext);
}
