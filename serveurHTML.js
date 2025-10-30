const fs = require('fs');
const http = require('http');

http.createServer((req, res) => {
  fs.readFile('index.html', (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Erreur serveur");
    } else {
      res.writeHead(200, {'Content-Type': 'text/html'});
      res.end(data);
    }
  });
}).listen(3000, () => console.log("Serveur sur http://localhost:3000"));
