// ============================================================
// Mock Data for Auto-Assignment Transformation Prototype
// ============================================================

const MockData = {
  // Current ASL user
  currentUser: {
    id: 'ASL-001',
    name: 'Budi Santoso',
    role: 'Area Sales Leader',
    area: 'Jakarta Selatan',
    region: 'DKI Jakarta'
  },

  // Drafting period info
  draftingPeriod: {
    period: 'April 2026',
    startDate: '2026-04-17',
    endDate: '2026-04-28',
    currentDay: 22,
    totalDays: 12,
    status: 'active'
  },

  // Stores data (mapped to Kelurahan level)
  stores: [
    { id: 'STR-001', code: 'S-JKS-001', name: 'Toko Maju Jaya', kecamatan: 'Kebayoran Baru', kelurahan: 'Selong', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-002', code: 'S-JKS-002', name: 'Toko Sejahtera Abadi', kecamatan: 'Kebayoran Baru', kelurahan: 'Gunung', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-003', code: 'S-JKS-003', name: 'Toko Berkah Mandiri', kecamatan: 'Pancoran', kelurahan: 'Pancoran', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-004', code: 'S-JKS-004', name: 'Toko Makmur Sentosa', kecamatan: 'Pancoran', kelurahan: 'Kalibata', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-005', code: 'S-JKS-005', name: 'Toko Jaya Utama', kecamatan: 'Tebet', kelurahan: 'Tebet Barat', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-006', code: 'S-JKS-006', name: 'Toko Harapan Baru', kecamatan: 'Tebet', kelurahan: 'Tebet Timur', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-007', code: 'S-JKS-007', name: 'Toko Sinar Terang', kecamatan: 'Setiabudi', kelurahan: 'Karet', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-008', code: 'S-JKS-008', name: 'Toko Bintang Abadi', kecamatan: 'Setiabudi', kelurahan: 'Kuningan', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-009', code: 'S-JKS-009', name: 'Toko Purnama', kecamatan: 'Mampang Prapatan', kelurahan: 'Mampang', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-010', code: 'S-JKS-010', name: 'Toko Dharma', kecamatan: 'Mampang Prapatan', kelurahan: 'Tegal Parang', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-011', code: 'S-JKS-011', name: 'Toko Nusantara', kecamatan: 'Ciniareja', kelurahan: 'Ciniareja', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-012', code: 'S-JKS-012', name: 'Toko Pelangi', kecamatan: 'Ciniareja', kelurahan: 'Lebak Bulus', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-013', code: 'S-JKS-013', name: 'Toko Sentosa', kecamatan: 'Pesanggrahan', kelurahan: 'Bintaro', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-014', code: 'S-JKS-014', name: 'Toko Abadi', kecamatan: 'Pesanggrahan', kelurahan: 'Uluyatim', status: 'active', area: 'Jakarta Selatan' },
    { id: 'STR-015', code: 'S-JKS-015', name: 'Toko Melati', kecamatan: 'Kebayoran Lama', kelurahan: 'Cipulir', status: 'active', area: 'Jakarta Selatan' },
  ],

  // Promotors data
  promotors: [
    { id: 'PRM-001', name: 'Andi Wijaya', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1001' },
    { id: 'PRM-002', name: 'Siti Rahayu', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1002' },
    { id: 'PRM-003', name: 'Rudi Hartono', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1003' },
    { id: 'PRM-004', name: 'Dewi Lestari', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1004' },
    { id: 'PRM-005', name: 'Bambang Susilo', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1005' },
    { id: 'PRM-006', name: 'Rina Wulandari', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1006' },
    { id: 'PRM-007', name: 'Hendra Gunawan', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1007' },
    { id: 'PRM-008', name: 'Yuni Astuti', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1008' },
    { id: 'PRM-009', name: 'Fajar Setiawan', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1009' },
    { id: 'PRM-010', name: 'Maya Putri', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1010' },
    { id: 'PRM-011', name: 'Arief Pratama', status: 'resigned', area: 'Jakarta Selatan', employeeId: 'EMP-1011', resignDate: '2026-04-20' },
    { id: 'PRM-012', name: 'Linda Permata', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1012' },
  ],

  // Assignments (current draft)
  assignments: [
    { id: 'ASGN-001', storeId: 'STR-001', promotorId: 'PRM-001', period: 'April 2026', status: 'draft', lastModified: '2026-04-17T09:30:00', editedByUser: false },
    { id: 'ASGN-002', storeId: 'STR-002', promotorId: 'PRM-002', period: 'April 2026', status: 'draft', lastModified: '2026-04-17T10:15:00', editedByUser: false },
    { id: 'ASGN-003', storeId: 'STR-003', promotorId: 'PRM-003', period: 'April 2026', status: 'draft', lastModified: '2026-04-18T08:45:00', editedByUser: false },
    { id: 'ASGN-004', storeId: 'STR-004', promotorId: 'PRM-004', period: 'April 2026', status: 'draft', lastModified: '2026-04-18T11:20:00', editedByUser: false },
    { id: 'ASGN-005', storeId: 'STR-005', promotorId: 'PRM-005', period: 'April 2026', status: 'draft', lastModified: '2026-04-19T09:00:00', editedByUser: false },
    { id: 'ASGN-006', storeId: 'STR-006', promotorId: 'PRM-006', period: 'April 2026', status: 'draft', lastModified: '2026-04-19T14:30:00', editedByUser: false },
    { id: 'ASGN-007', storeId: 'STR-007', promotorId: 'PRM-007', period: 'April 2026', status: 'draft', lastModified: '2026-04-20T08:15:00', editedByUser: false },
    { id: 'ASGN-008', storeId: 'STR-008', promotorId: 'PRM-011', period: 'April 2026', status: 'draft', lastModified: '2026-04-20T10:00:00', editedByUser: false }, // PRM-011 is resigned!
    { id: 'ASGN-009', storeId: 'STR-009', promotorId: 'PRM-008', period: 'April 2026', status: 'draft', lastModified: '2026-04-21T09:30:00', editedByUser: false },
    { id: 'ASGN-010', storeId: 'STR-010', promotorId: 'PRM-009', period: 'April 2026', status: 'draft', lastModified: '2026-04-21T11:45:00', editedByUser: false },
    { id: 'ASGN-011', storeId: 'STR-011', promotorId: null, period: 'April 2026', status: 'draft', lastModified: '2026-04-22T08:00:00', editedByUser: false }, // Unassigned
    { id: 'ASGN-012', storeId: 'STR-012', promotorId: 'PRM-010', period: 'April 2026', status: 'draft', lastModified: '2026-04-22T10:30:00', editedByUser: false },
    { id: 'ASGN-013', storeId: 'STR-013', promotorId: 'PRM-012', period: 'April 2026', status: 'draft', lastModified: '2026-04-22T13:15:00', editedByUser: false },
    { id: 'ASGN-014', storeId: 'STR-014', promotorId: 'PRM-001', period: 'April 2026', status: 'draft', lastModified: '2026-04-23T09:00:00', editedByUser: true }, // Manually edited by ASL
    { id: 'ASGN-015', storeId: 'STR-015', promotorId: 'PRM-003', period: 'April 2026', status: 'draft', lastModified: '2026-04-23T11:30:00', editedByUser: true }, // Manually edited by ASL
  ],

  // Master data changes detected during drafting period
  masterChanges: [
    {
      id: 'MC-001',
      type: 'resign',
      entityType: 'promotor',
      entityId: 'PRM-011',
      description: 'Arief Pratama (EMP-1011) has resigned effective April 20, 2026',
      oldValue: 'PRM-011 - Arief Pratama (Active)',
      newValue: 'PRM-011 - Arief Pratama (Resigned)',
      affectedAssignments: ['ASGN-008'],
      timestamp: '2026-04-20T16:30:00',
      detected: true,
      acknowledged: false
    },
    {
      id: 'MC-002',
      type: 'new_store',
      entityType: 'store',
      entityId: 'STR-016',
      description: 'New store "Toko Gemilang" has been added in Kelurahan Petogogan',
      oldValue: null,
      newValue: 'STR-016 - Toko Gemilang (Kebayoran Baru, Petogogan)',
      affectedAssignments: [],
      timestamp: '2026-04-21T10:00:00',
      detected: true,
      acknowledged: false
    },
    {
      id: 'MC-003',
      type: 'closure',
      entityType: 'store',
      entityId: 'STR-010',
      description: 'Toko Dharma (STR-010) has been closed by operations',
      oldValue: 'STR-010 - Toko Dharma (Active)',
      newValue: 'STR-010 - Toko Dharma (Closed)',
      affectedAssignments: ['ASGN-010'],
      timestamp: '2026-04-22T14:15:00',
      detected: true,
      acknowledged: false
    },
    {
      id: 'MC-004',
      type: 'new_promotor',
      entityType: 'promotor',
      entityId: 'PRM-013',
      description: 'New promotor Rizki Fauzan has been assigned to Jakarta Selatan area',
      oldValue: null,
      newValue: 'PRM-013 - Rizki Fauzan (Active)',
      affectedAssignments: [],
      timestamp: '2026-04-22T16:45:00',
      detected: true,
      acknowledged: false
    }
  ],

  // New entities from master changes (for diff view)
  newStores: [
    { id: 'STR-016', code: 'S-JKS-016', name: 'Toko Gemilang', kecamatan: 'Kebayoran Baru', kelurahan: 'Petogogan', status: 'active', area: 'Jakarta Selatan' },
  ],

  newPromotors: [
    { id: 'PRM-013', name: 'Rizki Fauzan', status: 'active', area: 'Jakarta Selatan', employeeId: 'EMP-1013' },
  ],

  // Audit trail (initial entries)
  auditTrail: [
    { id: 'AUD-001', assignmentId: 'ASGN-001', field: 'promotor_id', oldValue: 'PRM-005', newValue: 'PRM-001', userId: 'ASL-001', userName: 'Budi Santoso', timestamp: '2026-04-17T09:30:00', source: 'ds_recommendation' },
    { id: 'AUD-002', assignmentId: 'ASGN-014', field: 'promotor_id', oldValue: 'PRM-002', newValue: 'PRM-001', userId: 'ASL-001', userName: 'Budi Santoso', timestamp: '2026-04-23T09:00:00', source: 'manual_edit' },
    { id: 'AUD-003', assignmentId: 'ASGN-015', field: 'promotor_id', oldValue: 'PRM-006', newValue: 'PRM-003', userId: 'ASL-001', userName: 'Budi Santoso', timestamp: '2026-04-23T11:30:00', source: 'manual_edit' },
  ],

  // Helper: get store by id
  getStore(id) {
    return this.stores.find(s => s.id === id);
  },

  // Helper: get promotor by id
  getPromotor(id) {
    return this.promotors.find(p => p.id === id);
  },

  // Helper: get assignment by id
  getAssignment(id) {
    return this.assignments.find(a => a.id === id);
  },

  // Helper: add audit trail entry
  addAuditEntry(assignmentId, field, oldValue, newValue, userId, source = 'manual_edit') {
    const entry = {
      id: `AUD-${String(this.auditTrail.length + 1).padStart(3, '0')}`,
      assignmentId,
      field,
      oldValue,
      newValue,
      userId,
      userName: this.currentUser.name,
      timestamp: new Date().toISOString(),
      source
    };
    this.auditTrail.push(entry);
    return entry;
  }
};