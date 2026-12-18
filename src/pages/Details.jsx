import { useParams } from "react-router-dom";
import monasteries from "../data/monasteries.json";
import "../styles/Details.css";

export default function Details() {
  const { id } = useParams();
  const monastery = monasteries.find(m => m.id === parseInt(id));

  if (!monastery) return <p>Monastery not found.</p>;

  return (
      <div className="details">
        <h1>{monastery.name}</h1>
        <section>

        <iframe 
          src={monastery.view} alt={"Monastery View"}
          width="500" 
          height="400"
          allowfullscreen 
          loading="lazy" 
          referrerpolicy="no-referrer-when-downgrade">
        </iframe>
      

        <p className="monastery-info"><h1>{monastery.area}</h1><br></br>
        {monastery.description}</p>
        </section>

        <h2>Events at {monastery.name}</h2>
          <div className="cards">
        {monastery.events.map(m => (
          <div className="card" key={m.id}>
            <img src={m.image} alt={m.name} />
            <h3>{m.name}</h3>
            <p>{m.shortdescription}</p>
          </div>
        ))}
      </div>

        <h3>Location</h3>
        <iframe
          src={`https://www.google.com/maps?q=${encodeURIComponent(monastery.name + ', ' + monastery.area)}&output=embed`}
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Google Maps"
        ></iframe>
      </div>
  );
}
