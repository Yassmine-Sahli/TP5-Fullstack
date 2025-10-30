const http = require('http');
const PORT = 4000;

const server = http.createServer((req, res) => {
  res.end("Bonjour depuis le serveur Node.js !");
});

server.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));
