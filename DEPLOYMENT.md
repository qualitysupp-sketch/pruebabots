# 🚀 Guía de Deployment en Easypanel

Esta guía te llevará paso a paso para deployar ProyectoBots en tu VPS usando Easypanel.

## ✅ Pre-requisitos

- [ ] VPS con Easypanel instalado
- [ ] Código subido a GitHub en `https://github.com/qualitysupp-sketch/pruebabots.git`
- [ ] Acceso a Easypanel en tu VPS

## 📝 Pasos para Deploy

### 1. Preparar el Repositorio en GitHub

```bash
# En tu máquina local, dentro de c:\Users\gallo\Desktop\proyectobots
git init
git add .
git commit -m "Initial commit - Listo para deployment"
git branch -M main
git remote add origin https://github.com/qualitysupp-sketch/pruebabots.git
git push -u origin main
```

### 2. Configurar Aplicación en Easypanel

1. **Accede a Easypanel** en tu navegador (normalmente `http://tu-vps-ip:3000`)

2. **Crear Nueva Aplicación:**
   - Click en "Create Application"
   - Nombre: `proyectobots` (o el que prefieras)
   - Tipo: "GitHub Repository"

3. **Conectar GitHub:**
   - Autoriza Easypanel a acceder a tu GitHub
   - Selecciona el repositorio: `qualitysupp-sketch/pruebabots`
   - Branch: `main`

4. **Configuración de Build:**
   - Build Method: `Dockerfile`
   - Dockerfile Path: `./Dockerfile` (detectado automáticamente)

### 3. Configurar Variables de Entorno

En la sección "Environment Variables" de Easypanel, agrega:

```
NODE_ENV=production
PORT=3001
```

### 4. Configurar Volúmenes (MUY IMPORTANTE)

Para que la sesión de WhatsApp persista entre reinicios:

1. Ve a la sección "Volumes" o "Mounts"
2. Agrega un nuevo volumen:
   - **Host Path:** `/var/lib/easypanel/projects/proyectobots/whatsapp-auth`
   - **Container Path:** `/app/server/.wwebjs_auth`
   - **Type:** `bind`

> ⚠️ **IMPORTANTE:** Sin este volumen, tendrás que escanear el QR de WhatsApp cada vez que reinicies la aplicación.

### 5. Configurar Puerto

1. En la sección "Ports" o "Networking":
   - **Container Port:** `3001`
   - **Public:** ✅ Activado
   - Easypanel asignará automáticamente un puerto público o dominio

### 6. Deploy

1. Click en "Deploy" o "Create & Deploy"
2. Espera a que se construya la imagen (puede tomar 5-10 minutos la primera vez)
3. Monitorea los logs para verificar que todo esté funcionando

### 7. Verificar Deployment

Una vez que el deployment esté completo:

1. **Accede a la URL** que Easypanel te proporciona
2. Deberías ver la interfaz del panel de administración
3. Ve a la sección de WhatsApp para escanear el QR
4. Escanea el QR con tu WhatsApp
5. ¡Listo! El bot está conectado

## 🔍 Verificación de Logs

Para ver los logs en tiempo real:

```bash
# En Easypanel, ve a la sección "Logs"
# O si tienes acceso SSH al VPS:
docker logs -f <container-name>
```

Deberías ver mensajes como:
```
Server running at http://localhost:3001
QR RECEIVED
AUTHENTICATED
Client is ready!
```

## 🔧 Configuración Adicional (Opcional)

### Dominio Personalizado

1. En Easypanel, ve a "Domains"
2. Agrega tu dominio personalizado
3. Easypanel configurará automáticamente SSL con Let's Encrypt

### Recursos del Contenedor

Si experimentas problemas de rendimiento:

1. Ve a "Resources"
2. Ajusta:
   - **Memory Limit:** 1GB mínimo (recomendado 2GB)
   - **CPU Limit:** 1 core mínimo

### Auto-Deploy en Push

Para que se despliegue automáticamente cuando hagas push a GitHub:

1. En Easypanel, activa "Auto Deploy"
2. Cada push a `main` disparará un nuevo deployment

## 🐛 Troubleshooting

### El contenedor no inicia

**Síntomas:** El contenedor se reinicia constantemente

**Solución:**
1. Revisa los logs en Easypanel
2. Verifica que las variables de entorno estén correctas
3. Asegúrate de que el puerto 3001 no esté en uso

```bash
# En el VPS
docker ps -a
docker logs <container-id>
```

### No puedo acceder a la aplicación

**Síntomas:** La URL no carga

**Solución:**
1. Verifica que el puerto esté correctamente expuesto en Easypanel
2. Revisa el firewall del VPS:
```bash
# Permitir tráfico en el puerto
sudo ufw allow 3001
```

### El QR no aparece

**Síntomas:** La página carga pero no muestra el QR

**Solución:**
1. Revisa los logs del contenedor
2. Verifica que Puppeteer tenga todas las dependencias (ya incluidas en el Dockerfile)
3. Reinicia el contenedor desde Easypanel

### La sesión no persiste

**Síntomas:** Tengo que escanear el QR cada vez que reinicio

**Solución:**
1. Verifica que el volumen esté correctamente configurado
2. Revisa permisos del directorio en el host:
```bash
# En el VPS
sudo chown -R 1000:1000 /var/lib/easypanel/projects/proyectobots/whatsapp-auth
```

### Error de memoria

**Síntomas:** El contenedor se detiene por falta de memoria

**Solución:**
1. Aumenta el límite de memoria en Easypanel a 2GB
2. Si el VPS tiene poca RAM, considera agregar swap:
```bash
# Crear 2GB de swap
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

## 🔄 Actualizar la Aplicación

Cuando hagas cambios en el código:

```bash
# En tu máquina local
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

Si tienes Auto-Deploy activado, Easypanel desplegará automáticamente.

Si no:
1. Ve a Easypanel
2. Click en "Rebuild & Deploy"

## 📊 Monitoreo

### Recursos
- CPU y RAM: Visibles en el dashboard de Easypanel
- Logs: Sección "Logs" en tiempo real

### Backups

**Importante:** Haz backup regular del volumen de WhatsApp:

```bash
# En el VPS
sudo tar -czf whatsapp-backup-$(date +%Y%m%d).tar.gz \
  /var/lib/easypanel/projects/proyectobots/whatsapp-auth
```

## 🎉 ¡Deployment Exitoso!

Si todo está funcionando:
- ✅ La aplicación carga en el navegador
- ✅ El QR de WhatsApp aparece
- ✅ Puedes escanear y conectar
- ✅ La sesión persiste entre reinicios
- ✅ Los logs no muestran errores

## 📞 Soporte

Si encuentras problemas:
1. Revisa esta guía de troubleshooting
2. Consulta los logs en Easypanel
3. Verifica la documentación de Easypanel
4. Contacta al equipo de desarrollo

---

**Última actualización:** Enero 2026
