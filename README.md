# ProyectoBots - Sistema de WhatsApp Bot con Panel de Administración

Sistema completo de bot de WhatsApp con interfaz de administración web, construido con React + Vite y Node.js.

## 🚀 Características

- ✅ Integración completa con WhatsApp Web (whatsapp-web.js)
- ✅ Panel de administración web moderno
- ✅ Autenticación mediante QR code
- ✅ Persistencia de sesión
- ✅ Dockerizado y listo para producción
- ✅ Compatible con Easypanel

## 📋 Requisitos Previos

- Node.js 20 o superior
- Docker (para deployment)
- Git

## 🛠️ Instalación Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/qualitysupp-sketch/pruebabots.git
cd pruebabots
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` según tus necesidades.

### 4. Ejecutar en modo desarrollo

```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run server
```

El frontend estará disponible en `http://localhost:5173` y el backend en `http://localhost:3001`.

## 🐳 Deployment con Docker

### Construcción local

```bash
docker build -t proyectobots .
docker run -p 3001:3001 -v $(pwd)/server/.wwebjs_auth:/app/server/.wwebjs_auth proyectobots
```

### Con Docker Compose

```bash
docker-compose up -d
```

## ☁️ Deployment en VPS con Easypanel

### Opción 1: Desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   git add .
   git commit -m "Preparado para deployment"
   git push origin main
   ```

2. **En Easypanel:**
   - Crea una nueva aplicación
   - Selecciona "GitHub" como fuente
   - Conecta el repositorio `qualitysupp-sketch/pruebabots`
   - Easypanel detectará automáticamente el `Dockerfile`

3. **Configuración en Easypanel:**
   - **Puerto:** 3001
   - **Variables de entorno:**
     - `NODE_ENV=production`
     - `PORT=3001`
   - **Volúmenes (importante para persistencia de sesión):**
     - Path del host: `/data/whatsapp-auth`
     - Path del contenedor: `/app/server/.wwebjs_auth`

4. **Deploy:**
   - Haz clic en "Deploy"
   - Espera a que se construya la imagen
   - Accede a tu aplicación en el dominio asignado

### Opción 2: Desde Docker Hub

Si prefieres construir la imagen localmente y subirla a Docker Hub:

```bash
# Construir
docker build -t tuusuario/proyectobots:latest .

# Subir
docker push tuusuario/proyectobots:latest
```

Luego en Easypanel, selecciona "Docker Image" y usa `tuusuario/proyectobots:latest`.

## 📁 Estructura del Proyecto

```
proyectobots/
├── server/              # Backend Node.js + Express
│   └── index.js        # Servidor principal con WhatsApp Web
├── src/                # Frontend React
│   ├── components/     # Componentes React
│   ├── pages/         # Páginas de la aplicación
│   └── App.jsx        # Componente principal
├── public/            # Archivos estáticos
├── Dockerfile         # Configuración Docker
├── docker-compose.yml # Orquestación Docker
└── package.json       # Dependencias del proyecto
```

## 🔧 Configuración Avanzada

### Variables de Entorno

Consulta `.env.example` para ver todas las variables disponibles.

### Volúmenes Importantes

- `/app/server/.wwebjs_auth` - **CRÍTICO**: Almacena la sesión de WhatsApp. Sin este volumen, tendrás que escanear el QR cada vez que reinicies el contenedor.

### Puertos

- `3001` - Puerto principal de la aplicación (backend + frontend)

## 🐛 Troubleshooting

### El QR no aparece
- Verifica que el contenedor tenga todas las dependencias de Puppeteer instaladas
- Revisa los logs: `docker logs <container-name>`

### La sesión no persiste
- Asegúrate de que el volumen esté correctamente montado
- Verifica permisos de escritura en el directorio del host

### Error de conexión
- Verifica que el puerto 3001 esté abierto en tu firewall
- Confirma que las variables de entorno estén correctamente configuradas

## 📝 Notas Importantes

1. **Persistencia de Sesión:** Es fundamental configurar el volumen para `.wwebjs_auth` para evitar tener que escanear el QR en cada reinicio.

2. **Recursos del Servidor:** WhatsApp Web requiere recursos significativos. Recomendamos al menos 1GB de RAM para el contenedor.

3. **Actualizaciones:** Para actualizar, simplemente haz `git pull` y reconstruye la imagen Docker.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir los cambios que te gustaría hacer.

## 📄 Licencia

Este proyecto es privado y de uso interno.

## 🆘 Soporte

Para soporte, contacta al equipo de desarrollo o abre un issue en GitHub.
