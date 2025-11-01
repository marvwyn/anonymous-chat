export default class VideoManager {
  constructor() {
    this.waiting = [];
    this.rooms = new Map();
  }

  addToWaiting(socketId) {
    this.waiting.push(socketId);
  }

  getFromWaiting() {
    return this.waiting.shift();
  }

  removeFromWaiting(socketId) {
    this.waiting = this.waiting.filter(id => id !== socketId);
  }

  createRoom(socketId, peerId) {
    this.rooms.set(socketId, peerId);
    this.rooms.set(peerId, socketId);
  }

  getPeer(socketId) {
    return this.rooms.get(socketId);
  }

  removeRoom(socketId) {
    const peerId = this.rooms.get(socketId);
    if (peerId) {
      this.rooms.delete(peerId);
      this.rooms.delete(socketId);
    }
    return peerId;
  }
}
