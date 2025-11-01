import VideoManager from "../managers/VideoManager.js";

export default function anonymousVideoHandler(io) {
  const videoManager = new VideoManager();

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("find_match", () => {
      if (videoManager.getPeer(socket.id)) return;

      if (videoManager.waiting.length === 0) {
        videoManager.addToWaiting(socket.id);
        socket.emit("status", { state: "waiting" });
      } else {
        const peerId = videoManager.getFromWaiting();

        if (!io.sockets.sockets.get(peerId)) {
          videoManager.addToWaiting(socket.id);
          return;
        }

        videoManager.createRoom(socket.id, peerId);

        socket.emit("matched", { peerId, initiator: true });
        io.to(peerId).emit("matched", { peerId: socket.id, initiator: false });
      }
    });

    socket.on("signal", ({ to, data }) => {
      io.to(to).emit("signal", { from: socket.id, data });
    });

    socket.on("leave", () => {
      const peerId = videoManager.removeRoom(socket.id);
      if (peerId) {
        io.to(peerId).emit("peer_left");
      }
      videoManager.removeFromWaiting(socket.id);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);

      const peerId = videoManager.removeRoom(socket.id);
      if (peerId) {
        io.to(peerId).emit("peer_left");
      }
      videoManager.removeFromWaiting(socket.id);
    });
  });
}
