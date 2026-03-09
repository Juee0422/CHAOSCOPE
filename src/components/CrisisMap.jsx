import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import crisisData from "../data/crisisData";
import L from "leaflet";

function ResizeMap() {
  const map = useMap();

  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);

  return null;
}
function getRiskIcon(risk) {

  let color = "green";

  if (risk > 70) color = "red";
  else if (risk > 40) color = "orange";

  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
}
function CrisisMap() {
    const [filter, setFilter] = useState("all");
    const filteredCrises = crisisData.filter((crisis) => {

  if (filter === "high") return crisis.risk > 70;

  if (filter === "medium") return crisis.risk > 40 && crisis.risk <= 70;

  if (filter === "low") return crisis.risk <= 40;

  return true;

});
  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Global Crisis Map</h2>
    <div style={{ marginBottom: "10px" }}>

<button onClick={() => setFilter("all")}>All</button>

<button onClick={() => setFilter("high")}>High Risk</button>

<button onClick={() => setFilter("medium")}>Medium Risk</button>

<button onClick={() => setFilter("low")}>Low Risk</button>

</div>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "500px", width: "100%" }}
      >
        <ResizeMap />

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredCrises.map((crisis, index) => (
          <Marker
  key={index}
  position={[crisis.lat, crisis.lng]}
  icon={getRiskIcon(crisis.risk)}
>
            <Popup>

  <div style={{minWidth:"150px"}}>

    <h3>{crisis.name}</h3>

    <p><strong>Risk:</strong> {crisis.risk}</p>

    <p><strong>Trend:</strong> {crisis.trend}</p>

    <p><strong>Region:</strong> {crisis.region}</p>

    <p><strong>Severity:</strong> {crisis.severity}</p>

  </div>

</Popup>
          </Marker>
        ))}
      </MapContainer>
      
    </div>
    
  );
}

export default CrisisMap;