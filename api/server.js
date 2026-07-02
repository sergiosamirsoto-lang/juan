const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME = {
  html: 'text/html', js: 'text/javascript', css: 'text/css',
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  gif: 'image/gif', svg: 'image/svg+xml', ico: 'image/x-icon',
  webmanifest: 'application/manifest+json', json: 'application/json',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', pdf: 'application/pdf'
};

http.createServer(function(req, res) {
  var urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  var filePath = path.join(__dirname, '..', urlPath);

  fs.readFile(filePath, function(err, data) {
    if (err) {
      res.writeHead(404);
      res.end('Not found: ' + urlPath);
    } else {
      var ext = path.extname(filePath).slice(1).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    }
  });
}).listen(3000, function() {
  console.log('Servidor corriendo en: http://localhost:3000');
  console.log('Sistema admin: http://localhost:3000/?pagina=cotizaciones');
  console.log('Presiona Ctrl+C para detener.');
});
