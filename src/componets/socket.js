// socket.js
import { io } from "socket.io-client";

let socket;

export const initSocket = (userId, token) => {
  if (!socket) {
    console.log("🔌 Initializing socket with:", { userId, token });

    socket = io("http://13.51.199.94:3004", {
      transports: ["websocket"], // try pure websocket
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 20000,
      auth: { userId, token },   // send both userId + token
    });

    socket.on("connect", () => {
      console.log("✅ Connected to server, id:", socket.id);
    });

    socket.on("disconnect", (reason) => {
      console.log("⚠️ Disconnected:", reason);
    });

    socket.on("connect_error", (err) => {
      console.log("❌ Connection error:", err.message);
      if (err?.description) console.log("📄 Error details:", err.description);
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) throw new Error("Socket not initialized!");
  return socket;
};
