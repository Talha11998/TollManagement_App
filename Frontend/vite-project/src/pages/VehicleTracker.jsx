import { useEffect, useState } from "react";
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const center = { lat: 16.6, lng: 78.0 };

const plazas = [
  { name: "Hyderabad Plaza", pos: { lat: 17.3850, lng: 78.4867 }, lanes: 4 },
  { name: "Kurnool Plaza", pos: { lat: 15.8281, lng: 78.0373 }, lanes: 5 },
  { name: "Anantapur Plaza", pos: { lat: 14.6819, lng: 77.6006 }, lanes: 6 },
];

function VehicleTracker() {
  const [vehiclePos, setVehiclePos] = useState(plazas[0].pos);
  const [activePlaza, setActivePlaza] = useState(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY", // 🔴 replace this
    libraries: ["geometry"],
  });

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const newPos = { lat: data.lat, lng: data.lng };
      setVehiclePos(newPos);

      // check proximity
      plazas.forEach((plaza) => {
        const dist =
          window.google.maps.geometry.spherical.computeDistanceBetween(
            new window.google.maps.LatLng(newPos),
            new window.google.maps.LatLng(plaza.pos)
          );

        if (dist < 500) {
          setActivePlaza(plaza);
        }
      });
    };

    return () => socket.close();
  }, []);

  if (!isLoaded) return <h2>Loading Map...</h2>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={7}
      options={{ disableDefaultUI: true }}
    >
      {/* PLACES MARKERS */}
      {plazas.map((p, i) => (
        <Marker key={i} position={p.pos} title={p.name} />
      ))}

      {/* VEHICLE MARKER */}
      <Marker
        position={vehiclePos}
        icon={{
          url: "https://cdn-icons-png.flaticon.com/512/743/743922.png",
          scaledSize: new window.google.maps.Size(40, 40),
        }}
      />

      {/* INFO WINDOW */}
      {activePlaza && (
        <InfoWindow position={activePlaza.pos}>
          <div>
            <b>{activePlaza.name}</b>
            <br />
            Lanes: {activePlaza.lanes}
            <br />
            Status: OPEN
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export default VehicleTracker;