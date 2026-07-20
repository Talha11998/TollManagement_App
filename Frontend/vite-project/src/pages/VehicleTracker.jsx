// import { useEffect, useState } from "react";
// import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api";

// const containerStyle = {
//   width: "100%",
//   height: "100vh",
// };

// const center = { lat: 16.6, lng: 78.0 };

// const plazas = [
//   { name: "Hyderabad Plaza", pos: { lat: 17.3850, lng: 78.4867 }, lanes: 4 },
//   { name: "Kurnool Plaza", pos: { lat: 15.8281, lng: 78.0373 }, lanes: 5 },
//   { name: "Anantapur Plaza", pos: { lat: 14.6819, lng: 77.6006 }, lanes: 6 },
// ];

// function VehicleTracker() {
//   const [vehiclePos, setVehiclePos] = useState(plazas[0].pos);
//   const [activePlaza, setActivePlaza] = useState(null);

//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
//     libraries: ["geometry"],
//   });

//   useEffect(() => {
//     const socket = new WebSocket("ws://localhost:8080");

//     socket.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       const newPos = { lat: data.lat, lng: data.lng };
//       setVehiclePos(newPos);

//       // check proximity
//       plazas.forEach((plaza) => {
//         const dist =
//           window.google.maps.geometry.spherical.computeDistanceBetween(
//             new window.google.maps.LatLng(newPos),
//             new window.google.maps.LatLng(plaza.pos)
//           );

//         if (dist < 500) {
//           setActivePlaza(plaza);
//         }
//       });
//     };

//     return () => socket.close();
//   }, []);

//   if (!isLoaded) return <h2>Loading Map...</h2>;

//   return (
//     <GoogleMap
//       mapContainerStyle={containerStyle}
//       center={center}
//       zoom={7}
//       options={{ disableDefaultUI: true }}
//     >
//       {/* PLACES MARKERS */}
//       {plazas.map((p, i) => (
//         <Marker key={i} position={p.pos} title={p.name} />
//       ))}

//       {/* VEHICLE MARKER */}
//       <Marker
//         position={vehiclePos}
//         icon={{
//           url: "https://cdn-icons-png.flaticon.com/512/743/743922.png",
//           scaledSize: new window.google.maps.Size(40, 40),
//         }}
//       />

//       {/* INFO WINDOW */}
//       {activePlaza && (
//         <InfoWindow position={activePlaza.pos}>
//           <div>
//             <b>{activePlaza.name}</b>
//             <br />
//             Lanes: {activePlaza.lanes}
//             <br />
//             Status: OPEN
//           </div>
//         </InfoWindow>
//       )}
//     </GoogleMap>
//   );
// }

// export default VehicleTracker;
import { useEffect, useState } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const center = { lat: 16.6, lng: 78.0 };

const libraries = ["geometry"];

const plazas = [
  {
    name: "Hyderabad Plaza",
    pos: { lat: 17.3850, lng: 78.4867 },
    lanes: 4,
  },
  {
    name: "Kurnool Plaza",
    pos: { lat: 15.8281, lng: 78.0373 },
    lanes: 5,
  },
  {
    name: "Anantapur Plaza",
    pos: { lat: 14.6819, lng: 77.6006 },
    lanes: 6,
  },
];

function VehicleTracker() {
  const [vehiclePos, setVehiclePos] = useState(plazas[0].pos);
  const [mapCenter, setMapCenter] = useState(center);
  const [activePlaza, setActivePlaza] = useState(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
    libraries,
  });

  useEffect(() => {
    if (!isLoaded) return;

    const socket = new WebSocket("ws://localhost:8080");

    socket.onopen = () => {
      console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      const newPos = {
        lat: Number(data.lat),
        lng: Number(data.lng),
      };

      setVehiclePos(newPos);
      setMapCenter(newPos);

      let found = false;

      plazas.forEach((plaza) => {
        const distance =
          window.google.maps.geometry.spherical.computeDistanceBetween(
            new window.google.maps.LatLng(
              newPos.lat,
              newPos.lng
            ),
            new window.google.maps.LatLng(
              plaza.pos.lat,
              plaza.pos.lng
            )
          );

        console.log(
          plaza.name,
          Math.round(distance),
          "meters away"
        );

        if (distance < 500) {
          found = true;
          setActivePlaza(plaza);
        }
      });

      if (!found) {
        setActivePlaza(null);
      }
    };

    socket.onerror = (error) => {
      console.log("WebSocket error:", error);
    };

    socket.onclose = () => {
      console.log("WebSocket closed");
    };

    return () => {
      socket.close();
    };
  }, [isLoaded]);

  if (!isLoaded) {
    return <h2>Loading Map...</h2>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={mapCenter}
      zoom={14}
      options={{
        disableDefaultUI: true,
      }}
    >

      {/* Toll Plaza Markers */}
      {plazas.map((plaza, index) => (
        <Marker
          key={index}
          position={plaza.pos}
          title={plaza.name}
        />
      ))}


      {/* Vehicle Marker */}
      <Marker
        position={vehiclePos}
        icon={{
          url: "https://cdn-icons-png.flaticon.com/512/743/743922.png",
          scaledSize: new window.google.maps.Size(40, 40),
        }}
      />


      {/* Toll Plaza Information */}
      {activePlaza && (
        <InfoWindow
          position={activePlaza.pos}
          onCloseClick={() => setActivePlaza(null)}
        >
          <div>
            <h3>{activePlaza.name}</h3>
            <p>
              <b>Lanes:</b> {activePlaza.lanes}
            </p>
            <p>
              <b>Status:</b> OPEN
            </p>
          </div>
        </InfoWindow>
      )}

    </GoogleMap>
  );
}

export default VehicleTracker;