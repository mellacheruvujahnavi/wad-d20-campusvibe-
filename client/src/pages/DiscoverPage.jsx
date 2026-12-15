// F1 · Profiles · Week 8 · Discover people.
// Week 8:  load /data/users.json in useEffect; everyone except Meera (u1) and the moderator (8 people).
//          Keep the search text and the chosen interest in useState.
// Week 10: load from your API instead (api.js), and the interest filter calls ?interest=.
import { useEffect, useState } from "react";
import PersonCard from "../components/PersonCard.jsx";

const INTERESTS = ["CODING", "BADMINTON", "MUSIC", "CRICKET", "ART", "PHOTOGRAPHY"];

export default function DiscoverPage() {
  const [people, setPeople] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [interest, setInterest] = useState("");

  useEffect(() => {
    // TODO: fetch("/data/users.json") -> keep _id !== "u1" and role !== "MODERATOR" -> setPeople(...)
  }, []);

  // TODO: keep people whose name or handle contains searchText (ignore capitals)
  //       and, when interest isn't "", whose interests include it.
  const shown = people;

  return (
    <div>
      <h1>Discover people</h1>
      <input className="form-control mb-2" placeholder="Search names or @handles…"
             value={searchText} onChange={(event) => setSearchText(event.target.value)} />
      <div className="mb-3">
        {INTERESTS.map((name) => (
          <button key={name} className={"chip" + (interest === name ? " on" : "")}
                  onClick={() => setInterest(interest === name ? "" : name)}>
            {name}
          </button>
        ))}
      </div>
      <p>{shown.length} people</p>
      <div className="row g-3">
        {shown.map((user) => (
          <div className="col-12 col-md-6 col-lg-3" key={user._id}>
            <PersonCard user={user} />
          </div>
        ))}
      </div>
    </div>
  );
}
