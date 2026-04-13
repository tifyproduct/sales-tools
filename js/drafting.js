// ============================================================
// Drafting Logic - Inline Editing & Save
// ============================================================

const Drafting = {

  // Start inline editing for a row
  startEdit(assignmentId) {
    // Cancel any existing edit first
    if (Dashboard.editingRowId) {
      this.cancelEdit();
    }

    Dashboard.editingRowId = assignmentId;
    Dashboard.renderTable();

    // Focus the promotor select
    setTimeout(() => {
      const select = document.getElementById(`edit-promotor-${assignmentId}`);
      if (select) select.focus();
    }, 50);
  },

  // Save inline edit
  saveEdit(assignmentId) {
    const assignment = MockData.getAssignment(assignmentId);
    if (!assignment) return;

    const select = document.getElementById(`edit-promotor-${assignmentId}`);
    const newPromotorId = select ? select.value : assignment.promotorId;

    // Get old value for audit
    const oldPromotor = assignment.promotorId ? MockData.getPromotor(assignment.promotorId) : null;
    const newPromotor = newPromotorId ? MockData.getPromotor(newPromotorId) || MockData.newPromotors?.find(p => p.id === newPromotorId) : null;

    const oldValueStr = oldPromotor ? `${oldPromotor.name}` : 'Unassigned';
    const newValueStr = newPromotor ? `${newPromotor.name}` : 'Unassigned';

    // Only record if actually changed
    if ((assignment.promotorId || '') !== (newPromotorId || '')) {
      // Update assignment
      assignment.promotorId = newPromotorId || null;
      assignment.lastModified = new Date().toISOString();
      assignment.editedByUser = true;

      // Add audit trail entry
      MockData.addAuditEntry(
        assignmentId,
        'promotor_id',
        oldValueStr,
        newValueStr,
        MockData.currentUser.id,
        'manual_edit'
      );

      // Refresh audit trail panel if open
      AuditTrail.render();

      // Brief highlight on the saved row
      Dashboard.editingRowId = null;
      Dashboard.refresh();

      // Highlight animation
      setTimeout(() => {
        const row = document.querySelector(`tr[data-assignment-id="${assignmentId}"]`);
        if (row) {
          row.classList.add('animate-highlight-row');
          setTimeout(() => row.classList.remove('animate-highlight-row'), 1500);
        }
      }, 50);
    } else {
      Dashboard.editingRowId = null;
      Dashboard.renderTable();
    }
  },

  // Cancel inline edit
  cancelEdit() {
    Dashboard.editingRowId = null;
    Dashboard.renderTable();
  },

  // Handle keyboard shortcuts in edit mode
  handleKeydown(e, assignmentId) {
    if (e.key === 'Enter') {
      e.preventDefault();
      this.saveEdit(assignmentId);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.cancelEdit();
    }
  }
};