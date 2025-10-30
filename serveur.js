const http = require('http');
const port = process.argv[2] || 3000;

http.createServer((req, res) => {
  res.end(`Serveur lancé sur le port ${port}`);
}).listen(port);
