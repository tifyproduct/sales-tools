// ============================================================
// App Initialization & Event Wiring
// ============================================================

const App = {

  init() {
    // Render initial dashboard
    Dashboard.init();

    // Set header info
    document.getElementById('period-label').textContent = MockData.draftingPeriod.period;
    document.getElementById('period-text').textContent = MockData.draftingPeriod.period;
    document.getElementById('draft-day').textContent = MockData.draftingPeriod.currentDay - 16; // Day 17 = Day 1
    document.getElementById('user-name').textContent = MockData.currentUser.name;
    document.getElementById('user-role').textContent = MockData.currentUser.role;

    // Drafting progress
    const dayOffset = MockData.draftingPeriod.currentDay - 16;
    document.getElementById('progress-text').textContent = `Day ${dayOffset} of ${MockData.draftingPeriod.totalDays}`;
    document.getElementById('current-day-marker').textContent = `Today (Day ${MockData.draftingPeriod.currentDay})`;
    const progressPercent = (dayOffset / MockData.draftingPeriod.totalDays) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    // Wire up event listeners
    this.bindEvents();

    // Auto-detect stale data on load (show banner if there are unacknowledged changes)
    const unacknowledged = MockData.masterChanges.filter(mc => mc.detected && !mc.acknowledged);
    if (unacknowledged.length > 0) {
      // Delay showing banner slightly for dramatic effect
      setTimeout(() => {
        Protection.showBanner();
      }, 1000);
    }
  },

  bindEvents() {
    // Layer 1: Sticky Banner buttons
    document.getElementById('btn-dismiss-banner').addEventListener('click', () => {
      Protection.dismissBanner();
    });

    document.getElementById('btn-refresh-draft').addEventListener('click', () => {
      Protection.openDiffModal();
    });

    // Layer 2: Diff Modal buttons
    document.getElementById('btn-close-diff').addEventListener('click', () => {
      Protection.closeDiffModal();
    });

    document.getElementById('btn-cancel-diff').addEventListener('click', () => {
      Protection.closeDiffModal();
    });

    document.getElementById('btn-acknowledge-diff').addEventListener('click', () => {
      Protection.acknowledgeAndUpdate();
    });

    // Close diff modal on overlay click
    document.getElementById('diff-modal-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        Protection.closeDiffModal();
      }
    });

    // Simulate Change button
    document.getElementById('btn-simulate-change').addEventListener('click', () => {
      Protection.simulateMasterDataChange();
    });

    // Notifications
    document.getElementById('btn-notifications').addEventListener('click', (e) => {
      e.stopPropagation();
      Protection.toggleNotificationDropdown();
    });

    // Close notification dropdown on outside click
    document.addEventListener('click', (e) => {
      const dropdown = document.getElementById('notification-dropdown');
      const btn = document.getElementById('btn-notifications');
      if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
        Protection.toggleNotificationDropdown(false);
      }
    });

    // Audit Trail toggle
    document.getElementById('btn-toggle-audit').addEventListener('click', () => {
      AuditTrail.toggle();
    });

    document.getElementById('btn-close-audit').addEventListener('click', () => {
      AuditTrail.close();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Escape to close modals
      if (e.key === 'Escape') {
        // Close diff modal first
        const diffOverlay = document.getElementById('diff-modal-overlay');
        if (!diffOverlay.classList.contains('hidden')) {
          Protection.closeDiffModal();
          return;
        }
        // Then close notification dropdown
        const notifDropdown = document.getElementById('notification-dropdown');
        if (!notifDropdown.classList.contains('hidden')) {
          Protection.toggleNotificationDropdown(false);
          return;
        }
        // Then close audit panel
        if (AuditTrail.isOpen) {
          AuditTrail.close();
          return;
        }
        // Then cancel editing
        if (Dashboard.editingRowId) {
          Drafting.cancelEdit();
          return;
        }
      }
    });
  }
};

// ---- Boot ----
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});