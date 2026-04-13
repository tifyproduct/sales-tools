// ============================================================
// Audit Trail Panel Logic
// ============================================================

const AuditTrail = {
  isOpen: false,

  // Toggle audit trail panel
  toggle() {
    const panel = document.getElementById('audit-panel');
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      panel.classList.remove('translate-x-full');
      panel.classList.add('translate-x-0');
      this.render();
    } else {
      panel.classList.remove('translate-x-0');
      panel.classList.add('translate-x-full');
    }
  },

  // Open panel
  open() {
    if (!this.isOpen) {
      this.isOpen = true;
      const panel = document.getElementById('audit-panel');
      panel.classList.remove('translate-x-full');
      panel.classList.add('translate-x-0');
      this.render();
    }
  },

  // Close panel
  close() {
    if (this.isOpen) {
      this.isOpen = false;
      const panel = document.getElementById('audit-panel');
      panel.classList.remove('translate-x-0');
      panel.classList.add('translate-x-full');
    }
  },

  // Render audit trail entries
  render() {
    const container = document.getElementById('audit-content');

    // Sort by timestamp descending (newest first)
    const sorted = [...MockData.auditTrail].sort((a, b) =>
      new Date(b.timestamp) - new Date(a.timestamp)
    );

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="text-center py-8">
          <svg class="w-10 h-10 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
          <p class="text-sm text-gray-400">No audit entries yet.</p>
          <p class="text-xs text-gray-300 mt-1">Changes will appear here as you edit assignments.</p>
        </div>`;
      return;
    }

    container.innerHTML = sorted.map(entry => {
      const time = new Date(entry.timestamp);
      const timeStr = time.toLocaleString('id-ID', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });

      // Source badge
      let sourceClass = 'audit-entry-source-manual';
      let sourceLabel = 'Manual Edit';
      if (entry.source === 'ds_recommendation') {
        sourceClass = 'audit-entry-source-ds';
        sourceLabel = 'DS Recommendation';
      } else if (entry.source === 'system_sync') {
        sourceClass = 'audit-entry-source-system';
        sourceLabel = 'System Sync';
      }

      // Get assignment context
      const assignment = MockData.getAssignment(entry.assignmentId);
      const store = assignment ? MockData.getStore(assignment.storeId) : null;
      const storeName = store ? store.name : entry.assignmentId;

      // Field label
      const fieldLabel = entry.field === 'promotor_id' ? 'Promotor' :
                         entry.field === 'store_status' ? 'Store Status' :
                         entry.field === 'store_id' ? 'Store' : entry.field;

      return `
        <div class="audit-entry ${sourceClass}">
          <div class="flex items-start justify-between mb-1">
            <span class="text-xs font-semibold text-gray-800">${storeName}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">${sourceLabel}</span>
          </div>
          <div class="text-xs text-gray-600 mb-1">
            <span class="font-medium">${fieldLabel}:</span>
            <span class="text-red-500 line-through">${entry.oldValue}</span>
            <span class="mx-1 text-gray-400">&rarr;</span>
            <span class="text-green-600">${entry.newValue}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] text-gray-400">${entry.userName}</span>
            <span class="text-[10px] text-gray-400">${timeStr}</span>
          </div>
        </div>`;
    }).join('');
  },

  // Export audit trail as a text report
  exportReport() {
    const sorted = [...MockData.auditTrail].sort((a, b) =>
      new Date(b.timestamp) - new Date(a.timestamp)
    );

    let report = `=== AUDIT TRAIL REPORT ===\n`;
    report += `Generated: ${new Date().toLocaleString('id-ID')}\n`;
    report += `Period: ${MockData.draftingPeriod.period}\n`;
    report += `ASL: ${MockData.currentUser.name}\n`;
    report += `Total Entries: ${sorted.length}\n\n`;

    sorted.forEach(entry => {
      const time = new Date(entry.timestamp).toLocaleString('id-ID');
      const assignment = MockData.getAssignment(entry.assignmentId);
      const store = assignment ? MockData.getStore(assignment.storeId) : null;
      report += `[${time}] ${entry.userName} | ${store ? store.name : entry.assignmentId} | ${entry.field}: ${entry.oldValue} → ${entry.newValue} (${entry.source})\n`;
    });

    // Download as file
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-trail-${MockData.draftingPeriod.period.replace(/\s/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }
};