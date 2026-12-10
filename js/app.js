const state = {
  role: 'manager', // 'manager' | 'employee'
  page: 'dasbor',
  globalSearch: '',
  taskTab: 'all',
  projectFilter: '',
  projectStatusFilter: '',
  employeeFilter: '',
  employeeStatusFilter: '',
  taskSearchFilter: '',
  taskProjectFilter: '',
  taskComplexityFilter: '',
  workloadDivFilter: '',
  progressProjFilter: '',
  allocForm: {
    project: 'Campaign Akhir Tahun',
    task: 'Adaptasi visual media sosial',
    assignee: 'Alya Safitri',
    hours: 8,
    deadline: '04 Desember 2026',
    notes: 'Siapkan 4 variasi visual sesuai panduan merek.'
  }
};

const ICONS = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
  checkSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
  split: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v5m0 0l-6 5m6-5l6 5"/></svg>',
  barChart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>'
};

const MANAGER_MENUS = [
  { id: 'dasbor', label: 'Dasbor', icon: ICONS.dashboard },
  { id: 'proyek', label: 'Proyek', icon: ICONS.folder },
  { id: 'karyawan', label: 'Karyawan', icon: ICONS.users },
  { id: 'tugas', label: 'Tugas Proyek', icon: ICONS.checkSquare },
  { id: 'pembagian', label: 'Pembagian Tugas', icon: ICONS.split },
  { id: 'beban', label: 'Pantau Beban Kerja', icon: ICONS.barChart },
  { id: 'progres', label: 'Pantau Progres & Tenggat', icon: ICONS.clock }
];

const EMPLOYEE_MENUS = [
  { id: 'dashboard-saya', label: 'Dashboard Saya', icon: ICONS.dashboard },
  { id: 'tugas-saya', label: 'Tugas Saya', icon: ICONS.checkSquare },
  { id: 'beban-saya', label: 'Beban Kerja Saya', icon: ICONS.barChart },
  { id: 'profil-saya', label: 'Profil', icon: ICONS.users }
];

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

function switchRole(targetRole) {
  state.role = targetRole || (state.role === 'manager' ? 'employee' : 'manager');
  state.page = state.role === 'manager' ? 'dasbor' : 'dashboard-saya';
  renderChrome();
  renderPage();
  showToast(state.role === 'manager' ? 'Beralih ke tampilan Manajer Proyek (Nadia Rahma)' : 'Beralih ke ruang kerja Karyawan (Dinda Putri)');
}

function navigateTo(pageId) {
  state.page = pageId;
  document.getElementById('sidebar').classList.remove('open');
  renderChrome();
  renderPage();
}

function renderChrome() {
  const isMgr = state.role === 'manager';
  const menus = isMgr ? MANAGER_MENUS : EMPLOYEE_MENUS;

  document.getElementById('workspaceRoleLabel').textContent = isMgr ? 'RUANG KERJA' : 'RUANG KARYAWAN';
  document.getElementById('workspaceName').textContent = isMgr ? 'Manajemen Proyek' : 'PT Kreasi Digital';

  document.getElementById('quoteTitle').textContent = isMgr ? 'Ruang untuk kolaborasi.' : 'Progres kecil, dampak besar.';
  document.getElementById('quoteDesc').textContent = isMgr ? 'Tim selaras, proyek tuntas.' : 'Atur ritmemu. Selesaikan satu tugas dalam satu waktu.';
  const quoteLink = document.getElementById('quoteAction');
  quoteLink.style.display = isMgr ? 'inline-block' : 'none';

  document.getElementById('currentUserName').textContent = isMgr ? 'Nadia Rahma' : 'Dinda Putri';
  document.getElementById('currentUserRole').textContent = isMgr ? 'Manajer proyek' : 'Desainer antarmuka';
  document.getElementById('switchRoleBtn').textContent = isMgr ? 'Keluar' : 'Keluar';

  // Topbar adjustments
  document.getElementById('topbarDateSub').style.display = isMgr ? 'block' : 'none';
  document.getElementById('globalSearchWrapper').classList.toggle('hidden', !isMgr);
  document.getElementById('langBtn').classList.toggle('hidden', !isMgr);
  document.getElementById('notifBtn').classList.toggle('hidden', !isMgr);
  document.getElementById('employeeDateLabel').classList.toggle('hidden', isMgr);
  document.getElementById('myProfileTopBtn').classList.toggle('hidden', isMgr);

  const activeMenu = menus.find(m => m.id === state.page) || menus[0];
  document.getElementById('breadcrumbCurrent').textContent = activeMenu.label;

  const navEl = document.getElementById('sidebarNav');
  navEl.innerHTML = menus.map(item => `
    <button class="nav-item ${item.id === state.page ? 'active' : ''}" onclick="navigateTo('${item.id}')">
      ${item.icon}
      <span>${item.label}</span>
    </button>
  `).join('');
}

function getStatusBadge(status) {
  const map = {
    'Sesuai rencana': 'badge-green',
    'Seimbang': 'badge-green',
    'Selesai': 'badge-green',
    'Tinjauan': 'badge-green',
    'Perlu perhatian': 'badge-amber',
    'Melebihi kapasitas': 'badge-amber',
    'Hari ini': 'badge-amber',
    'Terlambat': 'badge-red',
    'Lewat 3 hari': 'badge-red',
    'Tersedia': 'badge-blue',
    'Berjalan': 'badge-blue',
    'Tinggi': 'badge-amber',
    'Sedang': 'badge-neutral',
    'Rendah': 'badge-neutral'
  };
  return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}

function getBarColorClass(allocated, capacity = 40) {
  const pct = (allocated / capacity) * 100;
  if (pct > 100) return 'fill-amber';
  if (pct >= 75) return 'fill-green';
  return 'fill-blue';
}

/* ================= PAGE 01: DASBOR MANAJEMEN PROYEK ================= */
function renderDasbor() {
  const topWorkload = KREASI_DATA.employees.slice(0, 4);
  const nearestTasks = KREASI_DATA.tasks.slice(0, 3);

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">RINGKASAN RUANG KERJA</div>
        <h1 class="page-title">Semua proyek, satu pandangan.</h1>
        <p class="page-subtitle">Selamat pagi, Nadia. Mari wujudkan progres yang berarti hari ini.</p>
      </div>
      <button class="btn-primary" onclick="openNewProjectModal()">+ Proyek baru</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Proyek aktif</span>
          <div class="kpi-icon-box kpi-icon-blue">${ICONS.dashboard}</div>
        </div>
        <div class="kpi-value">${KREASI_DATA.projects.length + 6}</div>
        <div class="kpi-sub">+2 proyek bulan ini</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Jumlah karyawan</span>
          <div class="kpi-icon-box kpi-icon-green">${ICONS.users}</div>
        </div>
        <div class="kpi-value">24</div>
        <div class="kpi-sub">Di 4 divisi kreatif</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Tugas berjalan</span>
          <div class="kpi-icon-box kpi-icon-blue">${ICONS.checkSquare}</div>
        </div>
        <div class="kpi-value">48</div>
        <div class="kpi-sub">18 selesai minggu ini</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Tugas terlambat</span>
          <div class="kpi-icon-box kpi-icon-amber">${ICONS.clock}</div>
        </div>
        <div class="kpi-value">05</div>
        <div class="kpi-sub amber">Perlu ditindaklanjuti</div>
      </div>
    </div>

    <div class="grid-2-1">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Beban kerja tim</h2>
            <p class="card-subtitle">Estimasi jam minggu ini dibanding kapasitas</p>
          </div>
          <select class="select-filter" onchange="showToast('Filter periode: ' + this.value)">
            <option>Minggu ini</option>
            <option>Minggu depan</option>
          </select>
        </div>
        <div style="display:flex;gap:18px;font-size:11.5px;color:var(--text-secondary);margin-bottom:14px;">
          <span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#6495c5;margin-right:6px;"></i>Estimasi</span>
          <span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#e6ecf2;margin-right:6px;"></i>Kapasitas 40 jam / orang</span>
        </div>
        ${topWorkload.map(emp => {
          const widthPct = Math.min(100, Math.round((emp.allocated / 48) * 100));
          const colorCls = emp.allocated > 40 ? 'fill-amber' : (emp.allocated >= 36 ? 'fill-green' : 'fill-blue');
          return `
            <div class="workload-row">
              <div class="workload-name">${emp.name}</div>
              <div class="workload-bar-bg">
                <div class="workload-bar-fill ${colorCls}" style="width:${widthPct}%"></div>
              </div>
              <div class="workload-hours ${emp.allocated > 40 ? 'over' : ''}">${emp.allocated} / ${emp.capacity} jam</div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Status proyek</h2>
            <p class="card-subtitle">Distribusi dari 12 proyek aktif</p>
          </div>
        </div>
        <div class="donut-wrap">
          <div style="position:relative;width:156px;height:156px;">
            <svg class="donut-svg" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#edf1f5" stroke-width="3.6"></circle>
              <circle cx="18" cy="18" r="14" fill="none" stroke="#69b196" stroke-width="3.6" stroke-dasharray="58.6 88" stroke-dashoffset="0"></circle>
              <circle cx="18" cy="18" r="14" fill="none" stroke="#e9c46a" stroke-width="3.6" stroke-dasharray="22 88" stroke-dashoffset="-58.6"></circle>
              <circle cx="18" cy="18" r="14" fill="none" stroke="#d48882" stroke-width="3.6" stroke-dasharray="7.4 88" stroke-dashoffset="-80.6"></circle>
            </svg>
            <div class="donut-center-text">
              <strong style="font-size:24px;line-height:1.1;">12</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">proyek</span>
            </div>
          </div>
          <div class="donut-legend">
            <div class="legend-item">
              <span class="legend-dot" style="background:#69b196;"></span>
              <div>
                <div style="font-size:12px;color:var(--text-secondary);">Sesuai rencana</div>
                <strong style="font-size:13.5px;">8 proyek</strong>
              </div>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background:#e9c46a;"></span>
              <div>
                <div style="font-size:12px;color:var(--text-secondary);">Perlu perhatian</div>
                <strong style="font-size:13.5px;">3 proyek</strong>
              </div>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background:#d48882;"></span>
              <div>
                <div style="font-size:12px;color:var(--text-secondary);">Terlambat</div>
                <strong style="font-size:13.5px;">1 proyek</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2-1" style="margin-bottom:0;">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Tenggat terdekat</h2>
            <p class="card-subtitle">Prioritaskan pekerjaan yang segera jatuh tempo.</p>
          </div>
          <button class="link-action" onclick="navigateTo('progres')">Lihat semua →</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>TUGAS / PROYEK</th>
                <th>PJ</th>
                <th>TENGGAT</th>
              </tr>
            </thead>
            <tbody>
              ${nearestTasks.map((t, i) => `
                <tr>
                  <td>
                    <div class="cell-title">${t.title}</div>
                    <div class="cell-sub">${t.project}</div>
                  </td>
                  <td>${t.assignee}</td>
                  <td><span class="badge ${i === 0 ? 'badge-amber' : 'badge-neutral'}">${t.deadline}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Aktivitas terbaru</h2>
          <span class="badge badge-neutral">Hari ini</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          ${KREASI_DATA.activities.map(act => `
            <div style="display:flex;align-items:flex-start;gap:12px;">
              <span style="width:8px;height:8px;border-radius:50%;margin-top:6px;background:${act.dot === 'green' ? '#69b196' : act.dot === 'amber' ? '#e9c46a' : '#5889ba'};"></span>
              <div>
                <div style="font-size:13px;font-weight:500;color:var(--text-primary);">${act.title}</div>
                <div style="font-size:11.5px;color:var(--text-muted);">${act.meta}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="app-footer">
      <span>PT Kreasi Digital · Sistem Informasi Manajemen Proyek</span>
      <span>Terakhir diperbarui 09.30 WIB</span>
    </div>
  `;
}

/* ================= PAGE 02: PROYEK ================= */
function renderProyek() {
  const q = (state.projectFilter || state.globalSearch).toLowerCase();
  const filtered = KREASI_DATA.projects.filter(p => {
    const matchText = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchStatus = !state.projectStatusFilter || p.status === state.projectStatusFilter;
    return matchText && matchStatus;
  });

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">MANAJEMEN PROYEK</div>
        <h1 class="page-title">Kelola ide menjadi hasil.</h1>
        <p class="page-subtitle">Pantau proyek, kolaborasi tim, dan setiap pencapaian dalam satu tempat.</p>
      </div>
      <button class="btn-primary" onclick="openNewProjectModal()">+ Tambah proyek</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Proyek aktif</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">12</span><span class="kpi-inline-sub">bulan ini</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Sesuai rencana</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">08</span><span class="kpi-inline-sub">proyek</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Perlu perhatian</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">03</span><span class="kpi-inline-sub">proyek</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Terlambat</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">01</span><span class="kpi-inline-sub">proyek</span></div></div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Daftar proyek</h2>
          <p class="card-subtitle">Semua proyek yang sedang dikerjakan tim Anda.</p>
        </div>
      </div>

      <div class="filter-bar">
        <div class="filter-controls">
          <input type="text" class="input-filter" placeholder="Cari nama atau ID proyek..." value="${state.projectFilter}" oninput="state.projectFilter=this.value;renderPage();" />
          <select class="select-filter" onchange="state.projectStatusFilter=this.value;renderPage();">
            <option value="">Semua status</option>
            <option value="Sesuai rencana" ${state.projectStatusFilter==='Sesuai rencana'?'selected':''}>Sesuai rencana</option>
            <option value="Perlu perhatian" ${state.projectStatusFilter==='Perlu perhatian'?'selected':''}>Perlu perhatian</option>
            <option value="Terlambat" ${state.projectStatusFilter==='Terlambat'?'selected':''}>Terlambat</option>
          </select>
        </div>
        <button class="link-action" onclick="exportCSV('proyek')">↓ Ekspor data</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>NAMA PROYEK</th>
              <th>ANGGOTA TIM</th>
              <th>TUGAS</th>
              <th>PROGRES</th>
              <th>MULAI</th>
              <th>TENGGAT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(p => `
              <tr>
                <td>
                  <div class="cell-title">${p.name}</div>
                  <div class="cell-sub">${p.id} · ${p.category}</div>
                </td>
                <td style="color:var(--text-secondary);">${p.members}</td>
                <td>${p.taskCount} tugas</td>
                <td style="min-width:120px;">
                  <div style="font-size:12px;font-weight:600;margin-bottom:5px;">${p.progress}%</div>
                  <div class="progress-track"><div class="progress-fill fill-green" style="width:${p.progress}%"></div></div>
                </td>
                <td style="color:var(--text-secondary);">${p.start}</td>
                <td style="color:var(--text-secondary);">${p.deadline}</td>
                <td>${getStatusBadge(p.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:12px;color:var(--text-muted);">
        <span>Menampilkan 1–${filtered.length} dari 12 proyek</span>
        <div style="display:flex;gap:6px;">
          <button class="btn-secondary" style="padding:5px 10px;">←</button>
          <button class="btn-primary" style="padding:5px 11px;">1</button>
          <button class="btn-secondary" style="padding:5px 11px;">2</button>
          <button class="btn-secondary" style="padding:5px 10px;">→</button>
        </div>
      </div>
    </div>

    <div class="bottom-banner banner-blue">
      <div>
        <div class="banner-title">Jaga setiap proyek tetap selaras.</div>
        <div class="banner-desc">3 proyek membutuhkan perhatian. Tinjau kapasitas tim dan sesuaikan prioritas sebelum tenggat.</div>
      </div>
      <button class="link-action" onclick="navigateTo('progres')">Lihat pemantauan →</button>
    </div>
  `;
}

/* ================= PAGE 03: KARYAWAN ================= */
function renderKaryawan() {
  const q = (state.employeeFilter || state.globalSearch).toLowerCase();
  const getEmpStatus = (emp) => emp.allocated > emp.capacity ? 'Melebihi kapasitas' : (emp.allocated >= 30 ? 'Seimbang' : 'Tersedia');

  const filtered = KREASI_DATA.employees.filter(emp => {
    const st = getEmpStatus(emp);
    const matchText = !q || emp.name.toLowerCase().includes(q) || emp.division.toLowerCase().includes(q) || emp.id.toLowerCase().includes(q);
    const matchStatus = !state.employeeStatusFilter || st === state.employeeStatusFilter;
    return matchText && matchStatus;
  });

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">MANAJEMEN TIM</div>
        <h1 class="page-title">Tim hebat, kolaborasi sehat.</h1>
        <p class="page-subtitle">Kenali kapasitas setiap anggota dan seimbangkan pembagian pekerjaan.</p>
      </div>
      <button class="btn-primary" onclick="openNewEmployeeModal()">+ Tambah karyawan</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Total karyawan</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">24</span><span class="kpi-inline-sub">anggota aktif</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Divisi</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">04</span><span class="kpi-inline-sub">tim kolaboratif</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Kapasitas tim</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">960</span><span class="kpi-inline-sub">jam / minggu</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Estimasi minggu ini</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">748</span><span class="kpi-inline-sub">jam teralokasi</span></div></div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Direktori karyawan</h2>
          <p class="card-subtitle">Kapasitas diperbarui berdasarkan tugas yang dialokasikan minggu ini.</p>
        </div>
      </div>

      <div class="filter-bar">
        <div class="filter-controls">
          <input type="text" class="input-filter" placeholder="Cari nama atau divisi..." value="${state.employeeFilter}" oninput="state.employeeFilter=this.value;renderPage();" />
          <select class="select-filter" onchange="state.employeeStatusFilter=this.value;renderPage();">
            <option value="">Semua status</option>
            <option value="Seimbang" ${state.employeeStatusFilter==='Seimbang'?'selected':''}>Seimbang</option>
            <option value="Melebihi kapasitas" ${state.employeeStatusFilter==='Melebihi kapasitas'?'selected':''}>Melebihi kapasitas</option>
            <option value="Tersedia" ${state.employeeStatusFilter==='Tersedia'?'selected':''}>Tersedia</option>
          </select>
        </div>
        <button class="link-action" onclick="exportCSV('karyawan')">↓ Ekspor data</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>NAMA KARYAWAN</th>
              <th>DIVISI</th>
              <th>PROYEK</th>
              <th>TUGAS</th>
              <th>KAPASITAS / MINGGU</th>
              <th>TOTAL JAM KERJA</th>
              <th>BEBAN KERJA</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(emp => {
              const st = getEmpStatus(emp);
              const barPct = Math.min(100, Math.round((emp.allocated / 46) * 100));
              return `
                <tr>
                  <td>
                    <div class="cell-title">${emp.name}</div>
                    <div class="cell-sub">${emp.id}</div>
                  </td>
                  <td style="color:var(--text-secondary);">${emp.division}</td>
                  <td>${emp.projects}</td>
                  <td>${emp.tasks}</td>
                  <td style="color:var(--text-secondary);">${emp.capacity} jam</td>
                  <td style="min-width:130px;">
                    <div style="font-size:12px;font-weight:600;margin-bottom:5px;">${emp.allocated} jam</div>
                    <div class="progress-track"><div class="progress-fill fill-green" style="width:${barPct}%"></div></div>
                  </td>
                  <td>${getStatusBadge(st)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bottom-banner banner-amber">
      <div>
        <div class="banner-title">Ada ruang untuk berbagi beban.</div>
        <div class="banner-desc">Alya memiliki alokasi 46 dari 40 jam. Pertimbangkan Sari untuk membantu pekerjaan divisi Creative.</div>
      </div>
      <button class="link-action" style="color:var(--accent-amber-dark);" onclick="navigateTo('pembagian')">Atur pembagian →</button>
    </div>
  `;
}

/* ================= PAGE 04: TUGAS PROYEK ================= */
function renderTugasProyek() {
  const q = (state.taskSearchFilter || state.globalSearch).toLowerCase();
  const filtered = KREASI_DATA.tasks.filter(t => {
    const matchTab = state.taskTab === 'all' || (state.taskTab === 'active' && t.status !== 'Selesai') || (state.taskTab === 'done' && t.status === 'Selesai');
    const matchText = !q || t.title.toLowerCase().includes(q) || t.assignee.toLowerCase().includes(q) || t.project.toLowerCase().includes(q);
    const matchProj = !state.taskProjectFilter || t.project === state.taskProjectFilter;
    const matchComp = !state.taskComplexityFilter || t.complexity === state.taskComplexityFilter;
    return matchTab && matchText && matchProj && matchComp;
  });

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">MANAJEMEN TUGAS</div>
        <h1 class="page-title">Langkah kecil, progres besar.</h1>
        <p class="page-subtitle">Atur detail tugas dan bantu tim fokus pada pekerjaan yang paling penting.</p>
      </div>
      <button class="btn-primary" onclick="openNewTaskModal()">+ Tambah tugas</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Tugas berjalan</div><div class="kpi-value" style="margin-top:8px;">48</div></div>
      <div class="kpi-card"><div class="kpi-label">Selesai minggu ini</div><div class="kpi-value" style="margin-top:8px;">18</div></div>
      <div class="kpi-card"><div class="kpi-label">Tenggat hari ini</div><div class="kpi-value" style="margin-top:8px;">03</div></div>
      <div class="kpi-card"><div class="kpi-label">Terlambat</div><div class="kpi-value" style="margin-top:8px;">05</div></div>
    </div>

    <div class="card">
      <div class="card-header" style="margin-bottom:8px;">
        <h2 class="card-title">Daftar tugas proyek</h2>
      </div>

      <div class="tabs-row">
        <button class="tab-btn ${state.taskTab==='all'?'active':''}" onclick="state.taskTab='all';renderPage();">Semua tugas <span style="opacity:0.75;">76</span></button>
        <button class="tab-btn ${state.taskTab==='active'?'active':''}" onclick="state.taskTab='active';renderPage();">Berjalan <span style="opacity:0.75;">48</span></button>
        <button class="tab-btn ${state.taskTab==='done'?'active':''}" onclick="state.taskTab='done';renderPage();">Selesai <span style="opacity:0.75;">28</span></button>
      </div>

      <div class="filter-bar">
        <div class="filter-controls">
          <input type="text" class="input-filter" placeholder="Cari tugas atau nama PJ..." value="${state.taskSearchFilter}" oninput="state.taskSearchFilter=this.value;renderPage();" />
          <select class="select-filter" onchange="state.taskProjectFilter=this.value;renderPage();">
            <option value="">Semua proyek</option>
            ${KREASI_DATA.projects.map(p => `<option value="${p.name}" ${state.taskProjectFilter===p.name?'selected':''}>${p.name}</option>`).join('')}
          </select>
          <select class="select-filter" onchange="state.taskComplexityFilter=this.value;renderPage();">
            <option value="">Kompleksitas</option>
            <option value="Rendah" ${state.taskComplexityFilter==='Rendah'?'selected':''}>Rendah</option>
            <option value="Sedang" ${state.taskComplexityFilter==='Sedang'?'selected':''}>Sedang</option>
            <option value="Tinggi" ${state.taskComplexityFilter==='Tinggi'?'selected':''}>Tinggi</option>
          </select>
        </div>
        <button class="link-action" onclick="exportCSV('tugas')">↓ Ekspor data</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>NAMA TUGAS</th>
              <th>PJ</th>
              <th>KOMPLEKSITAS</th>
              <th>ESTIMASI</th>
              <th>PROGRES</th>
              <th>TENGGAT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(t => `
              <tr>
                <td>
                  <div class="cell-title">${t.title}</div>
                  <div class="cell-sub">${t.project}</div>
                </td>
                <td>${t.assignee}</td>
                <td>${getStatusBadge(t.complexity)}</td>
                <td style="color:var(--text-secondary);">${t.estimate} jam</td>
                <td style="min-width:110px;">
                  <div style="font-size:12px;font-weight:600;margin-bottom:5px;">${t.progress}%</div>
                  <div class="progress-track"><div class="progress-fill fill-green" style="width:${t.progress}%"></div></div>
                </td>
                <td style="color:${t.status==='Terlambat' ? 'var(--accent-red-dark)' : 'var(--text-secondary)'};">${t.deadline}</td>
                <td>${getStatusBadge(t.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="bottom-banner banner-blue">
      <div>
        <div class="banner-title">Fokus pada yang paling berdampak.</div>
        <div class="banner-desc">5 tugas melewati tenggat. Diskusikan hambatan dan perbarui prioritas bersama PJ terkait.</div>
      </div>
      <button class="link-action" onclick="navigateTo('progres')">Tinjau tenggat →</button>
    </div>
  `;
}

/* ================= PAGE 05: PEMBAGIAN TUGAS ================= */
function renderPembagianTugas() {
  const emp = KREASI_DATA.employees.find(e => e.name === state.allocForm.assignee) || KREASI_DATA.employees[2];
  const newTotal = emp.allocated + Number(state.allocForm.hours || 0);
  const pct = Math.round((newTotal / emp.capacity) * 100);
  const isOver = newTotal > emp.capacity;
  const overBy = newTotal - emp.capacity;

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">ALOKASI PEKERJAAN</div>
        <h1 class="page-title">Pekerjaan tepat, untuk orang tepat.</h1>
        <p class="page-subtitle">Bagikan tugas dengan mempertimbangkan keahlian dan kapasitas mingguan tim.</p>
      </div>
    </div>

    <div class="grid-2-1" style="margin-bottom:18px;">
      <div class="card">
        <div class="card-header" style="margin-bottom:14px;">
          <div>
            <h2 class="card-title">Buat alokasi tugas</h2>
            <p class="card-subtitle">Lengkapi detail penugasan sebelum menyimpan.</p>
          </div>
        </div>
        <div style="margin-bottom:16px;">
          <span class="badge badge-blue">01 &nbsp; Detail penugasan</span>
        </div>

        <div class="form-group">
          <label class="form-label">Proyek</label>
          <select class="form-control" onchange="state.allocForm.project=this.value;">
            ${KREASI_DATA.projects.map(p => `<option value="${p.name}" ${state.allocForm.project===p.name?'selected':''}>${p.name}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Tugas</label>
          <input type="text" class="form-control" value="${state.allocForm.task}" oninput="state.allocForm.task=this.value;" />
        </div>

        <div class="form-group">
          <label class="form-label">Penanggung jawab (PJ)</label>
          <select class="form-control" onchange="state.allocForm.assignee=this.value;renderPage();">
            ${KREASI_DATA.employees.map(e => `<option value="${e.name}" ${state.allocForm.assignee===e.name?'selected':''}>${e.name} · ${e.division}</option>`).join('')}
          </select>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Estimasi jam</label>
            <select class="form-control" onchange="state.allocForm.hours=Number(this.value);renderPage();">
              ${[4, 6, 8, 10, 12, 16].map(h => `<option value="${h}" ${state.allocForm.hours===h?'selected':''}>${h} jam</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Tenggat tugas</label>
            <select class="form-control" onchange="state.allocForm.deadline=this.value;">
              <option>04 Desember 2026</option>
              <option>08 Desember 2026</option>
              <option>12 Desember 2026</option>
            </select>
          </div>
        </div>

        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Catatan untuk PJ (opsional)</label>
          <textarea class="form-control" rows="3" oninput="state.allocForm.notes=this.value;">${state.allocForm.notes}</textarea>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-header" style="margin-bottom:10px;">
            <h2 class="card-title">Kapasitas karyawan</h2>
            <span class="badge badge-neutral">Minggu ini</span>
          </div>
          <div style="font-size:17px;font-weight:700;">${emp.name}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:16px;">${emp.division} · ${emp.projects} proyek aktif</div>

          <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px;">
            <span style="color:var(--text-secondary);">Kapasitas mingguan</span>
            <strong>${emp.capacity} jam</strong>
          </div>
          <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px;">
            <span style="color:var(--text-secondary);">Sudah dialokasikan</span>
            <strong>${emp.allocated} jam</strong>
          </div>
          <div style="display:flex;justify-content:space-between;padding:6px 0 12px;font-size:13px;border-bottom:1px solid var(--border-subtle);">
            <span style="color:var(--text-secondary);">Tugas baru</span>
            <strong>+${state.allocForm.hours} jam</strong>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0 8px;">
            <span style="font-weight:600;">Total setelah penugasan</span>
            <strong style="font-size:15px;color:${isOver ? 'var(--accent-amber-dark)' : 'var(--accent-green-dark)'};">${newTotal} / ${emp.capacity} jam</strong>
          </div>
          <div class="progress-track" style="height:8px;margin-bottom:8px;">
            <div class="progress-fill ${isOver ? 'fill-amber' : 'fill-green'}" style="width:${Math.min(100, pct)}%"></div>
          </div>
          <div style="font-size:11.5px;color:${isOver ? 'var(--accent-amber-dark)' : 'var(--accent-green-dark)'};font-weight:600;">${pct}% kapasitas mingguan</div>
        </div>

        ${isOver ? `
          <div class="card" style="background:var(--bg-amber-tint);border-color:transparent;">
            <div style="font-weight:700;color:var(--accent-amber-dark);margin-bottom:6px;">! &nbsp; Kapasitas terlampaui ${overBy} jam</div>
            <p style="font-size:12.5px;color:var(--accent-amber-dark);line-height:1.5;">Penugasan ini membuat beban kerja ${emp.name.split(' ')[0]} melebihi kapasitas. Pilih PJ lain atau sesuaikan estimasi.</p>
          </div>
          <div class="card" style="background:var(--bg-green-tint);border-color:transparent;">
            <div style="font-weight:700;color:var(--accent-green-dark);margin-bottom:4px;">Rekomendasi: Sari Kusuma</div>
            <div style="font-size:12px;color:#4f7f6d;">Creative · 24 / 40 jam teralokasi</div>
            <div style="font-size:12px;color:#4f7f6d;margin-bottom:12px;">Setelah tugas baru: ${24 + Number(state.allocForm.hours)} / 40 jam</div>
            <div style="text-align:right;">
              <button class="link-action" style="color:var(--accent-green-dark);" onclick="state.allocForm.assignee='Sari Kusuma';renderPage();showToast('PJ dialihkan ke Sari Kusuma');">Pilih Sari →</button>
            </div>
          </div>
        ` : `
          <div class="card" style="background:var(--bg-green-tint);border-color:transparent;">
            <div style="font-weight:700;color:var(--accent-green-dark);margin-bottom:4px;">Kapasitas optimal</div>
            <p style="font-size:12.5px;color:#4f7f6d;">Penugasan berada dalam batas sehat 40 jam/minggu dan siap disimpan.</p>
          </div>
        `}
      </div>
    </div>

    <div class="card" style="display:flex;align-items:center;justify-content:space-between;padding:16px 24px;">
      <span style="font-size:13px;color:var(--text-secondary);">
        ${isOver ? 'Pilih PJ dengan kapasitas cukup untuk melanjutkan.' : 'Siap menyimpan penugasan untuk ' + emp.name + '.'}
      </span>
      <div style="display:flex;gap:12px;">
        <button class="btn-secondary" onclick="navigateTo('dasbor')">Batal</button>
        <button class="${isOver ? 'btn-disabled' : 'btn-primary'}" ${isOver ? 'disabled' : 'onclick="submitAllocation()"'}>Simpan penugasan</button>
      </div>
    </div>
  `;
}

function submitAllocation() {
  const emp = KREASI_DATA.employees.find(e => e.name === state.allocForm.assignee);
  if (emp) {
    emp.allocated += Number(state.allocForm.hours);
    emp.tasks += 1;
  }
  KREASI_DATA.tasks.unshift({
    id: 'TSK-' + (109 + KREASI_DATA.tasks.length),
    title: state.allocForm.task,
    project: state.allocForm.project,
    assignee: state.allocForm.assignee,
    complexity: 'Sedang',
    estimate: Number(state.allocForm.hours),
    progress: 0,
    deadline: state.allocForm.deadline,
    remaining: '4 hari lagi',
    status: 'Berjalan',
    desc: state.allocForm.notes
  });
  showToast('Penugasan berhasil disimpan untuk ' + state.allocForm.assignee);
  navigateTo('tugas');
}

/* ================= PAGE 06: PANTAU BEBAN KERJA ================= */
function renderBebanKerja() {
  const filtered = KREASI_DATA.employees.filter(e => !state.workloadDivFilter || e.division === state.workloadDivFilter);

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">MONITORING TIM</div>
        <h1 class="page-title">Jaga ritme, seimbangkan beban.</h1>
        <p class="page-subtitle">Bandingkan estimasi jam kerja dengan kapasitas untuk kolaborasi yang lebih sehat.</p>
      </div>
      <div class="date-pill-select">30 Nov – 06 Des 2026 ▾</div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Kapasitas tim</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">960</span><span class="kpi-inline-sub">jam / minggu</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Jam teralokasi</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">748</span><span class="kpi-inline-sub">jam minggu ini</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Utilisasi tim</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">78%</span><span class="kpi-inline-sub">dari kapasitas</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Melebihi kapasitas</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">03</span><span class="kpi-inline-sub">karyawan</span></div></div>
    </div>

    <div class="grid-2-1" style="margin-bottom:0;">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Distribusi beban kerja</h2>
            <p class="card-subtitle">Estimasi jam tugas aktif · kapasitas standar 40 jam / minggu</p>
          </div>
          <select class="select-filter" onchange="state.workloadDivFilter=this.value;renderPage();">
            <option value="">Semua divisi</option>
            <option value="Desain produk" ${state.workloadDivFilter==='Desain produk'?'selected':''}>Desain produk</option>
            <option value="Development" ${state.workloadDivFilter==='Development'?'selected':''}>Development</option>
            <option value="Creative" ${state.workloadDivFilter==='Creative'?'selected':''}>Creative</option>
            <option value="Quality Assurance" ${state.workloadDivFilter==='Quality Assurance'?'selected':''}>Quality Assurance</option>
          </select>
        </div>

        <div style="display:flex;gap:22px;font-size:12px;color:var(--text-secondary);margin-bottom:16px;">
          <span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#6495c5;margin-right:6px;"></i>Tersedia</span>
          <span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#69b196;margin-right:6px;"></i>Seimbang</span>
          <span><i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#e9c46a;margin-right:6px;"></i>Berlebih</span>
        </div>

        ${filtered.map(emp => {
          const pct = Math.min(100, Math.round((emp.allocated / 52) * 100));
          const cls = getBarColorClass(emp.allocated, emp.capacity);
          return `
            <div class="workload-row" style="padding:12px 0;">
              <div>
                <div class="workload-name">${emp.name}</div>
                <div class="workload-div">${emp.division}</div>
              </div>
              <div class="workload-bar-bg" style="height:15px;">
                <div class="workload-bar-fill ${cls}" style="width:${pct}%"></div>
              </div>
              <div class="workload-hours ${emp.allocated > 40 ? 'over' : ''}">${emp.allocated} / ${emp.capacity} jam</div>
            </div>
          `;
        }).join('')}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--border-subtle);font-size:12px;color:var(--text-muted);">
          <span>Menampilkan ${filtered.length} dari 24 karyawan</span>
          <button class="link-action" onclick="navigateTo('karyawan')">Lihat seluruh karyawan →</button>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="card">
          <h2 class="card-title">Ruang tumbuh bersama</h2>
          <p class="card-subtitle" style="margin-bottom:16px;">Sebagian besar tim berada pada ritme kerja yang sehat.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-blue" style="width:72%;justify-content:flex-start;">Tersedia · &lt; 75%</span>
              <strong style="font-size:13px;">07 orang</strong>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green" style="width:72%;justify-content:flex-start;">Seimbang · 75–100%</span>
              <strong style="font-size:13px;">14 orang</strong>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-amber" style="width:72%;justify-content:flex-start;">Berlebih · &gt; 100%</span>
              <strong style="font-size:13px;">03 orang</strong>
            </div>
          </div>
        </div>

        <div class="card" style="background:var(--bg-amber-tint);border-color:transparent;">
          <div style="font-size:15px;font-weight:700;color:var(--accent-amber-dark);margin-bottom:12px;">Prioritas penyeimbangan</div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <span style="background:#fff;padding:6px 14px;border-radius:8px;font-weight:600;font-size:12.5px;color:var(--accent-amber-dark);">Alya Safitri</span>
            <strong style="font-size:12.5px;color:var(--accent-amber-dark);">115% kapasitas</strong>
          </div>
          <p style="font-size:12.5px;color:var(--accent-amber-dark);line-height:1.5;margin-bottom:16px;">46 dari 40 jam teralokasi. Alihkan minimal 6 jam pekerjaan agar kapasitas kembali seimbang.</p>
          <button class="btn-secondary" style="width:100%;background:#fff;color:var(--accent-amber-dark);" onclick="navigateTo('pembagian')">Atur ulang pembagian tugas →</button>
        </div>
      </div>
    </div>

    <div class="bottom-banner banner-blue">
      <div>
        <div class="banner-title">Rekomendasi yang bisa langsung ditindaklanjuti</div>
        <div class="banner-desc">Sari Kusuma memiliki sisa kapasitas 16 jam di divisi Creative. Pertimbangkan redistribusi tugas Alya.</div>
      </div>
      <button class="link-action" onclick="state.allocForm.assignee='Sari Kusuma';navigateTo('pembagian');">Lihat pembagian tugas →</button>
    </div>
  `;
}

/* ================= PAGE 07: PANTAU PROGRES & TENGGAT ================= */
function renderProgresTenggat() {
  const highlights = KREASI_DATA.projects.slice(0, 3);
  const filteredTasks = KREASI_DATA.tasks.filter(t => !state.progressProjFilter || t.project === state.progressProjFilter).slice(0, 5);

  return `
    <div class="page-header">
      <div>
        <div class="eyebrow">MONITORING PROGRES & TENGGAT</div>
        <h1 class="page-title">Setiap progres layak dirayakan.</h1>
        <p class="page-subtitle">Pantau pencapaian, kenali hambatan, dan jaga tenggat tetap dalam kendali.</p>
      </div>
      <div class="date-pill-select">30 Nov – 06 Des 2026 ▾</div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Sesuai rencana</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">08</span><span class="kpi-inline-sub">proyek</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Tenggat 7 hari</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">09</span><span class="kpi-inline-sub">tugas</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Selesai minggu ini</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">18</span><span class="kpi-inline-sub">tugas</span></div></div>
      <div class="kpi-card"><div class="kpi-label">Tugas terlambat</div><div class="kpi-value-row" style="margin-top:8px;"><span class="kpi-value">05</span><span class="kpi-inline-sub">perlu perhatian</span></div></div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h2 class="card-title">Sorotan progres proyek</h2>
      <button class="link-action" onclick="navigateTo('proyek')">Lihat 12 proyek →</button>
    </div>

    <div class="grid-3">
      ${highlights.map(p => `
        <div class="card">
          <div style="font-size:15px;font-weight:700;">${p.name}</div>
          <div style="font-size:12px;color:var(--text-muted);margin:3px 0 14px;">Tenggat ${p.deadline}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            ${getStatusBadge(p.status)}
            <strong style="font-size:17px;">${p.progress}%</strong>
          </div>
          <div class="progress-track" style="height:8px;margin-bottom:10px;">
            <div class="progress-fill ${p.status === 'Perlu perhatian' ? 'fill-amber' : 'fill-green'}" style="width:${p.progress}%"></div>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);">${p.note}</div>
        </div>
      `).join('')}
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Progres tugas & tenggat</h2>
          <p class="card-subtitle">Pantau pekerjaan terdekat dan tindak lanjuti yang tertunda.</p>
        </div>
        <div style="display:flex;gap:10px;">
          <select class="select-filter" onchange="state.progressProjFilter=this.value;renderPage();">
            <option value="">Semua proyek</option>
            ${KREASI_DATA.projects.map(p => `<option value="${p.name}" ${state.progressProjFilter===p.name?'selected':''}>${p.name}</option>`).join('')}
          </select>
          <span class="badge badge-blue" style="padding:9px 14px;">Tenggat terdekat ▾</span>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>TUGAS / PROYEK</th>
              <th>PJ</th>
              <th>PROGRES</th>
              <th>TENGGAT</th>
              <th>SISA WAKTU</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            ${filteredTasks.map(t => `
              <tr>
                <td>
                  <div class="cell-title">${t.title}</div>
                  <div class="cell-sub">${t.project}</div>
                </td>
                <td>${t.assignee}</td>
                <td style="min-width:110px;">
                  <div style="font-size:12px;font-weight:600;margin-bottom:5px;">${t.progress}%</div>
                  <div class="progress-track"><div class="progress-fill fill-green" style="width:${t.progress}%"></div></div>
                </td>
                <td style="color:var(--text-secondary);">${t.deadline}</td>
                <td>${getStatusBadge(t.remaining)}</td>
                <td>${getStatusBadge(t.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:12px;color:var(--text-muted);">
        <span>Menampilkan ${filteredTasks.length} tugas prioritas dari 76 tugas</span>
        <button class="link-action" onclick="navigateTo('tugas')">Lihat semua tugas →</button>
      </div>
    </div>
  `;
}

/* ================= PAGE 08: DASHBOARD SAYA (KARYAWAN) ================= */
function renderDashboardSaya() {
  const dinda = KREASI_DATA.employees[0];
  const myTasks = KREASI_DATA.tasks.filter(t => t.assignee === 'Dinda Putri');
  const priorityTask = myTasks[0];

  return `
    <div class="page-header" style="margin-bottom:18px;">
      <div>
        <div class="eyebrow">RUANG KERJA PRIBADI</div>
        <h1 class="page-title">Selamat pagi, Dinda!</h1>
        <p class="page-subtitle">Mari selesaikan hal penting, satu tugas dalam satu waktu.</p>
      </div>
    </div>

    <div class="card" style="background:var(--bg-green-tint);border-color:transparent;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:20px;">
      <div>
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.6px;color:var(--accent-green-dark);margin-bottom:6px;">PRIORITAS HARI INI</div>
        <div style="font-size:19px;font-weight:700;color:var(--text-primary);margin-bottom:4px;">${priorityTask.title}</div>
        <div style="font-size:13px;color:var(--accent-green-dark);font-weight:500;">${priorityTask.project} &nbsp;·&nbsp; Tenggat hari ini, 17.00 WIB</div>
      </div>
      <button class="btn-dark-blue" onclick="openTaskDetailModal('${priorityTask.id}')">Buka detail tugas →</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">Jumlah tugas</div><div class="kpi-value" style="margin-top:8px;">18</div><div class="kpi-sub">12 selesai sepanjang penugasan</div></div>
      <div class="kpi-card"><div class="kpi-label">Tugas aktif</div><div class="kpi-value" style="margin-top:8px;">6</div><div class="kpi-sub">Di 3 proyek yang sedang berjalan</div></div>
      <div class="kpi-card"><div class="kpi-label">Tenggat terdekat</div><div class="kpi-value" style="margin-top:8px;">Hari ini</div><div class="kpi-sub">30 November · 17.00 WIB</div></div>
      <div class="kpi-card"><div class="kpi-label">Beban minggu ini</div><div class="kpi-value" style="margin-top:8px;">${dinda.allocated} jam</div><div class="kpi-sub">80% dari kapasitas 40 jam</div></div>
    </div>

    <div class="grid-2-1" style="margin-bottom:0;">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Tugas aktif</h2>
            <p class="card-subtitle">Urut berdasarkan tenggat terdekat.</p>
          </div>
          <button class="link-action" onclick="navigateTo('tugas-saya')">Lihat semua →</button>
        </div>

        <div style="display:flex;flex-direction:column;">
          ${myTasks.map((t, idx) => `
            <div style="display:grid;grid-template-columns:1.5fr 1fr 120px;align-items:center;gap:14px;padding:16px 0;border-bottom:1px solid var(--border-subtle);cursor:pointer;" onclick="openTaskDetailModal('${t.id}')">
              <div>
                <div class="cell-title">${t.title}</div>
                <div class="cell-sub">${t.project}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:600;color:var(--brand-blue-nav);margin-bottom:5px;">${t.progress} &nbsp;%</div>
                <div class="progress-track"><div class="progress-fill fill-green" style="width:${t.progress}%"></div></div>
              </div>
              <div style="text-align:right;">
                <span class="badge ${idx === 0 ? 'badge-amber' : 'badge-neutral'}">${idx === 0 ? 'Hari ini' : t.deadline}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Ritme kerja minggu ini</h2>
            <p class="card-subtitle">30 Nov – 4 Des 2026</p>
          </div>
          <span class="badge badge-green">Seimbang</span>
        </div>

        <div style="display:flex;align-items:baseline;justify-content:space-between;margin:14px 0 10px;">
          <div>
            <strong style="font-size:32px;letter-spacing:-0.8px;">${dinda.allocated}</strong>
            <span style="font-size:14px;color:var(--text-muted);"> / 40 jam</span>
          </div>
          <span style="font-size:13px;font-weight:700;color:var(--accent-green-dark);">80% teralokasi</span>
        </div>

        <div class="progress-track" style="height:7px;margin-bottom:22px;">
          <div class="progress-fill fill-green" style="width:80%"></div>
        </div>

        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;height:86px;padding:0 8px;margin-bottom:18px;">
          ${['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].map((day, idx) => {
            const h = dinda.daily[idx] * 8;
            return `
              <div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;">
                <div style="width:24px;height:${h}px;border-radius:6px;background:${idx === 0 ? '#6495c5' : '#b7d4c8'};"></div>
                <span style="font-size:11.5px;color:var(--text-muted);">${day}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:8px;">Tersedia 8 jam untuk ruang bernapas.</div>
        <button class="link-action" onclick="navigateTo('beban-saya')">Lihat beban kerja →</button>
      </div>
    </div>

    <div class="bottom-banner banner-blue">
      <div>
        <div class="banner-title">Rencana yang realistis membuat kerja lebih nyaman.</div>
        <div class="banner-desc">Diskusikan prioritas dengan manajer proyek jika ada hambatan.</div>
      </div>
    </div>

    <div class="app-footer">
      <span>PT Kreasi Digital · Data contoh untuk prototipe</span>
    </div>
  `;
}

/* ================= SUB-HALAMAN KARYAWAN (SESUAI PDF HAL. 10-19) ================= */
let simTaskProgress = 0;
let simTaskId = 'TSK-101';

function openDetailTugasPage(taskId) {
  const t = KREASI_DATA.tasks.find(x => x.id === taskId) || KREASI_DATA.tasks[0];
  simTaskId = t.id;
  simTaskProgress = t.progress;
  state.page = 'detail-tugas';
  renderChrome();
  renderPage();
}

function stepSimProgress(delta) {
  simTaskProgress = Math.max(0, Math.min(100, simTaskProgress + delta));
  renderPage();
}

function setSimProgress(val) {
  simTaskProgress = Math.max(0, Math.min(100, Number(val)));
  renderPage();
}

function finishSimTask() {
  const t = KREASI_DATA.tasks.find(x => x.id === simTaskId);
  if (t) {
    t.progress = simTaskProgress;
    if (simTaskProgress === 100) t.status = 'Selesai';
  }
  showToast('Simulasi selesai — progres ' + simTaskProgress + '% ditampilkan');
  state.page = 'tugas-saya';
  renderChrome();
  renderPage();
}

function renderEmployeeSubpage() {
  const myTasks = KREASI_DATA.tasks.filter(t => t.assignee === 'Dinda Putri');
  const prof = KREASI_DATA.employeeProfile;

  if (state.page === 'tugas-saya') {
    const totalEst = myTasks.reduce((s, t) => s + t.estimate, 0);
    return `
      <div class="page-header">
        <div>
          <div class="eyebrow">PENUGASAN PRIBADI</div>
          <h1 class="page-title">Tugas Saya</h1>
          <p class="page-subtitle">Semua pekerjaanmu, lengkap dengan prioritas dan progresnya.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;">
        <div style="font-size:11px;font-weight:700;color:var(--brand-blue-nav);letter-spacing:0.5px;margin-bottom:4px;">PENUGASAN MINGGU INI</div>
        <div style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">30 Nov - 4 Des 2026 &nbsp;·&nbsp; <strong>${myTasks.length} tugas</strong> &nbsp;·&nbsp; Total estimasi <strong>${totalEst} jam</strong></div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>PEKERJAAN / PROYEK</th>
                <th>KOMPLEKSITAS</th>
                <th>ESTIMASI</th>
                <th>PROGRES</th>
                <th>TENGGAT</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${myTasks.map(t => `
                <tr style="cursor:pointer;" onclick="openDetailTugasPage('${t.id}')">
                  <td>
                    <div class="cell-title">${t.title}</div>
                    <div class="cell-sub">${t.project}</div>
                  </td>
                  <td>${getStatusBadge(t.complexity)}</td>
                  <td style="color:var(--text-secondary);">${t.estimate} jam</td>
                  <td style="min-width:120px;">
                    <div style="font-size:12px;font-weight:600;color:var(--brand-blue-nav);margin-bottom:4px;">${t.progress} %</div>
                    <div class="progress-track"><div class="progress-fill fill-green" style="width:${t.progress}%"></div></div>
                  </td>
                  <td style="color:var(--text-secondary);">${t.deadline}</td>
                  <td><span class="badge badge-blue">${t.status}</span></td>
                  <td><button class="link-action" onclick="event.stopPropagation();openDetailTugasPage('${t.id}')">Detail →</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div style="margin-top:14px;font-size:11.5px;color:var(--text-muted);">
          Riset pola dasbor dialokasikan minggu ini; tenggat pada minggu berikutnya. · Pilih pekerjaan untuk melihat detail dan memperbarui progres 0–100%.
        </div>
      </div>
    `;
  }

  if (state.page === 'beban-saya') {
    const remaining = prof.capacity - prof.allocated;
    const pct = Math.round((prof.allocated / prof.capacity) * 100);
    const projectBreakdown = [
      { name: 'Situs Niaga Digital', tasks: 3, hours: 18 },
      { name: 'Situs Profil Perusahaan', tasks: 2, hours: 10 },
      { name: 'Dasbor Analitik', tasks: 1, hours: 4 }
    ];

    return `
      <div class="page-header">
        <div>
          <div class="eyebrow">KAPASITAS PRIBADI</div>
          <h1 class="page-title">Beban Kerja Saya</h1>
          <p class="page-subtitle">Kenali kapasitasmu, jaga ritme kerja yang sehat.</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total estimasi</div><div class="kpi-value" style="margin-top:8px;">${prof.allocated} jam</div><div class="kpi-sub">Di 3 proyek minggu ini</div></div>
        <div class="kpi-card"><div class="kpi-label">Kapasitas mingguan</div><div class="kpi-value" style="margin-top:8px;">${prof.capacity} jam</div><div class="kpi-sub">5 hari kerja x 8 jam</div></div>
        <div class="kpi-card"><div class="kpi-label">Penggunaan kapasitas</div><div class="kpi-value" style="margin-top:8px;">${pct}%</div><div class="kpi-sub"><span class="badge badge-green">Seimbang</span> Tersedia ${remaining} jam</div></div>
        <div class="kpi-card"><div class="kpi-label">Kapasitas tersedia</div><div class="kpi-value" style="margin-top:8px;">${remaining} jam</div><div class="kpi-sub">kapasitas masih tersedia</div></div>
      </div>

      <div class="grid-2-1" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Alokasi jam per hari</h2>
              <p class="card-subtitle">Estimasi pekerjaan dibandingkan kapasitas harian. · Biru / hijau: estimasi · Latar abu-abu: kapasitas 8 jam</p>
            </div>
          </div>
          <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:14px;height:130px;padding:12px 10px 8px;">
            ${['Sen', 'Sel', 'Rab', 'Kam', 'Jum'].map((day, idx) => {
              const hrs = prof.daily[idx];
              const h = Math.round((hrs / 8) * 90);
              return `
                <div style="display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;">
                  <strong style="font-size:12px;">${hrs}</strong>
                  <div style="width:32px;height:90px;background:#eff3f7;border-radius:8px;display:flex;align-items:flex-end;overflow:hidden;">
                    <div style="width:100%;height:${h}px;background:${idx===0?'#6495c5':'#69b196'};border-radius:6px;"></div>
                  </div>
                  <span style="font-size:12px;color:var(--text-muted);">${day}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div style="margin-top:12px;font-size:11.5px;color:var(--text-muted);">Estimasi menunjukkan alokasi pekerjaan, bukan pencatatan jam aktual.</div>
        </div>

        <div class="card" style="background:var(--bg-green-tint);border-color:transparent;">
          <div style="font-weight:700;font-size:15px;color:var(--accent-green-dark);margin-bottom:6px;">Ritmemu seimbang.</div>
          <p style="font-size:12.5px;color:#4f7f6d;margin-bottom:14px;">Ada ruang untuk hal tak terduga. Diskusikan prioritas dengan manajer proyek sebelum menerima tugas tambahan.</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Rincian per proyek</h2>
            <p class="card-subtitle">Distribusi estimasi jam minggu ini.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>PROYEK</th><th>TUGAS</th><th>ESTIMASI</th><th>PORSI ALOKASI</th></tr></thead>
            <tbody>
              ${projectBreakdown.map(pb => {
                const share = ((pb.hours / prof.allocated) * 100).toFixed(2).replace('.', ',');
                return `
                  <tr>
                    <td class="cell-title">${pb.name}</td>
                    <td>${pb.tasks} tugas</td>
                    <td>${pb.hours} jam</td>
                    <td style="min-width:160px;">
                      <div style="font-size:12px;font-weight:600;margin-bottom:4px;">${share}%</div>
                      <div class="progress-track"><div class="progress-fill fill-green" style="width:${(pb.hours / prof.allocated) * 100}%"></div></div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (state.page === 'profil-saya') {
    return `
      <div class="page-header">
        <div>
          <div class="eyebrow">AKUN PRIBADI</div>
          <h1 class="page-title">Profil</h1>
          <p class="page-subtitle">Informasi dirimu dan pengaturan kerja dalam satu tempat.</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
        <div>
          <div style="font-size:19px;font-weight:700;">${prof.name}</div>
          <div style="font-size:13px;color:var(--text-secondary);">${prof.role} · ${prof.team} · ${prof.company} · Bergabung sejak ${prof.joined}</div>
        </div>
        <span class="badge badge-green">Akun aktif</span>
      </div>

      <div class="grid-2-1" style="margin-bottom:20px;">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:14px;">Informasi karyawan</h2>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Nama lengkap</span><strong>${prof.name}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Nomor karyawan</span><strong>${prof.employeeNo}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Alamat surel</span><strong>${prof.email}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;"><span style="color:var(--text-secondary);">Manajer proyek</span><strong>${prof.manager}</strong></div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:14px;">Preferensi kerja</h2>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Kapasitas mingguan</span><strong>${prof.capacity} jam · ${prof.workingHours}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Bahasa</span><strong>${prof.language}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;"><span style="color:var(--text-secondary);">Zona waktu</span><strong>${prof.timezone}</strong></div>
        </div>
      </div>

      <div class="bottom-banner banner-blue">
        <div>
          <div class="banner-title">Perlu memperbarui data diri atau kapasitas kerja?</div>
          <div class="banner-desc">Hubungi admin perusahaan di ${prof.email.replace('dinda.putri', 'admin')} agar data penugasan tetap akurat.</div>
        </div>
        <button class="btn-secondary" onclick="logoutToLogin()">Keluar dari akun</button>
      </div>
    `;
  }

  if (state.page === 'detail-tugas') {
    const t = KREASI_DATA.tasks.find(x => x.id === simTaskId) || myTasks[0];
    return `
      <div style="margin-bottom:14px;">
        <button class="link-action" onclick="state.page='tugas-saya';renderChrome();renderPage();">← Kembali ke Tugas Saya</button>
      </div>
      <div class="page-header">
        <div>
          <div class="eyebrow">PEKERJAAN</div>
          <h1 class="page-title">${t.title}</h1>
          <p class="page-subtitle">Lihat konteks pekerjaan dan kabarkan progres terbarumu.</p>
        </div>
      </div>

      <div class="grid-2-1" style="margin-bottom:0;">
        <div class="card">
          <h2 class="card-title" style="margin-bottom:10px;">Informasi tugas</h2>
          <p style="font-size:13.5px;color:var(--text-primary);margin-bottom:18px;line-height:1.6;">${t.desc}</p>

          <div style="background:var(--bg-subtle);border-radius:14px;padding:18px;margin-bottom:16px;">
            <div style="font-weight:700;margin-bottom:4px;">Perbarui progres</div>
            <div style="font-size:12px;color:var(--text-secondary);margin-bottom:14px;">Gunakan tombol - dan + untuk mengubah progres per 1%.</div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
              <button type="button" class="prog-step-btn" onclick="stepSimProgress(-1)">-</button>
              <strong style="font-size:28px;color:var(--brand-blue-dark);">${simTaskProgress} %</strong>
              <button type="button" class="prog-step-btn" onclick="stepSimProgress(1)">+</button>
            </div>

            <div class="progress-track" style="height:8px;margin-bottom:12px;">
              <div class="progress-fill fill-green" style="width:${simTaskProgress}%"></div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">
              <button type="button" class="link-action" onclick="setSimProgress(0)">Belum mulai 0%</button>
              <button type="button" class="link-action" onclick="setSimProgress(100)">Selesai 100%</button>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn-dark-blue" onclick="finishSimTask()">Selesai simulasi</button>
            <button type="button" class="btn-secondary" onclick="state.page='tugas-saya';renderChrome();renderPage();">Batal</button>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);">Mode prototipe: perubahan hanya ditampilkan pada simulasi ini. Data pada daftar tugas tidak berubah setelah simulasi ditutup.</div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:14px;">Rincian penugasan</h2>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Proyek</span><strong>${t.project}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Tenggat</span><strong>${t.deadlineFull || t.deadline}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Kompleksitas</span>${getStatusBadge(t.complexity)}</div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Estimasi pekerjaan</span><strong>${t.estimate} jam</strong></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border-subtle);"><span style="color:var(--text-secondary);">Penanggung jawab</span><strong>${t.assignee}</strong></div>
          <div style="display:flex;justify-content:space-between;padding:9px 0;"><span style="color:var(--text-secondary);">Manajer proyek</span><strong>Nadia Rahma</strong></div>
        </div>
      </div>
    `;
  }

  return renderDashboardSaya();
}

/* ================= MODALS & EXPORT ================= */
function openTaskDetailModal(taskId) {
  openDetailTugasPage(taskId);
}

function saveTaskProgress(taskId) {
  const t = KREASI_DATA.tasks.find(x => x.id === taskId);
  const val = Number(document.getElementById('modalProgRange').value);
  if (t) {
    t.progress = val;
    if (val === 100) t.status = 'Selesai';
  }
  closeModal();
  renderPage();
  showToast('Progres tugas diperbarui menjadi ' + val + '%');
}

function openNewProjectModal() {
  openModal('Tambah Proyek Baru', `
    <div class="form-group"><label class="form-label">Nama proyek</label><input type="text" id="npName" class="form-control" placeholder="Contoh: Portal Pelanggan v2" /></div>
    <div class="form-group"><label class="form-label">Kategori</label><input type="text" id="npCat" class="form-control" placeholder="Contoh: Web application" /></div>
    <div class="form-group"><label class="form-label">Tenggat</label><input type="text" id="npDate" class="form-control" value="30 Des 2026" /></div>
    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <button class="btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn-primary" onclick="addProject()">Simpan proyek</button>
    </div>
  `);
}

function addProject() {
  const name = document.getElementById('npName').value.trim();
  if (!name) return;
  KREASI_DATA.projects.unshift({
    id: 'PRJ-00' + (KREASI_DATA.projects.length + 1),
    name,
    category: document.getElementById('npCat').value.trim() || 'Digital product',
    members: 'Nadia, Dinda +2',
    taskCount: 4,
    progress: 10,
    start: '30 Nov 2026',
    deadline: document.getElementById('npDate').value || '30 Des 2026',
    status: 'Sesuai rencana',
    note: 'Baru dimulai'
  });
  closeModal();
  navigateTo('proyek');
  showToast('Proyek "' + name + '" berhasil ditambahkan');
}

function openNewEmployeeModal() {
  openModal('Tambah Karyawan Baru', `
    <div class="form-group"><label class="form-label">Nama lengkap</label><input type="text" id="neName" class="form-control" placeholder="Contoh: Bagas Pratama" /></div>
    <div class="form-group"><label class="form-label">Divisi</label>
      <select id="neDiv" class="form-control">
        <option>Desain produk</option><option>Development</option><option>Creative</option><option>Quality Assurance</option>
      </select>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <button class="btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn-primary" onclick="addEmployee()">Simpan</button>
    </div>
  `);
}

function addEmployee() {
  const name = document.getElementById('neName').value.trim();
  if (!name) return;
  KREASI_DATA.employees.push({
    id: 'EMP-00' + (KREASI_DATA.employees.length + 1),
    name,
    role: 'Spesialis Tim',
    division: document.getElementById('neDiv').value,
    projects: 1,
    tasks: 2,
    capacity: 40,
    allocated: 16,
    daily: [4, 4, 3, 3, 2]
  });
  closeModal();
  renderPage();
  showToast('Karyawan ' + name + ' ditambahkan');
}

function openNewTaskModal() {
  openModal('Tambah Tugas Baru', `
    <div class="form-group"><label class="form-label">Judul tugas</label><input type="text" id="ntTitle" class="form-control" placeholder="Contoh: Pengujian integrasi API" /></div>
    <div class="form-group"><label class="form-label">Proyek</label>
      <select id="ntProj" class="form-control">${KREASI_DATA.projects.map(p => `<option>${p.name}</option>`).join('')}</select>
    </div>
    <div class="form-group"><label class="form-label">Penanggung jawab</label>
      <select id="ntEmp" class="form-control">${KREASI_DATA.employees.map(e => `<option>${e.name}</option>`).join('')}</select>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <button class="btn-secondary" onclick="closeModal()">Batal</button>
      <button class="btn-primary" onclick="addTask()">Tambah tugas</button>
    </div>
  `);
}

function addTask() {
  const title = document.getElementById('ntTitle').value.trim();
  if (!title) return;
  KREASI_DATA.tasks.unshift({
    id: 'TSK-' + (109 + KREASI_DATA.tasks.length),
    title,
    project: document.getElementById('ntProj').value,
    assignee: document.getElementById('ntEmp').value,
    complexity: 'Sedang',
    estimate: 6,
    progress: 0,
    deadline: '06 Des 2026',
    remaining: '6 hari lagi',
    status: 'Berjalan',
    desc: 'Tugas baru dari daftar proyek.'
  });
  closeModal();
  renderPage();
  showToast('Tugas baru berhasil ditambahkan');
}

function exportCSV(type) {
  let rows = [];
  if (type === 'proyek') {
    rows = [['ID', 'Nama Proyek', 'Kategori', 'Progres', 'Mulai', 'Tenggat', 'Status'], ...KREASI_DATA.projects.map(p => [p.id, p.name, p.category, p.progress + '%', p.start, p.deadline, p.status])];
  } else if (type === 'karyawan') {
    rows = [['ID', 'Nama', 'Divisi', 'Proyek', 'Tugas', 'Kapasitas', 'Teralokasi'], ...KREASI_DATA.employees.map(e => [e.id, e.name, e.division, e.projects, e.tasks, e.capacity, e.allocated])];
  } else {
    rows = [['ID', 'Tugas', 'Proyek', 'PJ', 'Kompleksitas', 'Estimasi', 'Progres', 'Tenggat', 'Status'], ...KREASI_DATA.tasks.map(t => [t.id, t.title, t.project, t.assignee, t.complexity, t.estimate, t.progress + '%', t.deadline, t.status])];
  }
  const csv = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'kreasi-' + type + '.csv';
  a.click();
  showToast('File kreasi-' + type + '.csv berhasil diunduh');
}

function renderPage() {
  const container = document.getElementById('appContent');
  if (state.role === 'employee') {
    container.innerHTML = state.page === 'dashboard-saya' ? renderDashboardSaya() : renderEmployeeSubpage();
    return;
  }
  switch (state.page) {
    case 'dasbor': container.innerHTML = renderDasbor(); break;
    case 'proyek': container.innerHTML = renderProyek(); break;
    case 'karyawan': container.innerHTML = renderKaryawan(); break;
    case 'tugas': container.innerHTML = renderTugasProyek(); break;
    case 'pembagian': container.innerHTML = renderPembagianTugas(); break;
    case 'beban': container.innerHTML = renderBebanKerja(); break;
    case 'progres': container.innerHTML = renderProgresTenggat(); break;
    default: container.innerHTML = renderDasbor();
  }
}

let loginSelectedRole = 'manager';

function setLoginRole(role) {
  loginSelectedRole = role;
  const isMgr = role === 'manager';
  document.getElementById('tabLoginManager').classList.toggle('active', isMgr);
  document.getElementById('tabLoginEmployee').classList.toggle('active', !isMgr);
  document.getElementById('loginAccountLabel').textContent = isMgr ? 'Akun manajemen' : 'Akun karyawan';
  document.getElementById('loginEmail').value = isMgr ? 'nadia.rahma@kreasidigital.co.id' : 'dinda.putri@kreasidigital.co.id';
  document.getElementById('loginPassword').value = '123456';
  document.getElementById('loginAccessNote').textContent = isMgr ? 'Akses: Manajemen proyek' : 'Akses: Karyawan';
  document.getElementById('loginError').classList.add('hidden');
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');

  if (!email || !pass) {
    errEl.textContent = 'Alamat surel dan kata sandi wajib diisi.';
    errEl.classList.remove('hidden');
    return;
  }

  errEl.classList.add('hidden');
  state.role = loginSelectedRole;
  state.page = loginSelectedRole === 'manager' ? 'dasbor' : 'dashboard-saya';

  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');

  renderChrome();
  renderPage();
  showToast(
    loginSelectedRole === 'manager'
      ? 'Selamat datang, Nadia Rahma (Manajemen proyek)'
      : 'Selamat pagi, Dinda Putri (Karyawan)'
  );
}

function logoutToLogin() {
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  setLoginRole(state.role || 'manager');
  showToast('Anda telah keluar dari ruang kerja');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('workspaceSwitcher').addEventListener('click', () => switchRole());
  document.getElementById('switchRoleBtn').addEventListener('click', () => logoutToLogin());
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    state.globalSearch = e.target.value;
    renderPage();
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });
  document.getElementById('notifBtn').addEventListener('click', () => {
    showToast('4 aktivitas baru hari ini pada ruang kerja PT Kreasi Digital');
  });
  document.getElementById('myProfileTopBtn').addEventListener('click', () => {
    state.page = 'profil-saya';
    renderChrome();
    renderPage();
  });

  renderChrome();
  renderPage();
});
