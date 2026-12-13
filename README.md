# Práctica de Entrega Continua (CI/CD)

Aplicación web en **Node.js** empaquetada con **Docker** y desplegada automáticamente en **Render** mediante **GitHub Actions** y **Docker Hub**.

## Enlaces del proyecto:
- **Aplicación en producción en Render:** https://holamundo-devops-electiva2.onrender.com/
- **Imagen pública en Docker Hub:** https://hub.docker.com/r/theomc1/holamundo-web/tags

## Flujo de automatización.
Cada `push` a la rama `main` dispara el workflow `.github/workflows/deploy.yml`, que hace lo siguiente:
1. Descarga del código fuente del repositorio.
2. Inicia sesión de forma segura en Docker Hub usando *GitHub Secrets*.
3. Construye y publica la imagen Docker (`latest`).
4. Despliegua automáticamente en Render a través de su API.