# 📋 Checklist de Deployment - ProyectoBots

## ✅ Archivos Preparados

Los siguientes archivos han sido creados/actualizados para el deployment:

- [x] `.gitignore` - Actualizado (removido package-lock.json)
- [x] `.env.example` - Creado con variables de entorno
- [x] `README.md` - Documentación completa en español
- [x] `DEPLOYMENT.md` - Guía paso a paso para Easypanel
- [x] `Dockerfile` - Configuración Docker optimizada
- [x] `docker-compose.yml` - Orquestación local

## 🚀 Pasos para Subir a GitHub

### 1. Inicializar Git (si no está inicializado)

```bash
cd c:\Users\gallo\Desktop\proyectobots
git init
```

### 2. Configurar Git (si es primera vez)

```bash
git config user.name "Tu Nombre"
git config user.email "tu@email.com"
```

### 3. Agregar todos los archivos

```bash
git add .
```

### 4. Hacer commit inicial

```bash
git commit -m "Initial commit - Proyecto listo para deployment en Easypanel"
```

### 5. Conectar con el repositorio remoto

```bash
git branch -M main
git remote add origin https://github.com/qualitysupp-sketch/pruebabots.git
```

### 6. Subir a GitHub

```bash
git push -u origin main
```

> **Nota:** Si el repositorio ya existe en GitHub y tiene contenido, puede que necesites hacer:
> ```bash
> git pull origin main --allow-unrelated-histories
> git push -u origin main
> ```

## 📦 Verificar antes de subir

Asegúrate de que estos archivos/carpetas NO se suban (ya están en .gitignore):

- [ ] `node_modules/` - NO debe subirse
- [ ] `dist/` - NO debe subirse (se genera en build)
- [ ] `.wwebjs_auth/` - NO debe subirse (datos de sesión)
- [ ] `.env` - NO debe subirse (variables locales)

Archivos que SÍ deben subirse:

- [x] `package.json` y `package-lock.json`
- [x] `Dockerfile` y `docker-compose.yml`
- [x] Todo el código fuente en `src/` y `server/`
- [x] `.env.example`
- [x] Documentación (README.md, DEPLOYMENT.md)

## 🎯 Después de subir a GitHub

1. **Verifica en GitHub** que todos los archivos estén correctamente subidos
2. **Sigue la guía** en `DEPLOYMENT.md` para deployar en Easypanel
3. **Configura el volumen** para `.wwebjs_auth` (crítico para persistencia)

## 🔐 Variables de Entorno en Easypanel

Recuerda configurar en Easypanel:

```
NODE_ENV=production
PORT=3001
```

## 💾 Volumen Crítico

**MUY IMPORTANTE:** Configura este volumen en Easypanel:

- Host Path: `/var/lib/easypanel/projects/proyectobots/whatsapp-auth`
- Container Path: `/app/server/.wwebjs_auth`

Sin esto, perderás la sesión de WhatsApp en cada reinicio.

## 📞 Comandos Útiles Post-Deployment

### Ver logs en Easypanel
```bash
# Desde SSH en el VPS
docker logs -f <nombre-contenedor>
```

### Backup de sesión WhatsApp
```bash
# Desde SSH en el VPS
sudo tar -czf whatsapp-backup-$(date +%Y%m%d).tar.gz \
  /var/lib/easypanel/projects/proyectobots/whatsapp-auth
```

### Reiniciar aplicación
```bash
# Desde Easypanel UI o SSH
docker restart <nombre-contenedor>
```

## ✨ Todo Listo!

Una vez completados estos pasos:
1. ✅ Código en GitHub
2. ✅ Aplicación creada en Easypanel
3. ✅ Variables de entorno configuradas
4. ✅ Volumen configurado
5. ✅ Deployment exitoso

Tu bot estará funcionando en: `https://tu-dominio-easypanel.com`

---

**Fecha de preparación:** 21 de Enero, 2026
**Versión:** 1.0.0
