
import ChatManager from '../managers/ChatManager.js';

export default function anonymousChatHandler(io) {
  const chatManager = new ChatManager(io);

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('anonymous-join', () => chatManager.addUser(socket));

    socket.on('anonymous-skip', () => chatManager.skipUser(socket));

    socket.on('message', (msg) => {
      const session = chatManager.userMap.get(socket.id);
      if (session?.partnerId) {
        io.to(session.partnerId).emit('message', msg);
      }
    });

    socket.on('disconnect', () => chatManager.handleDisconnect(socket));
  });
}
