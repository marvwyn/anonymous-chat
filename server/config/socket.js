import { Server } from 'socket.io';
import anonymousChatHandler from '../sockets/anonymousChat.js';
import anonymousVideoHandler from '../sockets/anonymousVideo.js';

export default function setupSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  anonymousChatHandler(io);
  anonymousVideoHandler(io);

  return io;
}
