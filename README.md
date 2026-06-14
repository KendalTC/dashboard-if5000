# Dashboard IF5000 — Redes y Comunicaciones de Datos

Dashboard central del servidor Linux para el proyecto final de IF5000.
Universidad de Costa Rica — Sede de Occidente, 2026.

**Integrantes:** Kendall · Sebas · Mariangel · Alejandro  
**Profesor:** MCi. W. Mauricio Fernández Araya  

---

## ¿Qué hace?

- Muestra el estado en tiempo real de los servicios Docker (Nextcloud, Jellyfin, Portainer, Pi-hole)
- Métricas del servidor: CPU, RAM, Disco, Uptime, Procesos
- Lista de contenedores Docker con su estado
- Se actualiza automáticamente cada 30 segundos

---

## Correr localmente

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd dashboard-if5000

# 2. Crear entorno virtual
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac

# 3. Instalar dependencias
pip install -r requirements.txt

# 4. Correr el servidor
python manage.py runserver
```

Abrir http://127.0.0.1:8000

---

## Desplegar en el servidor con Docker

```bash
# 1. Clonar el repositorio en el servidor
git clone <url-del-repo>
cd dashboard-if5000

# 2. Construir y levantar el contenedor
docker compose up -d --build

# 3. Verificar que está corriendo
docker ps
```

El dashboard queda disponible en http://100.91.206.50:8000

---

## Stack

- Backend: Django 5.x / Python 3.12
- Métricas: psutil
- Docker: docker Python SDK
- Frontend: HTML + CSS + JavaScript vanilla