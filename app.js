const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const fechaUTC = new Date().toLocaleString('es-DO', {
    timeZone: 'America/Santo_Domingo',
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Práctica Entrega Continua | DevOps</title>
      <style>
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
          background: radial-gradient(circle at top left, #1e293b, #0f172a 60%, #020617);
          color: #f8fafc;
        }

        .card {
          width: 100%;
          max-width: 680px;
          background: rgba(30, 41, 59, 0.72);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 20px;
          padding: 40px 32px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.55);
          text-align: center;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.14);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #34d399;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 22px;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 10px #10b981;
          animation: pulse 1.8s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.3); }
        }

        h1 {
          font-size: clamp(1.8rem, 4vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 12px;
          background: linear-gradient(90deg, #38bdf8, #818cf8, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: #cbd5e1;
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .pipeline {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
        }

        .step {
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(56, 189, 248, 0.28);
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 0.88rem;
          font-weight: 600;
          color: #e2e8f0;
        }

        .arrow {
          color: #38bdf8;
          font-weight: bold;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 14px;
          margin-bottom: 28px;
        }

        .info-box {
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(148, 163, 184, 0.14);
          border-radius: 12px;
          padding: 14px;
        }

        .info-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #94a3b8;
          margin-bottom: 6px;
        }

        .info-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: #f1f5f9;
        }

        .footer {
          font-size: 0.82rem;
          color: #94a3b8;
          border-top: 1px solid rgba(148, 163, 184, 0.15);
          padding-top: 18px;
        }
      </style>
    </head>
    <body>
      <main class="card">
        <div class="badge">
          <span class="dot"></span>
          En producción · Despliegue Automático v2.0
        </div>

        <h1>¡Hola Mundo desde Docker y Render!</h1>
        <p class="subtitle">
          Aplicación web desplegada automáticamente con flujo completo de
          <strong>Entrega Continua (CI/CD)</strong>.
        </p>

        <div class="pipeline">
          <span class="step">GitHub</span>
          <span class="arrow">→</span>
          <span class="step">GitHub Actions</span>
          <span class="arrow">→</span>
          <span class="step">Docker Hub</span>
          <span class="arrow">→</span>
          <span class="step">Render</span>
        </div>

        <section class="grid">
          <div class="info-box">
            <div class="info-label">Entorno</div>
            <div class="info-value">Node.js ${process.version}</div>
          </div>
          <div class="info-box">
            <div class="info-label">Contenedor</div>
            <div class="info-value">${os.hostname()}</div>
          </div>
          <div class="info-box">
            <div class="info-label">Última carga</div>
            <div class="info-value">${fechaUTC}</div>
          </div>
        </section>

        <footer class="footer">
          Práctica de Entrega Continua · Electiva 2 DevOps
        </footer>
      </main>
    </body>
    </html>
  `);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});