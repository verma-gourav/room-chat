import express from "express";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

app.use(express.json());
// app.use(express.static(__dirname, "../frontend/dist"))

const rooms: Record<string, WebSocket[]> = {};

// create new room
app.post("/api/create-room", (req, res) => {
  const roomId = uuidv4().slice(0, 6);
  rooms[roomId] = [];
  res.json({ roomId });
});

// join a room
app.post("/api/join-room", (req, res) => {
  const { roomId } = req.body;
  if (!rooms[roomId]) return res.status(404).json({ error: "Room not found" });
  res.json({ roomId });
});

// chat
wss.on("connection", (socket, req) => {
  // parse roomId from query
  const params = new URLSearchParams(req.url?.split("?")[1]);
  const roomId = params.get("roomId");

  if (!roomId || !rooms[roomId]) {
    console.error("Room not found");
    socket.close();
    return;
  }

  rooms[roomId].push(socket);

  socket.on("message", (message) => {
    try {
      const data = JSON.stringify(message.toString());

      const payload = JSON.stringify({
        type: "chat",
        sender: "user",
        message: message.toString(),
        timeStamp: Date.now(),
      });

      rooms[roomId]?.forEach((client) => {
        if (client !== socket && client.readyState === client.OPEN) {
          client.send(payload);
        }
      });
    } catch (err) {
      console.error("Invalid message:", err);
    }
  });

  socket.on("close", () => {
    if (rooms[roomId]) {
      rooms[roomId] = rooms[roomId].filter((s) => s !== socket);

      if (rooms[roomId].length === 0) {
        delete rooms[roomId]; //remove empty rooms
      }
    }
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
