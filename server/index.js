import https from 'https';
import app from './app.js';
import setupSocket from './config/socket.js';
import fs from 'fs'


const server = https.createServer({
    key: fs.readFileSync('../client/localhost+2-key.pem'),
    cert: fs.readFileSync('../client/localhost+2.pem'),
  },app);
setupSocket(server);

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
