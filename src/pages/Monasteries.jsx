import { useState } from "react";
import monasteries from "../data/monasteries.json";
import { Link } from "react-router-dom";
import "../styles/Monasteries.css";

export default function Monasteries() {
  const [search, setSearch] = useState("");

  const filtered = monasteries.filter(m =>
  (m.name?.toLowerCase().includes(search.toLowerCase())) ||
  (m.state?.toLowerCase().includes(search.toLowerCase()))
);

  return (
    <div className="monasteries-page">
      <h1>Monasteries of Sikkim</h1>
      <label><b>Search Monasteries</b></label>
      <input
      className="search-bar"
        type="text"
        placeholder="Search by name or state..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="cards-container highlight">
        <h2>Must Visit Monasteries</h2>
          {monasteries.slice(0, 5).map(m => (
          <div className="mini" key={m.id}>
            <Link to={`/details/${m.id}`}><img src={m.image} alt={m.name} /></Link>
          </div>
        ))}
      </div>
      <div className="cards-container">
        {filtered.map((m, index) => (
          <div key={index} className="card">
            <img src={m.image}></img>
            <h3><Link to={`/details/${m.id}`}>{m.name}</Link></h3>
            <p>{m.shortdescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

