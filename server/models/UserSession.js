export default class UserSession {
    constructor(socket) {
      this.socket = socket;
      this.partnerId = null;
      this.previousIds = [];
    }
  
    setPartner(partnerSocket) {
      this.partnerId = partnerSocket.id;
      this.previousIds.push(partnerSocket.id);
    }
  
    clearPartner() {
      this.partnerId = null;
    }
  
    hasChattedWith(socketId) {
      return this.previousIds.includes(socketId);
    }
}
