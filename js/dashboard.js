// ============================================================
// Dashboard Logic - Stats, Table Rendering, Search/Filter
// ============================================================

const Dashboard = {
  currentFilters: {
    search: '',
    kecamatan: '',
    status: ''
  },
  editingRowId: null,

  // Initialize dashboard
  init() {
    this.renderStats();
    this.populateKecamatanFilter();
    this.renderTable();
    this.bindFilterEvents();
  },

  // Calculate and render stats
  renderStats() {
    const assignments = MockData.assignments;
    const total = assignments.length;
    const assigned = assignments.filter(a => a.promotorId !== null && !this.isStale(a)).length;
    const unassigned = assignments.filter(a => a.promotorId === null).length;
    const stale = assignments.filter(a => this.isStale(a)).length;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-assigned').textContent = assigned;
    document.getElementById('stat-unassigned').textContent = unassigned;
    document.getElementById('stat-stale').textContent = stale;

    // Update stale count in banner
    document.getElementById('stale-count').textContent = stale;
  },

  // Check if an assignment has stale data
  isStale(assignment) {
    // Check if promotor resigned
    if (assignment.promotorId) {
      const promotor = MockData.getPromotor(assignment.promotorId);
      if (promotor && promotor.status === 'resigned') return true;
    }
    // Check if store closed
    const store = MockData.getStore(assignment.storeId);
    if (store && store.status === 'closed') return true;
    // Check if there's a master change affecting this assignment that's not acknowledged
    const hasUnacknowledgedChange = MockData.masterChanges.some(mc =>
      mc.detected && !mc.acknowledged && mc.affectedAssignments.includes(assignment.id)
    );
    if (hasUnacknowledgedChange) return true;
    return false;
  },

  // Get assignment status label
  getStatusLabel(assignment) {
    if (this.isStale(assignment)) return 'stale';
    if (assignment.promotorId === null) return 'unassigned';
    return 'assigned';
  },

  // Populate kecamatan filter dropdown
  populateKecamatanFilter() {
    const kecamatans = [...new Set(MockData.stores.map(s => s.kecamatan))].sort();
    const select = document.getElementById('filter-kecamatan');
    kecamatans.forEach(k => {
      const option = document.createElement('option');
      option.value = k;
      option.textContent = k;
      select.appendChild(option);
    });
  },

  // Get filtered assignments
  getFilteredAssignments() {
    let results = [...MockData.assignments];

    // Search filter
    if (this.currentFilters.search) {
      const q = this.currentFilters.search.toLowerCase();
      results = results.filter(a => {
        const store = MockData.getStore(a.storeId);
        const promotor = a.promotorId ? MockData.getPromotor(a.promotorId) : null;
        return (
          (store && store.code.toLowerCase().includes(q)) ||
          (store && store.name.toLowerCase().includes(q)) ||
          (store && store.kelurahan.toLowerCase().includes(q)) ||
          (store && store.kecamatan.toLowerCase().includes(q)) ||
          (promotor && promotor.name.toLowerCase().includes(q))
        );
      });
    }

    // Kecamatan filter
    if (this.currentFilters.kecamatan) {
      results = results.filter(a => {
        const store = MockData.getStore(a.storeId);
        return store && store.kecamatan === this.currentFilters.kecamatan;
      });
    }

    // Status filter
    if (this.currentFilters.status) {
      results = results.filter(a => this.getStatusLabel(a) === this.currentFilters.status);
    }

    return results;
  },

  // Render assignment table
  renderTable() {
    const tbody = document.getElementById('assignment-table-body');
    const filtered = this.getFilteredAssignments();

    if (filtered.length === 0) {
      tbody.innerHTML = '';
      document.getElementById('empty-state').classList.remove('hidden');
    } else {
      document.getElementById('empty-state').classList.add('hidden');
      tbody.innerHTML = filtered.map(a => this.renderRow(a)).join('');
    }

    document.getElementById('table-count').textContent = `(${filtered.length})`;
  },

  // Render a single table row
  renderRow(assignment) {
    const store = MockData.getStore(assignment.storeId);
    const promotor = assignment.promotorId ? MockData.getPromotor(assignment.promotorId) : null;
    const status = this.getStatusLabel(assignment);
    const isEditing = this.editingRowId === assignment.id;
    const isStale = status === 'stale';
    const isUnassigned = status === 'unassigned';
    const isEdited = assignment.editedByUser;

    // Row classes
    let rowClass = '';
    if (isEditing) rowClass = 'row-editing';
    else if (isStale) rowClass = 'row-stale';
    else if (isUnassigned) rowClass = 'row-unassigned';
    else if (isEdited) rowClass = 'row-edited';

    // Status badge
    let badgeHtml = '';
    if (isStale) {
      badgeHtml = '<span class="badge badge-stale"><span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>Stale</span>';
    } else if (isUnassigned) {
      badgeHtml = '<span class="badge badge-unassigned"><span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span>Unassigned</span>';
    } else {
      badgeHtml = '<span class="badge badge-assigned"><span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>Assigned</span>';
    }

    // Promotor display
    let promotorHtml = '';
    if (isEditing) {
      promotorHtml = `<select class="inline-edit-select" id="edit-promotor-${assignment.id}">
        <option value="">-- Select Promotor --</option>
        ${MockData.promotors.filter(p => p.status === 'active' || p.id === assignment.promotorId).map(p =>
          `<option value="${p.id}" ${p.id === assignment.promotorId ? 'selected' : ''}>${p.name}${p.status === 'resigned' ? ' (Resigned)' : ''}</option>`
        ).join('')}
        ${MockData.newPromotors ? MockData.newPromotors.filter(p => !MockData.promotors.find(ep => ep.id === p.id)).map(p =>
          `<option value="${p.id}">${p.name}</option>`
        ).join('') : ''}
      </select>`;
    } else if (promotor) {
      if (promotor.status === 'resigned') {
        promotorHtml = `<span class="badge-resigned">${promotor.name} (Resigned)</span>`;
      } else {
        promotorHtml = promotor.name;
      }
    } else {
      promotorHtml = '<span class="text-gray-400 italic">No promotor assigned</span>';
    }

    // Actions
    let actionsHtml = '';
    if (isEditing) {
      actionsHtml = `
        <div class="flex items-center justify-center gap-1">
          <button class="action-btn action-btn-save" onclick="Drafting.saveEdit('${assignment.id}')" title="Save">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          </button>
          <button class="action-btn action-btn-cancel" onclick="Drafting.cancelEdit()" title="Cancel">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>`;
    } else {
      actionsHtml = `
        <div class="flex items-center justify-center gap-1">
          <button class="action-btn action-btn-edit" onclick="Drafting.startEdit('${assignment.id}')" title="Edit">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          </button>
        </div>`;
    }

    // Format timestamp
    const lastMod = new Date(assignment.lastModified);
    const formattedDate = lastMod.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    const formattedTime = lastMod.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    return `
      <tr class="${rowClass}" data-assignment-id="${assignment.id}">
        <td class="px-4 py-3 text-sm font-mono text-gray-600">${store ? store.code : '-'}</td>
        <td class="px-4 py-3 text-sm font-medium text-gray-900">${store ? store.name : '-'}</td>
        <td class="px-4 py-3 text-sm text-gray-600">${store ? store.kelurahan + ', ' + store.kecamatan : '-'}</td>
        <td class="px-4 py-3 text-sm">${promotorHtml}</td>
        <td class="px-4 py-3 text-sm">${badgeHtml}</td>
        <td class="px-4 py-3 text-sm text-gray-500">${formattedDate} ${formattedTime}${isEdited ? ' <span class="text-xs text-blue-600 font-medium">(You)</span>' : ''}</td>
        <td class="px-4 py-3 text-sm">${actionsHtml}</td>
      </tr>`;
  },

  // Bind filter event listeners
  bindFilterEvents() {
    const searchInput = document.getElementById('search-input');
    const filterKecamatan = document.getElementById('filter-kecamatan');
    const filterStatus = document.getElementById('filter-status');
    const clearFilters = document.getElementById('btn-clear-filters');

    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.currentFilters.search = e.target.value;
        this.renderTable();
      }, 200);
    });

    filterKecamatan.addEventListener('change', (e) => {
      this.currentFilters.kecamatan = e.target.value;
      this.renderTable();
    });

    filterStatus.addEventListener('change', (e) => {
      this.currentFilters.status = e.target.value;
      this.renderTable();
    });

    clearFilters.addEventListener('click', () => {
      searchInput.value = '';
      filterKecamatan.value = '';
      filterStatus.value = '';
      this.currentFilters = { search: '', kecamatan: '', status: '' };
      this.renderTable();
    });
  },

  // Refresh all dashboard components
  refresh() {
    this.editingRowId = null;
    this.renderStats();
    this.renderTable();
  }
};