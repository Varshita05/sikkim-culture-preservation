import monasteries from "../data/monasteries.json";
import { Link } from "react-router-dom";
import PageReader from "../components/PageReader";
//import Calendar from "react-calendar";
import MapPopUp from "../components/MapPopUp";

export default function Home() {
  return (
    <div className="home">
      <section className="hero" id="readable-section">
        <h1>Sikkim Monasteries and their culture</h1>
      <section>
        <div className="about-card" id="readable-section">
          <p>
            Sikkim is a region deeply rooted in Buddhist traditions, and its landscape is dotted with
            numerous monasteries, or "gompas," that are central to its cultural and spiritual identity. 
            These sacred spaces are not only places of worship but also serve as important centers for learning,
            art, and community.
          </p>
          <h2 id="readable-section">History and Significance</h2>
          <ul id="readable-section">
            <li>
              <b>Establishment of Monasteries:</b> The establishment of major monasteries began in the 17th century with the arrival of three holy lamas from Tibet. The first monastery, Dubdi Monastery, was founded in 1701 by the first Chogyal (king) of Sikkim.
            </li>
            <br></br>
            <li>
              <b>Cultural Hubs:</b> The monasteries have played a vital role in preserving Sikkim's rich cultural heritage. They house valuable collections of ancient manuscripts, religious artifacts, and thangkas (Tibetan scroll paintings). Monks and nuns dedicate themselves to studying and preserving these traditions.
            </li>
          </ul>
        </div>
      </section>
      
      </section>

      <h1>Featured Monasteries</h1>
      <div className="cards">
        {monasteries.slice(0, 4).map(m => (
          <div className="card" key={m.id}>
            <img src={m.image} alt={m.name} />
            <h3>{m.name}</h3>
            <p>{m.location}</p>
            <Link to={`/details/${m.id}`}>View Details</Link>
          </div>
        ))}
      </div>
      <MapPopUp/>
     <PageReader 
  parentSelector="#readable-section" 
  childSelector="p, h2, ul, ol" 
  voiceName="Google India English" 
/>

    </div>
  );
}
