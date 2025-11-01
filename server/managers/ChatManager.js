import UserSession from '../models/UserSession.js';

export default class ChatManager {
    constructor(io) {
      this.io = io;
      this.waitingQueue = [];
      this.userMap = new Map();
    }
  
    addUser(socket) {
      console.log("entered addUser");
      const session = new UserSession(socket);
      this.userMap.set(socket.id, session);
      this.matchUser(socket);
    }
  
    removeUser(socketId) {
      this.waitingQueue = this.waitingQueue.filter(id => id !== socketId);
      this.userMap.delete(socketId);
    }
  
    matchUser(socket) {
      const session = this.userMap.get(socket.id);
    
      if (session.partnerId) {
        return;
      }
    
      this.removeFromQueue(socket.id);
    
      for (const candidateId of this.waitingQueue) {
        const candidateSession = this.userMap.get(candidateId);
    
        if (!candidateSession.partnerId && !session.hasChattedWith(candidateId)) {
          this.removeFromQueue(candidateId);
          this.pairUsers(socket, this.io.sockets.sockets.get(candidateId));
          return;
        }
      }
    
      this.waitingQueue.push(socket.id);
    }
    
    pairUsers(socket1, socket2) {
      
      const session1 = this.userMap.get(socket1.id);
      const session2 = this.userMap.get(socket2.id);
      // console.log("session1: ",session1);
      // console.log("session2: ",session2);
      
      session1.setPartner(socket2);
      session2.setPartner(socket1);
  
      socket1.emit('partner-found');
      socket2.emit('partner-found');
    }
  
    skipUser(socket) {
      const session = this.userMap.get(socket.id);
      if (session?.partnerId) {
        const partnerSocket = this.io.sockets.sockets.get(session.partnerId);
        const partnerSession = this.userMap.get(session.partnerId);
        partnerSocket?.emit('partner-disconnected');
        partnerSession?.clearPartner();
        this.matchUser(partnerSocket);
      }
      session?.clearPartner();
      this.matchUser(socket);
    }
  
    handleDisconnect(socket) {
      const session = this.userMap.get(socket.id);
      if (session?.partnerId) {
        const partnerSocket = this.io.sockets.sockets.get(session.partnerId);
        const partnerSession = this.userMap.get(session.partnerId);
        partnerSocket?.emit('partner-disconnected');
        partnerSession?.clearPartner();
        this.matchUser(partnerSocket);
      }
      this.removeUser(socket.id);
    }
  
    removeFromQueue(socketId) {
      console.log("waiting Queue: ",this.waitingQueue);
      console.log("removeFromQueue socketId: ",socketId);
      this.waitingQueue = this.waitingQueue.filter(id => id !== socketId);
      console.log("waiting Queue: ",this.waitingQueue);
    }
  }