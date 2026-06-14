import psutil
import requests
import docker
from datetime import datetime

SERVICES = [
    {
        'name': 'Nextcloud',
        'description': 'Almacenamiento en la nube — sube, sincroniza y comparte archivos',
        'url': 'http://100.91.206.50:8080',
        'port': 8080,
        'color': '#0082C9',
        'icon': 'cloud',
    },
    {
        'name': 'Jellyfin',
        'description': 'Servidor multimedia — películas, música y fotos',
        'url': 'http://100.91.206.50:8096',
        'port': 8096,
        'color': '#00A4DC',
        'icon': 'player-play',
    },
    {
        'name': 'Portainer',
        'description': 'Administración de Docker — gestión visual de contenedores',
        'url': 'http://100.91.206.50:9000',
        'port': 9000,
        'color': '#13BEF9',
        'icon': 'brand-docker',
    },
    {
        'name': 'Pi-hole',
        'description': 'Servidor DNS y bloqueador de anuncios a nivel de red',
        'url': 'http://100.91.206.50:8053/admin',
        'port': 8053,
        'color': '#F60D1A',
        'icon': 'shield',
    },
]

def check_service(url, timeout=3):
    try:
        response = requests.get(url, timeout=timeout)
        return response.status_code < 500
    except:
        return False

def get_services_status():
    result = []
    for service in SERVICES:
        s = service.copy()
        s['online'] = check_service(service['url'])
        result.append(s)
    return result

def format_bytes(bytes_val):
    gb = bytes_val / (1024 ** 3)
    return round(gb, 2)

def get_uptime():
    boot_time = datetime.fromtimestamp(psutil.boot_time())
    now = datetime.now()
    delta = now - boot_time
    days = delta.days
    hours, remainder = divmod(delta.seconds, 3600)
    minutes, _ = divmod(remainder, 60)
    return f"{days}d {hours}h {minutes}m"

def get_system_metrics():
    ram = psutil.virtual_memory()
    disk = psutil.disk_usage('/')
    return {
        'cpu_percent': psutil.cpu_percent(interval=1),
        'ram_used': format_bytes(ram.used),
        'ram_total': format_bytes(ram.total),
        'ram_percent': ram.percent,
        'disk_used': format_bytes(disk.used),
        'disk_total': format_bytes(disk.total),
        'disk_percent': disk.percent,
        'uptime': get_uptime(),
        'processes': len(psutil.pids()),
    }

def get_containers():
    try:
        client = docker.from_env()
        containers = client.containers.list(all=True)
        result = []
        for c in containers:
            ports = []
            if c.ports:
                for container_port, host_bindings in c.ports.items():
                    if host_bindings:
                        for binding in host_bindings:
                            ports.append(f"{binding['HostPort']}→{container_port}")
            result.append({
                'name': c.name,
                'status': c.status,
                'image': c.image.tags[0] if c.image.tags else c.image.short_id,
                'ports': ', '.join(ports) if ports else '—',
            })
        return result
    except Exception as e:
        return []