const REFRESH_INTERVAL = 30000;

// ── Reloj del header ──
function startClock() {
  function tick() {
    const el = document.getElementById('header-time');
    if (el) el.textContent = new Date().toLocaleTimeString('es-CR');
  }
  tick();
  setInterval(tick, 1000);
}

// ── Servicios ──
async function loadServices() {
  try {
    const res = await fetch('/api/services/');
    const data = await res.json();
    if (!data.ok) return;

    const grid = document.getElementById('services-grid');
    grid.innerHTML = '';

    data.data.forEach(service => {
      const online = service.online;
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <div class="service-header">
          <div class="service-icon" style="color: ${service.color}">
            <i class="ti ti-${service.icon}"></i>
          </div>
          <span class="status-dot ${online ? 'online' : 'offline'}" title="${online ? 'En línea' : 'Sin respuesta'}"></span>
        </div>
        <div class="service-name">${service.name}</div>
        <div class="service-description">${service.description}</div>
        <div class="service-port">Puerto: <span>${service.port}</span></div>
        <a href="${service.url}" target="_blank" class="btn-open ${online ? '' : 'disabled'}">
          <i class="ti ti-external-link"></i> Abrir
        </a>
      `;
      grid.appendChild(card);
    });
  } catch (e) {
    console.error('Error cargando servicios:', e);
  }
}

// ── Métricas ──
async function loadMetrics() {
  try {
    const res = await fetch('/api/metrics/');
    const data = await res.json();
    if (!data.ok) return;

    const m = data.data;

    document.getElementById('cpu-value').textContent = m.cpu_percent + '%';
    document.getElementById('cpu-bar').style.width = m.cpu_percent + '%';

    document.getElementById('ram-value').textContent = `${m.ram_used} / ${m.ram_total} GB`;
    document.getElementById('ram-bar').style.width = m.ram_percent + '%';

    document.getElementById('disk-value').textContent = `${m.disk_used} / ${m.disk_total} GB`;
    document.getElementById('disk-bar').style.width = m.disk_percent + '%';

    document.getElementById('uptime-value').textContent = m.uptime;
    document.getElementById('processes-value').textContent = m.processes;

  } catch (e) {
    console.error('Error cargando métricas:', e);
  }
}

// ── Contenedores ──
async function loadContainers() {
  try {
    const res = await fetch('/api/containers/');
    const data = await res.json();
    if (!data.ok) return;

    const tbody = document.getElementById('containers-tbody');
    const countEl = document.getElementById('containers-count');

    const running = data.data.filter(c => c.status === 'running').length;
    countEl.textContent = `${running} / ${data.data.length}`;

    if (data.data.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="loading">No se encontraron contenedores</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    data.data.forEach(c => {
      const badgeClass = c.status === 'running' ? 'running' : c.status === 'exited' ? 'exited' : 'other';
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${c.name}</td>
        <td><span class="badge ${badgeClass}">${c.status}</span></td>
        <td>${c.image}</td>
        <td>${c.ports}</td>
      `;
      tbody.appendChild(row);
    });

  } catch (e) {
    console.error('Error cargando contenedores:', e);
  }
}

// ── Seguridad SOC ──
async function loadSecurity() {
  try {
    const res = await fetch('/api/security/');
    const data = await res.json();
    if (!data.ok) return;

    const d = data.data;

    const dotFail2ban = document.getElementById('soc-dot-fail2ban');
    const dotSuricata = document.getElementById('soc-dot-suricata');

    if (dotFail2ban) {
      dotFail2ban.className = 'soc-status-dot ' + (d.fail2ban_ok ? 'ok' : 'na');
    }
    if (dotSuricata) {
      dotSuricata.className = 'soc-status-dot ' + (d.suricata_ok ? 'ok' : 'na');
    }

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    set('soc-banned',      d.banned_ips);
    set('soc-bans-today',  d.bans_today);
    set('soc-alerts',      d.alerts_today);
    set('soc-last-alert',  d.last_alert);

  } catch (e) {
    console.error('Error cargando SOC:', e);
  }
}

// ── Actualizar timestamp ──
function updateTimestamp() {
  const el = document.getElementById('last-update');
  if (el) {
    const now = new Date();
    el.textContent = 'Última actualización: ' + now.toLocaleTimeString('es-CR');
  }
}

// ── Ciclo principal ──
async function refresh() {
  await Promise.all([loadServices(), loadMetrics(), loadContainers(), loadSecurity()]);
  updateTimestamp();
}

startClock();
refresh();
setInterval(refresh, REFRESH_INTERVAL);