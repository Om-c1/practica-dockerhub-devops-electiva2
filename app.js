const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Práctica Entrega Continua</title>
    </head>
    <body style="font-family: Arial, sans-serif; text-align: center; margin-top: 80px;">
      <h1>¡Hola Mundo desde Docker y Render!</h1>
      <p>Despliegue automático con GitHub Actions, Docker Hub y Render.</p>
    </body>
    </html>
  `);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});