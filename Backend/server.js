const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

console.log("WebSocket running on ws://localhost:8080");

let lat = 17.3850;
let lng = 78.4867;

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

setInterval(() => {
  lat -= 0.01;
  lng -= 0.01;

  const data = JSON.stringify({ lat, lng });

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
}, 2000);