// ============================================================
// Protection Protocol Logic
// Layer 1: Sticky Banner (Real-Time UI Detection)
// Layer 2: Refresh & Compare Modal (Diff View)
// Layer 3: Seamless Non-Monthly Sync (simulated)
// ============================================================

const Protection = {

  // ---- Layer 1: Sticky Banner ----

  // Show sticky banner when master data changes detected
  showBanner() {
    const banner = document.getElementById('sticky-banner');
    const unacknowledged = MockData.masterChanges.filter(mc => mc.detected && !mc.acknowledged);
    const staleCount = MockData.assignments.filter(a => Dashboard.isStale(a)).length;

    if (unacknowledged.length > 0) {
      document.getElementById('stale-count').textContent = staleCount;
      banner.classList.remove('hidden');
      banner.classList.add('animate-slide-down');

      // Update notification badge
      this.updateNotificationBadge(unacknowledged.length);

      // Re-render stats
      Dashboard.renderStats();
    }
  },

  // Hide sticky banner
  hideBanner() {
    const banner = document.getElementById('sticky-banner');
    banner.classList.add('hidden');
    banner.classList.remove('animate-slide-down');
  },

  // Dismiss banner (doesn't acknowledge changes)
  dismissBanner() {
    this.hideBanner();
  },

  // Update notification badge count
  updateNotificationBadge(count) {
    const badge = document.getElementById('notification-badge');
    const countText = document.getElementById('notif-count-text');

    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
      countText.textContent = `${count} new`;
    } else {
      badge.classList.add('hidden');
      countText.textContent = '0 new';
    }
  },

  // Render notifications dropdown
  renderNotifications() {
    const list = document.getElementById('notif-list');
    const unacknowledged = MockData.masterChanges.filter(mc => mc.detected && !mc.acknowledged);

    if (unacknowledged.length === 0) {
      list.innerHTML = '<div class="p-4 text-sm text-gray-500 text-center">No new notifications</div>';
      return;
    }

    list.innerHTML = unacknowledged.map(mc => {
      const icon = mc.type === 'resign' ? 'bg-red-100 text-red-600' :
                   mc.type === 'closure' ? 'bg-red-100 text-red-600' :
                   mc.type === 'new_store' ? 'bg-green-100 text-green-600' :
                   'bg-blue-100 text-blue-600';

      const iconSvg = mc.type === 'resign' ?
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>' :
        mc.type === 'closure' ?
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>' :
        mc.type === 'new_store' ?
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>' :
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>';

      const time = new Date(mc.timestamp);
      const timeStr = time.toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

      return `
        <div class="notif-item notif-item-unread" onclick="Protection.openDiffFromNotif('${mc.id}')">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-full ${icon} flex items-center justify-center flex-shrink-0">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">${iconSvg}</svg>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-800">${mc.description}</p>
              <p class="text-xs text-gray-400 mt-1">${timeStr}</p>
            </div>
          </div>
        </div>`;
    }).join('');
  },

  // Open diff modal from notification click
  openDiffFromNotif(changeId) {
    this.toggleNotificationDropdown(false);
    this.openDiffModal();
  },

  // Toggle notification dropdown
  toggleNotificationDropdown(forceState) {
    const dropdown = document.getElementById('notification-dropdown');
    const isHidden = dropdown.classList.contains('hidden');
    const show = forceState !== undefined ? forceState : isHidden;

    if (show) {
      this.renderNotifications();
      dropdown.classList.remove('hidden');
    } else {
      dropdown.classList.add('hidden');
    }
  },

  // ---- Layer 2: Diff Modal ----

  openDiffModal() {
    const overlay = document.getElementById('diff-modal-overlay');
    const unacknowledged = MockData.masterChanges.filter(mc => mc.detected && !mc.acknowledged);

    if (unacknowledged.length === 0) {
      alert('No pending master data changes to review.');
      return;
    }

    this.renderDiffTable(unacknowledged);
    overlay.classList.remove('hidden');
    overlay.classList.add('animate-fade-in');
  },

  closeDiffModal() {
    const overlay = document.getElementById('diff-modal-overlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('animate-fade-in');
  },

  // Render diff table content
  renderDiffTable(changes) {
    const tbody = document.getElementById('diff-table-body');
    let removedCount = 0;
    let addedCount = 0;
    let modifiedCount = 0;

    const rows = changes.map(mc => {
      let rowClass = '';
      let typeLabel = '';
      let entityLabel = '';
      let beforeVal = '';
      let afterVal = '';

      if (mc.type === 'resign') {
        rowClass = 'diff-row-removed';
        typeLabel = '<span class="badge badge-stale">Resign</span>';
        removedCount++;
        const promotor = MockData.getPromotor(mc.entityId);
        entityLabel = promotor ? promotor.name : mc.entityId;
        // Find affected assignment
        const affectedAsgn = mc.affectedAssignments.length > 0 ? MockData.getAssignment(mc.affectedAssignments[0]) : null;
        const store = affectedAsgn ? MockData.getStore(affectedAsgn.storeId) : null;
        beforeVal = promotor ? `${promotor.name} (Active)` : '-';
        afterVal = promotor ? `${promotor.name} (Resigned)` : '-';
        if (store) {
          entityLabel += ` @ ${store.name}`;
        }
      } else if (mc.type === 'closure') {
        rowClass = 'diff-row-removed';
        typeLabel = '<span class="badge badge-stale">Closure</span>';
        removedCount++;
        const store = MockData.getStore(mc.entityId);
        entityLabel = store ? store.name : mc.entityId;
        beforeVal = mc.oldValue || '-';
        afterVal = mc.newValue || '-';
      } else if (mc.type === 'new_store') {
        rowClass = 'diff-row-added';
        typeLabel = '<span class="badge badge-assigned">New Store</span>';
        addedCount++;
        entityLabel = mc.newValue || mc.entityId;
        beforeVal = '<span class="text-gray-400 italic">N/A (new)</span>';
        afterVal = mc.newValue || '-';
      } else if (mc.type === 'new_promotor') {
        rowClass = 'diff-row-added';
        typeLabel = '<span class="badge badge-assigned">New Promotor</span>';
        addedCount++;
        entityLabel = mc.newValue || mc.entityId;
        beforeVal = '<span class="text-gray-400 italic">N/A (new)</span>';
        afterVal = mc.newValue || '-';
      }

      return `
        <tr class="${rowClass}">
          <td class="px-4 py-3 text-sm">${typeLabel}</td>
          <td class="px-4 py-3 text-sm font-medium text-gray-900">${entityLabel}</td>
          <td class="px-4 py-3 text-sm text-gray-600">${beforeVal}</td>
          <td class="px-4 py-3 text-sm text-gray-900">${afterVal}</td>
          <td class="px-4 py-3 text-center">
            ${mc.type === 'resign' || mc.type === 'closure'
              ? '<span class="text-xs text-red-600 font-medium">Will be removed from draft</span>'
              : '<span class="text-xs text-green-600 font-medium">Will be added to draft</span>'
            }
          </td>
        </tr>`;
    }).join('');

    tbody.innerHTML = rows;

    // Update counts
    document.getElementById('diff-removed-count').textContent = removedCount;
    document.getElementById('diff-added-count').textContent = addedCount;
    document.getElementById('diff-modified-count').textContent = modifiedCount;
  },

  // Acknowledge and apply changes (Layer 2 action)
  acknowledgeAndUpdate() {
    const unacknowledged = MockData.masterChanges.filter(mc => mc.detected && !mc.acknowledged);

    unacknowledged.forEach(mc => {
      mc.acknowledged = true;

      if (mc.type === 'resign') {
        // Remove promotor from affected assignments (set to unassigned)
        mc.affectedAssignments.forEach(asgnId => {
          const assignment = MockData.getAssignment(asgnId);
          if (assignment) {
            const oldPromotor = MockData.getPromotor(assignment.promotorId);
            MockData.addAuditEntry(
              asgnId,
              'promotor_id',
              oldPromotor ? oldPromotor.name : 'Unassigned',
              'Unassigned (Promotor Resigned)',
              MockData.currentUser.id,
              'system_sync'
            );
            assignment.promotorId = null;
            assignment.lastModified = new Date().toISOString();
          }
        });
      } else if (mc.type === 'closure') {
        // Mark store as closed and remove assignment
        const store = MockData.getStore(mc.entityId);
        if (store) store.status = 'closed';
        mc.affectedAssignments.forEach(asgnId => {
          const assignment = MockData.getAssignment(asgnId);
          if (assignment) {
            const oldPromotor = assignment.promotorId ? MockData.getPromotor(assignment.promotorId) : null;
            MockData.addAuditEntry(
              asgnId,
              'store_status',
              'Active',
              'Closed (Store Closure)',
              MockData.currentUser.id,
              'system_sync'
            );
          }
        });
      } else if (mc.type === 'new_store') {
        // Add new store to assignments
        const newStore = MockData.newPromotors ? null : MockData.newStores?.find(s => s.id === mc.entityId);
        if (newStore) {
          MockData.stores.push(newStore);
          MockData.assignments.push({
            id: `ASGN-${String(MockData.assignments.length + 1).padStart(3, '0')}`,
            storeId: newStore.id,
            promotorId: null,
            period: MockData.draftingPeriod.period,
            status: 'draft',
            lastModified: new Date().toISOString(),
            editedByUser: false
          });
          MockData.addAuditEntry(
            `ASGN-${String(MockData.assignments.length).padStart(3, '0')}`,
            'store_id',
            'N/A',
            newStore.name,
            MockData.currentUser.id,
            'system_sync'
          );
        }
      } else if (mc.type === 'new_promotor') {
        // Add new promotor to available list
        const newPromotor = MockData.newPromotors?.find(p => p.id === mc.entityId);
        if (newPromotor && !MockData.promotors.find(p => p.id === newPromotor.id)) {
          MockData.promotors.push(newPromotor);
        }
      }
    });

    // Close modal
    this.closeDiffModal();

    // Hide banner
    this.hideBanner();

    // Update notification badge
    this.updateNotificationBadge(0);

    // Refresh dashboard
    Dashboard.refresh();

    // Refresh audit trail
    AuditTrail.render();
  },

  // ---- Layer 3: Non-Monthly Sync (Simulated) ----
  // In production, this would be a WebSocket/SSE listener.
  // For the prototype, we simulate it with the "Simulate Change" button.

  simulateMasterDataChange() {
    // Add a new master data change event
    const changeTypes = ['resign', 'closure', 'new_store', 'new_promotor'];
    const randomType = changeTypes[Math.floor(Math.random() * changeTypes.length)];

    let newChange;
    const timestamp = new Date().toISOString();

    switch (randomType) {
      case 'resign': {
        const activePromotors = MockData.promotors.filter(p => p.status === 'active');
        if (activePromotors.length === 0) break;
        const promotor = activePromotors[Math.floor(Math.random() * activePromotors.length)];
        // Find assignment with this promotor
        const affectedAsgn = MockData.assignments.filter(a => a.promotorId === promotor.id);
        promotor.status = 'resigned';
        promotor.resignDate = new Date().toISOString().split('T')[0];
        newChange = {
          id: `MC-${String(MockData.masterChanges.length + 1).padStart(3, '0')}`,
          type: 'resign',
          entityType: 'promotor',
          entityId: promotor.id,
          description: `${promotor.name} (${promotor.employeeId}) has resigned effective today`,
          oldValue: `${promotor.id} - ${promotor.name} (Active)`,
          newValue: `${promotor.id} - ${promotor.name} (Resigned)`,
          affectedAssignments: affectedAsgn.map(a => a.id),
          timestamp,
          detected: true,
          acknowledged: false
        };
        break;
      }
      case 'closure': {
        const activeStores = MockData.stores.filter(s => s.status === 'active');
        if (activeStores.length === 0) break;
        const store = activeStores[Math.floor(Math.random() * activeStores.length)];
        const affectedAsgn = MockData.assignments.filter(a => a.storeId === store.id);
        store.status = 'closed';
        newChange = {
          id: `MC-${String(MockData.masterChanges.length + 1).padStart(3, '0')}`,
          type: 'closure',
          entityType: 'store',
          entityId: store.id,
          description: `${store.name} (${store.code}) has been closed by operations`,
          oldValue: `${store.id} - ${store.name} (Active)`,
          newValue: `${store.id} - ${store.name} (Closed)`,
          affectedAssignments: affectedAsgn.map(a => a.id),
          timestamp,
          detected: true,
          acknowledged: false
        };
        break;
      }
      case 'new_store': {
        const newId = `STR-${String(MockData.stores.length + 1).padStart(3, '0')}`;
        const kecamatans = [...new Set(MockData.stores.map(s => s.kecamatan))];
        const kec = kecamatans[Math.floor(Math.random() * kecamatans.length)];
        const newStore = {
          id: newId,
          code: `S-JKS-${String(MockData.stores.length + 1).padStart(3, '0')}`,
          name: `Toko Baru ${MockData.stores.length + 1}`,
          kecamatan: kec,
          kelurahan: 'Kelurahan Baru',
          status: 'active',
          area: 'Jakarta Selatan'
        };
        MockData.newStores.push(newStore);
        newChange = {
          id: `MC-${String(MockData.masterChanges.length + 1).padStart(3, '0')}`,
          type: 'new_store',
          entityType: 'store',
          entityId: newId,
          description: `New store "${newStore.name}" has been added in Kelurahan ${newStore.kelurahan}`,
          oldValue: null,
          newValue: `${newId} - ${newStore.name} (${newStore.kecamatan}, ${newStore.kelurahan})`,
          affectedAssignments: [],
          timestamp,
          detected: true,
          acknowledged: false
        };
        break;
      }
      case 'new_promotor': {
        const newId = `PRM-${String(MockData.promotors.length + MockData.newPromotors.length + 1).padStart(3, '0')}`;
        const newPromotor = {
          id: newId,
          name: `Promotor Baru ${MockData.promotors.length + 1}`,
          status: 'active',
          area: 'Jakarta Selatan',
          employeeId: `EMP-${1000 + MockData.promotors.length + 1}`
        };
        MockData.newPromotors.push(newPromotor);
        newChange = {
          id: `MC-${String(MockData.masterChanges.length + 1).padStart(3, '0')}`,
          type: 'new_promotor',
          entityType: 'promotor',
          entityId: newId,
          description: `New promotor ${newPromotor.name} has been assigned to Jakarta Selatan area`,
          oldValue: null,
          newValue: `${newId} - ${newPromotor.name} (Active)`,
          affectedAssignments: [],
          timestamp,
          detected: true,
          acknowledged: false
        };
        break;
      }
    }

    if (newChange) {
      MockData.masterChanges.push(newChange);
      this.showBanner();
      this.renderNotifications();
    }
  }
};