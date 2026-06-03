/* ============================================================
   DMT Digital Board — Shared Library
   Mock data, helpers, reusable UI fragments used across
   all persona prototypes (Web + Mobile)
   ============================================================ */

const DMT = {};

// ---- Master data ---------------------------------------------------------
DMT.compounds = ['Tolagaon', 'Indamara', 'Rajpura', 'Muzaffarpur'];

DMT.plants = {
  'Tolagaon': ['Solvent', 'Feed Plant', 'Premix', '24MT', 'RO', '12MT', 'Refinery Plant', 'Oil Packing', 'Tin Plant', 'Rendering Plant'],
  'Indamara': ['Fish Feed', 'FF Poultry', 'Shrimp Feed', 'Poultry Breeder', 'RB Solvent', 'RB Refinery', 'Soya TVP', 'Rendering', 'Cooling Pad', 'Utility'],
  'Rajpura': ['Feed Plant'],
  'Muzaffarpur': ['Feed Plant']
};

DMT.areas = {
  'Solvent': ['Bagging', 'Intake', 'Prepritary', 'SEP', 'WRS', 'Jet Dryer'],
  'Feed Plant': ['Godown Intake Electrical', 'Maize Intake Electrical', 'RM Intake Electrical', 'Batching', 'Bagging', 'Pelletmill', 'Utility', 'Rendering'],
  'Refinery Plant': ['Acid Oil', 'Bleacher', 'Blending', 'Crude Storage', 'Deodoriser', 'ETP', 'Lecithin', 'Short Mix', 'Thermo Pack', 'Vacuum'],
  'Fish Feed': ['RM In', 'Batching', 'Process', 'Dryer & Co', 'Bagging 1', 'Bagging 2', 'Electrical', 'FF Godown 17'],
  'Premix': ['Godown', 'Premix Plant']
};

DMT.specificGoals = [
  'Daily Production', 'Production Planning Adherence', 'Vehicle TAT Gate In/Out',
  'Maintenance Cost', 'Break Down', 'Inventory day out of RM Stock', 'OEE',
  'Weekly / Monthly Costing', 'HOD KPI Monthly', 'Indent Status As lead time',
  'Yield', 'Safety', 'Apex Compliance', 'Steam / Power / Hexane / Chemical',
  'Training Scheduled & Compliance', 'Daily Manpower / OT Cost'
];

DMT.plantKPIs = [
  'Production Planning Adherence', 'Manufacturing Cost (INR/MT)', 'Yield %', 'OEE',
  'Productivity', 'Processes Audit Score', 'Cost-savings from PI Initiatives',
  'ISO & BAP Adherence', 'Training Adherence', 'Production Budget adherence',
  'Plant Downtime', 'RCA compliance %', 'MTBF', 'MTTR', 'PMC',
  'Maintenance Budget adherence', 'Quality Performance %', 'QC Analysis Report TAT',
  'Process Capability (Cp, Cpk)', 'No. of Customer Complaints', 'Complaints RCA / CAPA %'
];

DMT.plannedDowntime = [
  'Start Up', 'Corrective Maintenance', 'Planned Power Cut-Off', 'Planned Steam Cut-Off',
  'Product Change Over (Feed Line Change)', 'Process Downtime', 'Storage Space Full',
  'RM/PM Shortage', 'Man Power Shortage', 'Plant Stop (No Demand)'
];

DMT.unplannedDowntime = [
  'Mechanical Breakdown', 'Electrical Breakdown', 'Unplanned Steam Cut-Off', 'RM/PM Shortage',
  'Quality Problem', 'Man Power Shortage', 'Unplanned Process Downtime', 'Overload Tripping',
  'Material Choke', 'Material Stick on sensor'
];

DMT.abnormalityTypes = [
  'Safety Hazard', 'Quality Defect', 'Equipment Fault',
  'Process Deviation', 'Housekeeping (5S)', 'Material Handling', 'Documentation'
];

DMT.crossFunctions = [
  { fn: 'Stores', rep: 'Stores Head', name: 'R. Kulkarni' },
  { fn: 'Purchase', rep: 'Purchase Head', name: 'M. Tiwari' },
  { fn: 'HR', rep: 'HR Head', name: 'S. Nair' },
  { fn: 'IT', rep: 'IT Head', name: 'A. Chatterjee' },
  { fn: 'Logistics', rep: 'Logistics Head', name: 'P. Reddy' },
  { fn: 'Production', rep: 'Plant Head', name: 'V. Singh' }
];

DMT.dmtMembers = [
  { id: 'E1042', name: 'Amit Sharma', role: 'DMT Leader (Plant Head)', fn: 'Production', img: 'https://i.pravatar.cc/80?img=12', resp: 'Leader' },
  { id: 'E2391', name: 'Priya Iyer', role: 'Quality In-Charge', fn: 'Quality', img: 'https://i.pravatar.cc/80?img=45', resp: 'Safety Calendar + KPI' },
  { id: 'E3102', name: 'Ravi Kumar', role: 'Shift Supervisor', fn: 'Production', img: 'https://i.pravatar.cc/80?img=33', resp: 'Attendance + Kaizen' },
  { id: 'E4510', name: 'Sunita Devi', role: 'Maintenance Engineer', fn: 'Maintenance', img: 'https://i.pravatar.cc/80?img=48', resp: 'Abnormality + Action Log' },
  { id: 'E5018', name: 'Deepak Menon', role: 'Process Engineer', fn: 'Production', img: 'https://i.pravatar.cc/80?img=15', resp: '5S + SPL' },
  { id: 'E6221', name: 'Farida Khan', role: 'QC Analyst', fn: 'Quality', img: 'https://i.pravatar.cc/80?img=47', resp: 'KPI Attribute' },
  { id: 'E7355', name: 'Vikram Joshi', role: 'Mechanical Engineer', fn: 'Maintenance', img: 'https://i.pravatar.cc/80?img=13', resp: 'RCA Lead' },
  { id: 'E8121', name: 'Shweta Banerjee', role: 'Production Supervisor', fn: 'Production', img: 'https://i.pravatar.cc/80?img=44', resp: 'Goal Sheet' }
];

// ---- Live KPI sample data (21 day series) --------------------------------
DMT.kpiSeries = (() => {
  const today = new Date(2026, 3, 24);
  const mk = (target, base, vol) => {
    const arr = [];
    let v = base;
    for (let i = 20; i >= 0; i--) {
      const d = new Date(today); d.setDate(d.getDate() - i);
      v = Math.max(0, v + (Math.random() - 0.45) * vol);
      arr.push({ date: d.toISOString().slice(0,10), value: +v.toFixed(1) });
    }
    return { target, base, series: arr };
  };
  return {
    'Production Planning Adherence (%)': mk(95, 82, 4),
    'OEE (%)': mk(78, 65, 3),
    'Yield (%)': mk(92, 88, 1.5),
    'Plant Downtime (hrs)': mk(2, 5, 1),
    'MTBF (hrs)': mk(120, 95, 8),
    'MTTR (hrs)': mk(1.5, 2.8, 0.4),
    'Quality Performance (%)': mk(98, 94, 1),
    'Manufacturing Cost (INR/MT)': mk(2200, 2480, 40)
  };
})();

// ---- Sample transactional data ------------------------------------------
DMT.abnormalities = [
  { id: 'ABN-1041', compound: 'Tolagaon', plant: 'Solvent', area: 'Bagging', type: 'Safety Hazard',
    desc: 'Oil leakage near bagging conveyor — slip hazard', reportedBy: 'Ravi Kumar (E3102)',
    date: '2026-04-24', resp: 'Sunita Devi (E4510)', plannedDate: '2026-04-26',
    steps: [
      { text: 'Shut conveyor + cordon area', plan: '2026-04-24', done: true, review: 'Closed' },
      { text: 'Replace gasket + recalibrate valve', plan: '2026-04-25', done: true, review: 'Closed' },
      { text: 'Clean spill + lift cordon', plan: '2026-04-26', done: false, review: 'Open' }
    ],
    status: 'In Progress', completion: 66 },
  { id: 'ABN-1042', compound: 'Tolagaon', plant: 'Refinery Plant', area: 'Deodoriser', type: 'Equipment Fault',
    desc: 'Vacuum pump pressure fluctuating beyond ±0.2 bar', reportedBy: 'Deepak Menon (E5018)',
    date: '2026-04-23', resp: 'Vikram Joshi (E7355)', plannedDate: '2026-04-27',
    steps: [
      { text: 'RCA on vacuum line', plan: '2026-04-24', done: true, review: 'Closed' },
      { text: 'Replace seal assembly', plan: '2026-04-26', done: false, review: 'Open' }
    ],
    status: 'Open', completion: 50 },
  { id: 'ABN-1043', compound: 'Indamara', plant: 'Fish Feed', area: 'Batching', type: 'Quality Defect',
    desc: 'Moisture variance in batch > 2% tolerance', reportedBy: 'Priya Iyer (E2391)',
    date: '2026-04-22', resp: 'Farida Khan (E6221)', plannedDate: '2026-04-25',
    steps: [
      { text: 'Check dryer thermostat', plan: '2026-04-23', done: true, review: 'Closed' },
      { text: 'Recalibrate moisture probe', plan: '2026-04-24', done: true, review: 'Closed' },
      { text: 'Re-test 5 batches', plan: '2026-04-25', done: true, review: 'Closed' }
    ],
    status: 'Closed', completion: 100 }
];

DMT.kaizens = [
  { id: 'KZN-207', compound: 'Tolagaon', plant: 'Feed Plant', area: 'Pelletmill',
    problem: 'Die change takes 32 min vs. target 20 min', action: 'Pre-stage dies + upgrade torque wrench',
    benefit: '12 min saved per changeover × 8 = 96 min/day', by: 'Ravi Kumar',
    team: ['Shweta Banerjee', 'Sunita Devi'], date: '2026-04-18', completion: 80, status: 'In Progress' },
  { id: 'KZN-208', compound: 'Indamara', plant: 'Shrimp Feed', area: 'EXT GF',
    problem: 'Hexane vapour loss ~4%/batch', action: 'Install vapour-condensate recovery loop',
    benefit: '₹1.2L / month saving', by: 'Deepak Menon',
    team: ['Vikram Joshi'], date: '2026-04-10', completion: 100, status: 'Closed' }
];

DMT.splList = [
  { id: 'SPL-55', compound: 'Tolagaon', plant: 'Solvent', what: 'Safe handling of solvent drums',
    why: 'Wrong lifting causes back injuries and spills', how: '1. Two-person lift 2. Use trolley 3. Keep spine straight',
    by: 'Deepak Menon', date: '2026-04-15', completion: 100, status: 'Closed' },
  { id: 'SPL-56', compound: 'Indamara', plant: 'Fish Feed', what: 'Correct mesh-cleaning procedure',
    why: 'Blocked mesh = quality rejects', how: '1. De-energise 2. Flush 3. Inspect 4. Log',
    by: 'Priya Iyer', date: '2026-04-20', completion: 60, status: 'In Progress' }
];

DMT.fiveS = [
  { id: '5S-32', compound: 'Tolagaon', plant: 'Solvent', area: 'Bagging', classification: '2S (Set in Order)',
    desc: 'Re-layout of bagging tools', completion: 90, status: 'In Progress', date: '2026-04-20' },
  { id: '5S-33', compound: 'Indamara', plant: 'Poultry Breeder', area: 'Batching', classification: '1S (Sort)',
    desc: 'Red-tag removal of broken pallets', completion: 100, status: 'Closed', date: '2026-04-12' }
];

DMT.actionLog = [
  { id: 'ACT-9021', dmt: 'Tolagaon-Solvent', date: '2026-04-24', problem: 'Yield dipped to 86% vs target 92%',
    action: 'Reduce extractor feed 5%; verify hexane ratio', resp: 'Deepak Menon', fn: 'Production',
    start: '2026-04-24', completion: 30, status: 'In Progress' },
  { id: 'ACT-9022', dmt: 'Tolagaon-Solvent', date: '2026-04-24', problem: 'Diesel spill near weighbridge',
    action: 'Install bund + signage', resp: 'R. Kulkarni', fn: 'Stores',
    start: '2026-04-24', completion: 20, status: 'Open' },
  { id: 'ACT-9023', dmt: 'Indamara-Fish Feed', date: '2026-04-23', problem: 'RM shortage for batching',
    action: 'Expedite PO # 44892', resp: 'M. Tiwari', fn: 'Purchase',
    start: '2026-04-23', completion: 80, status: 'In Progress' }
];

DMT.rcaList = [
  { id: 'RCA-312', date: '2026-04-22', owner: 'Amit Sharma', lead: 'Vikram Joshi',
    problem: 'OEE fell below 70% on 3 consecutive days in Refinery Plant',
    immediate: 'Changed dosing valve; OEE recovered to 74%',
    whys: ['Why 1: OEE dropped', 'Why 2: Deodoriser downtime', 'Why 3: Vacuum fluctuating',
      'Why 4: Seal worn out', 'Why 5: No PM trigger for 90-day threshold'],
    root: 'Preventive maintenance schedule missed 90-day seal replacement',
    capa: ['Update PM checklist to include 90-day seal check', 'Trigger auto-reminder in SAP',
      'Train all shifts on vacuum troubleshooting'],
    category: 'PM Checklist Updated',
    sapNotif: 'SAP-778211', completion: 75, status: 'In Progress' }
];

DMT.attendance = (() => {
  const d = new Date(2026, 3, 24);
  const recs = [];
  DMT.dmtMembers.forEach(m => {
    recs.push({ emp: m.id, name: m.name, fn: m.fn, date: d.toISOString().slice(0,10),
      status: ['P','P','P','L','P','P','A','P'][Math.floor(Math.random()*8)] || 'P' });
  });
  return recs;
})();

DMT.safetyCalendar = (() => {
  const arr = [];
  const today = new Date(2026, 3, 24);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const r = Math.random();
    const code = r < 0.85 ? 0 : r < 0.97 ? 1 : 2;
    arr.push({ date: d.toISOString().slice(0,10), code });
  }
  return arr;
})();

// ---- Aggregated dashboard numbers ---------------------------------------
DMT.dashboardSnapshot = {
  attendance: 87.5,
  attendanceMissing: ['R. Kulkarni'],
  kpisImproved: 6,
  kpisTotal: 8,
  safetyZero: 26, safetyMinor: 3, safetyMajor: 1,
  abnOpen: 1, abnProgress: 1, abnClosed: 1,
  kzOpen: 0, kzProgress: 1, kzClosed: 1,
  splOpen: 0, splProgress: 1, splClosed: 1,
  fsOpen: 0, fsProgress: 1, fsClosed: 1,
  actionOpen: 1, actionProgress: 2, actionClosed: 0,
  rcaOpen: 0, rcaProgress: 1, rcaClosed: 0,
  crossFnPending: 2
};

// ---- Audit & PCR --------------------------------------------------------
DMT.systemsAudit = [
  { sys: 'DMT - Action Log', mode: 'System', score: 92 },
  { sys: '5S (Workplace in Order)', mode: 'System', score: 84 },
  { sys: 'Abnormalities Identification', mode: 'System', score: 88 },
  { sys: 'Routine Management Process', mode: 'System', score: 90 },
  { sys: 'Kaizen / SPL', mode: 'System', score: 81 },
  { sys: 'MIS', mode: 'System', score: 95 },
  { sys: 'Achievement of KPIs', mode: 'System', score: 78 },
  { sys: 'Breakdown Maintenance', mode: 'System', score: 86 },
  { sys: 'Preventive Maintenance', mode: 'System', score: 82 },
  { sys: 'RCA', mode: 'System', score: 89 },
  { sys: 'Steam Line Walk', mode: 'System', score: 74 },
  { sys: 'Electric Line Walk', mode: 'System', score: 77 },
  { sys: 'Shift Hand Over (SHO)', mode: 'Manual', score: 68 },
  { sys: 'Equipment History Card (EHC)', mode: 'Manual', score: 72 },
  { sys: 'EHLS', mode: 'System', score: 85 },
  { sys: 'MAT Meeting', mode: 'System', score: 94 },
  { sys: 'Compound Review Meeting', mode: 'System', score: 91 },
  { sys: 'Purchase Production Meeting', mode: 'System', score: 80 }
];

// =======================================================================
//  Shared CSS (injected into every file)
// =======================================================================
DMT.css = `
  * { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-sizing: border-box; }
  body {
    margin: 0; color: #fff;
    background:
      radial-gradient(1200px 700px at -10% 0%, rgba(99,102,241,0.35), transparent 55%),
      radial-gradient(900px 700px at 110% 10%, rgba(236,72,153,0.22), transparent 55%),
      radial-gradient(900px 600px at 50% 110%, rgba(14,165,233,0.3), transparent 55%),
      linear-gradient(140deg, #070a1c 0%, #15103a 55%, #0b1023 100%);
    min-height: 100vh;
  }
  .glass {
    background: rgba(255,255,255,0.06); backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255,255,255,0.10);
  }
  .glass-strong {
    background: rgba(255,255,255,0.10); backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
    border: 1px solid rgba(255,255,255,0.16);
  }
  .card-hover:hover { background: rgba(255,255,255,0.11); border-color: rgba(255,255,255,0.22); }
  .gradient-text {
    background: linear-gradient(135deg, #60a5fa 0%, #c084fc 50%, #f472b6 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .btn-primary {
    background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
    color: #fff; border: 0; padding: 10px 18px; border-radius: 12px;
    font-weight: 600; cursor: pointer; transition: all .2s; font-size: 14px;
    box-shadow: 0 10px 25px -10px rgba(168,85,247,0.6);
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 15px 30px -10px rgba(168,85,247,0.8); }
  .btn-ghost {
    background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
    color: #fff; padding: 10px 18px; border-radius: 12px; cursor: pointer;
    font-weight: 500; font-size: 14px;
  }
  .btn-ghost:hover { background: rgba(255,255,255,0.14); }
  .input, .select, textarea.input {
    width: 100%; background: rgba(255,255,255,0.05); color:#fff;
    border: 1px solid rgba(255,255,255,0.14); border-radius: 10px;
    padding: 10px 12px; font-size: 14px; outline: none;
  }
  .input:focus, .select:focus, textarea.input:focus {
    border-color: #a78bfa; box-shadow: 0 0 0 3px rgba(167,139,250,0.2);
  }
  .input::placeholder { color: rgba(255,255,255,0.4); }
  option { background: #15103a; color: #fff; }
  .label { font-size: 12px; color: rgba(255,255,255,0.6); margin-bottom: 6px; display:block; font-weight: 500; }
  .tag {
    display: inline-block; padding: 3px 9px; border-radius: 999px;
    font-size: 11px; font-weight: 600;
  }
  .tag-green  { background: rgba(16,185,129,.18); color:#6ee7b7; border:1px solid rgba(16,185,129,.35); }
  .tag-amber  { background: rgba(245,158,11,.18); color:#fbbf24; border:1px solid rgba(245,158,11,.35); }
  .tag-red    { background: rgba(239,68,68,.18); color:#fca5a5; border:1px solid rgba(239,68,68,.35); }
  .tag-blue   { background: rgba(59,130,246,.2); color:#93c5fd; border:1px solid rgba(59,130,246,.35); }
  .tag-purple { background: rgba(168,85,247,.2); color:#c4b5fd; border:1px solid rgba(168,85,247,.35); }
  .scroll-hide::-webkit-scrollbar { display: none; }
  .scroll-hide { scrollbar-width: none; }
  .divider { height: 1px; background: rgba(255,255,255,.1); margin: 16px 0; }
  table.nice { width: 100%; border-collapse: collapse; font-size: 13px; }
  table.nice th { text-align:left; padding:10px 12px; color:rgba(255,255,255,.55); font-size:11px; text-transform:uppercase; letter-spacing:.03em; font-weight:700; border-bottom: 1px solid rgba(255,255,255,.1); }
  table.nice td { padding:12px; border-bottom:1px solid rgba(255,255,255,.06); }
  table.nice tr:hover td { background: rgba(255,255,255,.04); }
  .chip-btn { padding: 7px 12px; border-radius: 999px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); font-size: 12px; cursor: pointer; transition: all .15s; font-weight: 500; }
  .chip-btn:hover { background: rgba(255,255,255,.14); }
  .chip-active { background: linear-gradient(135deg,#6366f1,#a855f7) !important; border-color: transparent !important; }
  .toast {
    position: fixed; bottom: 30px; right: 30px; z-index: 9999;
    background: linear-gradient(135deg, #10b981, #059669);
    padding: 14px 20px; border-radius: 12px; font-weight: 600; font-size: 14px;
    box-shadow: 0 20px 40px -10px rgba(16,185,129,.4);
    animation: slideIn .3s ease-out;
  }
  @keyframes slideIn { from { transform: translateY(20px); opacity: 0; } }
  .bar-row { display: flex; align-items: center; gap: 12px; }
  .bar-wrap { flex: 1; height: 6px; background: rgba(255,255,255,.08); border-radius: 4px; overflow: hidden; }
  .bar-fill { height: 100%; background: linear-gradient(90deg, #6366f1, #a855f7, #ec4899); }
  .safety-cell { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #fff; }
  .sc-green  { background: rgba(16,185,129,.7); }
  .sc-amber  { background: rgba(245,158,11,.85); }
  .sc-red    { background: rgba(239,68,68,.9); }
  .modal-bg { position: fixed; inset: 0; background: rgba(3,5,20,.7); backdrop-filter: blur(10px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
  .modal-card { background: #111633; border: 1px solid rgba(255,255,255,.12); border-radius: 18px; width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; padding: 24px; }
  .mobile-safe { padding-bottom: 90px; }
  .bottom-nav {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 40;
    background: rgba(10,10,30,0.9); backdrop-filter: blur(16px);
    border-top: 1px solid rgba(255,255,255,.1);
    display:flex; justify-content:space-around; padding: 10px 8px;
  }
  .bottom-nav button {
    flex:1; padding: 6px 4px; background:none; border:0; color: rgba(255,255,255,.5); cursor:pointer;
    font-size: 10px; display:flex; flex-direction:column; align-items:center; gap:3px;
  }
  .bottom-nav button.active { color:#c084fc; }
  .fab {
    position: fixed; bottom: 96px; right: 20px; z-index: 45;
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #ec4899);
    color:#fff; border:0; font-size: 26px; cursor:pointer;
    box-shadow: 0 15px 30px -10px rgba(236,72,153,.6);
  }
`;

// =======================================================================
//  Helper fragments — render via React (loaded already in host pages)
// =======================================================================

DMT.helper = {
  statusTag(s) {
    const map = { 'Open': 'tag-red', 'In Progress': 'tag-amber', 'Closed': 'tag-green',
      'Changes Suggested': 'tag-amber', 'Pending': 'tag-amber', 'Approved': 'tag-green' };
    return `<span class="tag ${map[s]||'tag-blue'}">${s}</span>`;
  },
  progressBar(n) {
    return `<div class="bar-wrap"><div class="bar-fill" style="width:${n}%"></div></div>`;
  },
  notify(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.innerText = '✓  ' + msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }
};

// Header fragment used by all persona pages
DMT.header = function ({ persona, plant = 'Tolagaon — Solvent Plant', device='web' }) {
  const avatar = persona.avatar || 'https://i.pravatar.cc/80?img=12';
  const name   = persona.name;
  const role   = persona.role;
  return `
  <header class="glass-strong sticky top-0 z-30" style="padding: 12px 20px; display:flex; align-items:center; justify-content:space-between; border-left:0; border-right:0; border-top:0;">
    <div style="display:flex; align-items:center; gap:14px;">
      <a href="index.html" style="text-decoration:none; display:flex; align-items:center; gap:10px;">
        <div style="width:38px; height:38px; border-radius:10px; background:linear-gradient(135deg,#6366f1,#a855f7,#ec4899); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:13px;">OR</div>
        <div ${device==='mobile'?'style="display:none"':''}>
          <div style="font-size:10px; color:rgba(255,255,255,.55);">Orion</div>
          <div style="font-weight:700; font-size:14px;">DMT Digital Board</div>
        </div>
      </a>
      <div class="glass" style="padding:4px 10px; border-radius:999px; font-size:11px; ${device==='mobile'?'display:none;':''}">📍 ${plant}</div>
    </div>
    <div style="display:flex; align-items:center; gap:10px;">
      ${DMT.theme.button({compact:false})}
      <button class="btn-ghost" style="padding:8px 10px; font-size:12px;" title="Notifications">🔔<span style="background:#ec4899; padding:1px 6px; border-radius:999px; font-size:10px; margin-left:4px;">4</span></button>
      <div class="glass" style="display:flex; align-items:center; gap:8px; padding: 5px 12px 5px 5px; border-radius:999px;">
        <img src="${avatar}" style="width:28px; height:28px; border-radius:50%;" />
        <div>
          <div style="font-size:12px; font-weight:600; line-height:1.1">${name}</div>
          <div style="font-size:10px; color:rgba(255,255,255,.55); line-height:1.1">${role}</div>
        </div>
      </div>
    </div>
  </header>`;
};

// =======================================================================
//  Event Bus — cross-component reactivity
// =======================================================================
DMT.bus = (() => {
  const listeners = {};
  return {
    on(event, handler){ (listeners[event] = listeners[event] || []).push(handler); return () => DMT.bus.off(event, handler); },
    off(event, handler){ if (listeners[event]) listeners[event] = listeners[event].filter(h => h !== handler); },
    emit(event, payload){ (listeners[event]||[]).forEach(h => { try { h(payload); } catch(e){ console.error(e); } }); (listeners['*']||[]).forEach(h => h({event, payload})); }
  };
})();

// =======================================================================
//  Persistent Store — localStorage with in-memory mirror
// =======================================================================
DMT.store = (() => {
  const KEY = 'dmt_v1_state';
  const COLLECTIONS = ['abnormalities','kaizens','splList','fiveS','actionLog','rcaList','attendanceLog','kpiEntries','auditEntries','safetyLog'];
  const PREFIX = { abnormalities:'ABN', kaizens:'KZN', splList:'SPL', fiveS:'5S', actionLog:'ACT', rcaList:'RCA', auditEntries:'PCR' };

  // Snapshot original seed data so reset() works
  const SEED = {};
  COLLECTIONS.forEach(c => { SEED[c] = JSON.parse(JSON.stringify(DMT[c] || [])); });
  // attendanceLog / kpiEntries / auditEntries / safetyLog start empty
  ['attendanceLog','kpiEntries','auditEntries','safetyLog'].forEach(c => { if (!DMT[c]) DMT[c] = []; SEED[c] = []; });

  function load(){
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        COLLECTIONS.forEach(c => { if (Array.isArray(data[c])) DMT[c] = data[c]; });
      }
    } catch(e){ console.warn('store load failed', e); }
  }
  function persist(){
    try {
      const data = {};
      COLLECTIONS.forEach(c => { data[c] = DMT[c] || []; });
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch(e){ /* file:// or private mode — silently fall back to in-memory */ }
  }
  function nextId(collection){
    const p = PREFIX[collection] || 'X';
    const used = (DMT[collection]||[]).map(x => parseInt((x.id||'').split('-').pop(),10)).filter(n => !isNaN(n));
    const next = (used.length ? Math.max(...used) : 1000) + 1;
    return `${p}-${next}`;
  }

  load();

  return {
    get(c){ return DMT[c] || []; },
    find(c, id){ return (DMT[c]||[]).find(x => x.id === id); },
    add(c, item){
      DMT[c] = DMT[c] || [];
      if (!item.id) item.id = nextId(c);
      DMT[c].unshift(item);
      persist();
      DMT.bus.emit(c+':changed', { type:'add', item });
      return item;
    },
    update(c, id, patch){
      const arr = DMT[c]||[];
      const idx = arr.findIndex(x => x.id === id);
      if (idx >= 0){
        Object.assign(arr[idx], patch);
        persist();
        DMT.bus.emit(c+':changed', { type:'update', item: arr[idx] });
        return arr[idx];
      }
    },
    remove(c, id){
      DMT[c] = (DMT[c]||[]).filter(x => x.id !== id);
      persist();
      DMT.bus.emit(c+':changed', { type:'remove', id });
    },
    reset(){
      COLLECTIONS.forEach(c => { DMT[c] = JSON.parse(JSON.stringify(SEED[c])); });
      persist();
      COLLECTIONS.forEach(c => DMT.bus.emit(c+':changed', { type:'reset' }));
    },
    persist
  };
})();

// =======================================================================
//  Modal helper — generic open/close, save handler, confirm dialog
// =======================================================================
DMT.modal = {
  open({ title, body, save, saveLabel='Save', cancel='Cancel', maxWidth=520 }){
    const w = document.createElement('div');
    w.className = 'modal-bg';
    w.innerHTML = `
      <div class="modal-card" style="max-width:${maxWidth}px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-weight:700; font-size:18px;">${title}</h3>
          <button class="btn-ghost" data-close style="padding:4px 10px; font-size:18px;">×</button>
        </div>
        <div data-body>${typeof body === 'function' ? body() : body}</div>
        <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:18px;">
          ${cancel ? `<button class="btn-ghost" data-close>${cancel}</button>` : ''}
          ${save ? `<button class="btn-primary" data-save>${saveLabel}</button>` : ''}
        </div>
      </div>`;
    document.body.appendChild(w);
    const close = () => w.remove();
    w.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
    if (save) {
      const onSave = () => {
        const data = {};
        w.querySelectorAll('[name]').forEach(el => {
          if (el.type === 'checkbox') data[el.name] = el.checked;
          else if (el.type === 'file') data[el.name] = el.files && el.files[0] ? el.files[0].name : '';
          else data[el.name] = el.value;
        });
        const result = save(data, w);
        if (result !== false) close();
      };
      w.querySelector('[data-save]').onclick = onSave;
      w.addEventListener('keydown', e => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) onSave();
        if (e.key === 'Escape') close();
      });
    }
    w.onclick = e => { if (e.target === w) close(); };
    setTimeout(() => { const f = w.querySelector('input,textarea,select'); if (f) f.focus(); }, 50);
    return { close, root: w };
  },
  confirm({ title='Confirm', message, onYes, yesLabel='Confirm', danger=false }){
    return DMT.modal.open({
      title, body: `<p style="font-size:14px; color:rgba(255,255,255,.85); line-height:1.55;">${message}</p>`,
      saveLabel: yesLabel,
      save: () => { onYes && onYes(); }
    });
  },
  detail({ title, item, fields, actions }){
    const body = fields.map(([k,v,html]) => html
      ? `<div style="margin-bottom:10px;"><div style="font-size:11px; color:rgba(255,255,255,.55); text-transform:uppercase; letter-spacing:.05em; margin-bottom:3px;">${k}</div><div>${v}</div></div>`
      : `<div style="margin-bottom:10px;"><div style="font-size:11px; color:rgba(255,255,255,.55); text-transform:uppercase; letter-spacing:.05em; margin-bottom:3px;">${k}</div><div style="font-size:14px;">${v||'—'}</div></div>`
    ).join('');
    const w = document.createElement('div');
    w.className = 'modal-bg';
    w.innerHTML = `<div class="modal-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="font-weight:700; font-size:18px;">${title}</h3>
        <button class="btn-ghost" data-close style="padding:4px 10px; font-size:18px;">×</button>
      </div>
      ${body}
      ${(actions||[]).length ? `<div style="display:flex; gap:8px; justify-content:flex-end; margin-top:18px; flex-wrap:wrap;">${(actions||[]).map((a,i)=>`<button class="${a.primary?'btn-primary':'btn-ghost'}" data-action="${i}">${a.label}</button>`).join('')}</div>` : ''}
    </div>`;
    document.body.appendChild(w);
    const close = () => w.remove();
    w.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
    w.querySelectorAll('[data-action]').forEach((b,i) => b.onclick = () => { const a = actions[i]; const r = a.handler && a.handler(item); if (r !== false) close(); });
    w.onclick = e => { if (e.target === w) close(); };
    return { close, root: w };
  }
};

// =======================================================================
//  Form templates — return HTML string with proper name= attributes
// =======================================================================
DMT.formField = (label, html, hint='') =>
  `<label class="label">${label}</label>${html}${hint?`<div style="font-size:11px; color:rgba(255,255,255,.45); margin: -2px 0 8px 2px;">${hint}</div>`:'<div style="height:8px;"></div>'}`;

DMT.forms = {
  abnormality(p={}){
    const compoundOpts = DMT.compounds.map(c=>`<option ${p.compound===c?'selected':''}>${c}</option>`).join('');
    const typeOpts = DMT.abnormalityTypes.map(t=>`<option ${p.type===t?'selected':''}>${t}</option>`).join('');
    return `
      ${DMT.formField('Type', `<select class="select" name="type">${typeOpts}</select>`)}
      ${DMT.formField('Compound', `<select class="select" name="compound">${compoundOpts}</select>`)}
      ${DMT.formField('Plant', `<input class="input" name="plant" value="${p.plant||'Solvent'}" placeholder="Plant name" />`)}
      ${DMT.formField('Area', `<input class="input" name="area" value="${p.area||'Bagging'}" placeholder="Area" />`)}
      ${DMT.formField('Description', `<textarea class="input" name="desc" rows="3" placeholder="What happened?" required>${p.desc||''}</textarea>`)}
      ${DMT.formField('Responsibility', `<input class="input" name="resp" value="${p.resp||''}" placeholder="Owner name (Emp ID)"/>`)}
      ${DMT.formField('Planned Closure Date', `<input class="input" type="date" name="plannedDate" value="${p.plannedDate||new Date(Date.now()+3*86400000).toISOString().slice(0,10)}"/>`)}
      ${DMT.formField('Photo Evidence', `<input class="input" type="file" name="photo" accept="image/*"/>`)}
    `;
  },
  kaizen(p={}){
    const compoundOpts = DMT.compounds.map(c=>`<option ${p.compound===c?'selected':''}>${c}</option>`).join('');
    return `
      ${DMT.formField('Compound', `<select class="select" name="compound">${compoundOpts}</select>`)}
      ${DMT.formField('Plant', `<input class="input" name="plant" value="${p.plant||'Feed Plant'}"/>`)}
      ${DMT.formField('Area', `<input class="input" name="area" value="${p.area||''}"/>`)}
      ${DMT.formField('Problem statement', `<textarea class="input" name="problem" rows="2" required>${p.problem||''}</textarea>`)}
      ${DMT.formField('Action taken', `<textarea class="input" name="action" rows="3" required>${p.action||''}</textarea>`)}
      ${DMT.formField('Financial benefit', `<input class="input" name="benefit" value="${p.benefit||''}" placeholder="₹ amount or unit savings"/>`)}
      ${DMT.formField('Before / After photos', `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"><input class="input" type="file" name="before" accept="image/*"/><input class="input" type="file" name="after" accept="image/*"/></div>`)}
    `;
  },
  spl(p={}){
    return `
      ${DMT.formField('Plant', `<input class="input" name="plant" value="${p.plant||'Solvent'}"/>`)}
      ${DMT.formField('What is the issue', `<input class="input" name="what" value="${p.what||''}" required/>`)}
      ${DMT.formField('Why is it an issue', `<textarea class="input" name="why" rows="2" required>${p.why||''}</textarea>`)}
      ${DMT.formField('How to solve (steps)', `<textarea class="input" name="how" rows="4" required>${p.how||''}</textarea>`)}
      ${DMT.formField('Right vs Wrong reference', `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"><input class="input" type="file" name="right" accept="image/*"/><input class="input" type="file" name="wrong" accept="image/*"/></div>`)}
    `;
  },
  fiveS(p={}){
    const classOpts = ['1S (Sort)','2S (Set in Order)','3S (Shine)','4S (Standardize)','5S (Sustain)'].map(c=>`<option ${p.classification===c?'selected':''}>${c}</option>`).join('');
    return `
      ${DMT.formField('Plant', `<input class="input" name="plant" value="${p.plant||'Solvent'}"/>`)}
      ${DMT.formField('Area', `<input class="input" name="area" value="${p.area||'Bagging'}"/>`)}
      ${DMT.formField('Classification', `<select class="select" name="classification">${classOpts}</select>`)}
      ${DMT.formField('Description', `<textarea class="input" name="desc" rows="2" required>${p.desc||''}</textarea>`)}
      ${DMT.formField('Before / After', `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"><input class="input" type="file" name="before" accept="image/*"/><input class="input" type="file" name="after" accept="image/*"/></div>`)}
    `;
  },
  action(p={}){
    const fnOpts = DMT.crossFunctions.map(f=>`<option ${p.fn===f.fn?'selected':''}>${f.fn}</option>`).join('');
    return `
      ${DMT.formField('Problem', `<textarea class="input" name="problem" rows="2" required>${p.problem||''}</textarea>`)}
      ${DMT.formField('Action proposed', `<textarea class="input" name="action" rows="2" required>${p.action||''}</textarea>`)}
      ${DMT.formField('Function', `<select class="select" name="fn">${fnOpts}</select>`)}
      ${DMT.formField('Responsibility', `<input class="input" name="resp" value="${p.resp||''}" placeholder="Owner name"/>`)}
      ${DMT.formField('Start date', `<input class="input" type="date" name="start" value="${p.start||new Date().toISOString().slice(0,10)}"/>`)}
    `;
  },
  rca(p={}){
    return `
      ${DMT.formField('Problem description', `<textarea class="input" name="problem" rows="2" required>${p.problem||''}</textarea>`)}
      ${DMT.formField('Immediate action taken', `<input class="input" name="immediate" value="${p.immediate||''}"/>`)}
      <div style="font-size:12px; color:rgba(255,255,255,.55); margin: 6px 0 4px;">5-Whys</div>
      ${[0,1,2,3,4].map(i => `<input class="input" name="why${i+1}" placeholder="Why ${i+1}..." value="${(p.whys&&p.whys[i])||''}" style="margin-bottom:6px;"/>`).join('')}
      ${DMT.formField('Root cause', `<textarea class="input" name="root" rows="2" required>${p.root||''}</textarea>`)}
      ${DMT.formField('CAPA steps', `<textarea class="input" name="capa" rows="3" required>${(p.capa||[]).join('\n')}</textarea>`)}
      ${DMT.formField('Category', `<input class="input" name="category" value="${p.category||'PM Checklist Updated'}"/>`)}
      ${DMT.formField('SAP notification #', `<input class="input" name="sapNotif" value="${p.sapNotif||''}" placeholder="e.g. SAP-778211"/>`)}
    `;
  },
  attendance(p={}){
    return `
      ${DMT.formField('Status', `<select class="select" name="status">
        <option value="P" ${p.status==='P'?'selected':''}>Present</option>
        <option value="A" ${p.status==='A'?'selected':''}>Absent</option>
        <option value="L" ${p.status==='L'?'selected':''}>Leave</option>
        <option value="S" ${p.status==='S'?'selected':''}>Sunday/Weekly Off</option>
      </select>`)}
      ${DMT.formField('Note (optional)', `<input class="input" name="note" value="${p.note||''}" placeholder="Reason for leave / alternate" />`)}
    `;
  },
  safety(p={}){
    return `
      ${DMT.formField('Safety code', `<select class="select" name="code">
        <option value="0">Code 0 — Zero accidents</option>
        <option value="1">Code 1 — Near miss / minor</option>
        <option value="2">Code 2 — Major accident</option>
      </select>`)}
      ${DMT.formField('Description (mandatory for codes 1 & 2)', `<textarea class="input" name="desc" rows="3"></textarea>`)}
      ${DMT.formField('Photo evidence', `<input class="input" type="file" name="photo" accept="image/*"/>`)}
    `;
  },
  kpiEntry(kpiName, v){
    const last = v.series[v.series.length-1].value;
    const ok = last >= v.target * 0.95;
    const downtimeOpts = [...DMT.plannedDowntime, ...DMT.unplannedDowntime].map(d=>`<option>${d}</option>`).join('');
    return `
      ${DMT.formField(kpiName, `<input class="input" name="value" value="${last}" type="number" step="0.1" autofocus/>`)}
      <div style="font-size:11px; color:rgba(255,255,255,.6); margin-bottom:8px;">Target ${v.target} · Baseline ${v.base} · Last 7-day avg ${(v.series.slice(-7).reduce((a,b)=>a+b.value,0)/7).toFixed(1)}</div>
      ${DMT.formField('Downtime reason (if below target)', `<select class="select" name="reason"><option value="">— None —</option>${downtimeOpts}</select>`)}
      ${DMT.formField('Note', `<textarea class="input" name="note" rows="2" placeholder="Comments"></textarea>`)}
    `;
  },
  pcr(p={}){
    const compoundOpts = DMT.compounds.map(c=>`<option>${c}</option>`).join('');
    const sysOpts = DMT.systemsAudit.map(s=>`<option>${s.sys}</option>`).join('');
    return `
      ${DMT.formField('Compound', `<select class="select" name="compound">${compoundOpts}</select>`)}
      ${DMT.formField('Plant', `<input class="input" name="plant" value="Solvent"/>`)}
      ${DMT.formField('System being audited', `<select class="select" name="system">${sysOpts}</select>`)}
      ${DMT.formField('Score (0-100)', `<input class="input" type="number" name="score" min="0" max="100" value="80"/>`)}
      ${DMT.formField('Finding', `<textarea class="input" name="finding" rows="2" required></textarea>`)}
      ${DMT.formField('CAPA', `<textarea class="input" name="capa" rows="2" required></textarea>`)}
      ${DMT.formField('Owner', `<input class="input" name="owner" value="${p.owner||''}"/>`)}
      ${DMT.formField('Due date', `<input class="input" type="date" name="due" value="${p.due||new Date(Date.now()+14*86400000).toISOString().slice(0,10)}"/>`)}
    `;
  }
};

// =======================================================================
//  CRUD action wiring helpers — used by every persona view
// =======================================================================
DMT.actions = {
  // Open a creation modal for a known entity
  create(entity, onAfter){
    const cfg = {
      abnormality: { title:'⚠️ Log abnormality', form:DMT.forms.abnormality, collection:'abnormalities',
        toRecord: d => ({ type:d.type, compound:d.compound, plant:d.plant, area:d.area, desc:d.desc,
          reportedBy:'Current User', resp:d.resp, plannedDate:d.plannedDate, date: new Date().toISOString().slice(0,10),
          steps: [], status:'Open', completion:0, photo:d.photo }) },
      kaizen: { title:'💡 Record Kaizen', form:DMT.forms.kaizen, collection:'kaizens',
        toRecord: d => ({ compound:d.compound, plant:d.plant, area:d.area, problem:d.problem, action:d.action,
          benefit:d.benefit, by:'Current User', team:[], date:new Date().toISOString().slice(0,10),
          completion:10, status:'Open' }) },
      spl: { title:'📘 New Single Point Lesson', form:DMT.forms.spl, collection:'splList',
        toRecord: d => ({ compound:'Tolagaon', plant:d.plant, what:d.what, why:d.why, how:d.how,
          by:'Current User', date:new Date().toISOString().slice(0,10), completion:20, status:'Open' }) },
      fiveS: { title:'🧹 New 5-S Project', form:DMT.forms.fiveS, collection:'fiveS',
        toRecord: d => ({ compound:'Tolagaon', plant:d.plant, area:d.area, classification:d.classification,
          desc:d.desc, completion:10, status:'Open', date:new Date().toISOString().slice(0,10) }) },
      action: { title:'📝 Add Action Point', form:DMT.forms.action, collection:'actionLog',
        toRecord: d => ({ dmt:'Tolagaon-Solvent', date:new Date().toISOString().slice(0,10), problem:d.problem,
          action:d.action, resp:d.resp, fn:d.fn, start:d.start, completion:0, status:'Open' }) },
      rca: { title:'🔍 Start RCA', form:DMT.forms.rca, collection:'rcaList',
        toRecord: d => ({ date:new Date().toISOString().slice(0,10), owner:'Plant Head', lead:'Current User',
          problem:d.problem, immediate:d.immediate,
          whys:[d.why1,d.why2,d.why3,d.why4,d.why5].filter(Boolean).map((v,i)=>`Why ${i+1}: ${v}`),
          root:d.root, capa:(d.capa||'').split('\n').filter(Boolean), category:d.category,
          sapNotif:d.sapNotif, completion:30, status:'In Progress' }) },
      pcr: { title:'🧾 Conduct PCR', form:DMT.forms.pcr, collection:'auditEntries',
        toRecord: d => ({ date:new Date().toISOString().slice(0,10), compound:d.compound, plant:d.plant,
          system:d.system, score:+d.score, finding:d.finding, capa:d.capa, owner:d.owner, due:d.due,
          status: +d.score >= 80 ? 'Closed' : +d.score >= 65 ? 'In Progress' : 'Open' }) }
    };
    const c = cfg[entity];
    if (!c) return;
    DMT.modal.open({
      title: c.title,
      body: c.form(),
      save: (data) => {
        const rec = c.toRecord(data);
        DMT.store.add(c.collection, rec);
        DMT.helper.notify(c.title.replace(/^[^A-Za-z]+/,'') + ' saved');
        onAfter && onAfter(rec);
      }
    });
  },
  // Approve / suggest changes / reject any record
  approve(collection, id, onAfter){
    DMT.store.update(collection, id, { status:'Closed', completion:100, approvedBy:'Plant Head', approvedAt:new Date().toISOString() });
    DMT.helper.notify('Approved ✓');
    onAfter && onAfter();
  },
  suggestChanges(collection, id, onAfter){
    DMT.modal.open({
      title:'↻ Suggest changes',
      body: DMT.formField('Reviewer notes', '<textarea class="input" name="note" rows="3" placeholder="What needs to change?"></textarea>'),
      save: (d) => {
        DMT.store.update(collection, id, { status:'Changes Suggested', reviewerNote:d.note });
        DMT.helper.notify('Sent back with notes');
        onAfter && onAfter();
      }
    });
  },
  reject(collection, id, onAfter){
    DMT.modal.confirm({
      title:'Reject this record?',
      message:'This will mark the record as Rejected. The originator will be notified.',
      yesLabel:'Reject',
      onYes: () => {
        DMT.store.update(collection, id, { status:'Rejected' });
        DMT.helper.notify('Rejected');
        onAfter && onAfter();
      }
    });
  },
  // Update progress with a slider
  updateProgress(collection, id, onAfter){
    const item = DMT.store.find(collection, id);
    DMT.modal.open({
      title:'Update progress',
      body: `
        ${DMT.formField('Completion %', `<input class="input" type="range" name="completion" min="0" max="100" value="${item.completion||0}" oninput="this.nextElementSibling.textContent=this.value+'%'"/>
        <div style="text-align:center; font-weight:700; margin-top:6px;">${item.completion||0}%</div>`)}
        ${DMT.formField('Status', `<select class="select" name="status">
          <option ${item.status==='Open'?'selected':''}>Open</option>
          <option ${item.status==='In Progress'?'selected':''}>In Progress</option>
          <option ${item.status==='Closed'?'selected':''}>Closed</option>
        </select>`)}
        ${DMT.formField('Note', `<textarea class="input" name="note" rows="2" placeholder="Progress note..."></textarea>`)}
      `,
      save: (d) => {
        DMT.store.update(collection, id, { completion:+d.completion, status:d.status });
        DMT.helper.notify('Progress updated');
        onAfter && onAfter();
      }
    });
  },
  delete(collection, id, onAfter){
    DMT.modal.confirm({
      title:'Delete record?',
      message:`This will permanently remove ${id} from the system.`,
      yesLabel:'Delete',
      onYes: () => {
        DMT.store.remove(collection, id);
        DMT.helper.notify('Deleted');
        onAfter && onAfter();
      }
    });
  },
  view(collection, id){
    const it = DMT.store.find(collection, id);
    if (!it) return;
    const fields = [
      ['ID', it.id],
      ['Status', DMT.helper.statusTag(it.status), true],
      ['Description', it.desc || it.problem || it.what || '—'],
      ['Plant / Area', [it.plant, it.area].filter(Boolean).join(' · ')||'—'],
      ['Owner', it.resp || it.lead || it.by || '—'],
      ['Date', it.date || '—'],
      ['Completion', `<div style="display:flex; align-items:center; gap:10px;"><div class="bar-wrap" style="height:8px; flex:1;"><div class="bar-fill" style="width:${it.completion||0}%"></div></div><span>${it.completion||0}%</span></div>`, true]
    ];
    if (it.benefit) fields.push(['Benefit', '💰 '+it.benefit]);
    if (it.action)  fields.push(['Action', it.action]);
    if (it.root)    fields.push(['Root cause', it.root]);
    if (it.whys)    fields.push(['5-Whys', it.whys.join('<br>'), true]);
    if (it.capa && Array.isArray(it.capa)) fields.push(['CAPA', it.capa.map(s=>'• '+s).join('<br>'), true]);
    if (it.sapNotif) fields.push(['SAP Notif', it.sapNotif]);
    if (it.reviewerNote) fields.push(['Reviewer note', '<i style="color:#fde68a;">'+it.reviewerNote+'</i>', true]);
    DMT.modal.detail({
      title: `${it.id} · Detail`,
      item: it, fields,
      actions: [
        { label:'Update progress', handler:() => { DMT.actions.updateProgress(collection, id); } },
        { label:'Delete', handler:() => { DMT.actions.delete(collection, id); } },
        { label:'Close', primary:true, handler:() => true }
      ]
    });
  }
};

// =======================================================================
//  Filter chip helper — applies data-filter='key:value' on container
// =======================================================================
DMT.filterChips = function(container, items, predicates, render){
  function apply(){
    const active = Array.from(container.querySelectorAll('.chip-active')).map(c => c.dataset.filter).filter(Boolean);
    const filtered = active.length ? items.filter(it => active.every(f => {
      const fn = predicates[f];
      return fn ? fn(it) : true;
    })) : items;
    render(filtered);
  }
  container.querySelectorAll('[data-chip]').forEach(c => {
    c.classList.toggle('chip-active', c.dataset.chip === 'all');
    c.onclick = () => {
      // Single-select chip group
      container.querySelectorAll('[data-chip]').forEach(x => x.classList.remove('chip-active'));
      c.classList.add('chip-active');
      apply();
    };
  });
  apply();
};

// =======================================================================
//  Settings strip — for "Reset demo data" / "Export" actions
// =======================================================================
DMT.devReset = function(){
  if (confirm('Reset all DMT prototype data to seed values?')) {
    DMT.store.reset();
    location.reload();
  }
};
window.dmtReset = DMT.devReset;

// =======================================================================
//  Theme — dark/light toggle with localStorage persistence
// =======================================================================
DMT.theme = {
  KEY: 'dmt_theme',
  get(){
    try { return localStorage.getItem(this.KEY) || 'dark'; } catch(e){ return 'dark'; }
  },
  set(t){
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(this.KEY, t); } catch(e){}
    DMT.bus.emit('theme:changed', t);
  },
  toggle(){
    this.set(this.get() === 'dark' ? 'light' : 'dark');
  },
  init(){
    this.set(this.get());
  },
  button(opts){
    const cur = this.get();
    const icon = cur === 'dark' ? '☀️' : '🌙';
    const label = opts && opts.compact ? '' : (cur === 'dark' ? 'Light' : 'Dark');
    return `<button class="btn-ghost dmt-theme-btn" title="Toggle theme" style="padding:8px 12px; font-size:13px; display:inline-flex; align-items:center; gap:6px;">
      <span style="font-size:16px;">${icon}</span>${label?`<span>${label}</span>`:''}
    </button>`;
  }
};

// Apply theme as early as possible
DMT.theme.init();

// Auto-wire theme buttons whenever they appear in DOM
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('.dmt-theme-btn');
    if (btn) { DMT.theme.toggle(); }
  });
  DMT.bus.on('theme:changed', () => {
    // Re-render the icon/label of any visible theme buttons
    document.querySelectorAll('.dmt-theme-btn').forEach(b => {
      const cur = DMT.theme.get();
      const icon = cur === 'dark' ? '☀️' : '🌙';
      const label = cur === 'dark' ? 'Light' : 'Dark';
      b.innerHTML = `<span style="font-size:16px;">${icon}</span><span>${label}</span>`;
    });
  });
}

// =======================================================================
//  Light theme CSS — high-specificity overrides keyed off data-theme
// =======================================================================
DMT.css += `
  /* ============ LIGHT THEME ============ */

  /* Base */
  html[data-theme="light"] body {
    color: #1a1f3a;
    background:
      radial-gradient(1100px 700px at -10% 0%, rgba(99,102,241,.10), transparent 55%),
      radial-gradient(900px 700px at 110% 10%, rgba(236,72,153,.07), transparent 55%),
      radial-gradient(900px 600px at 50% 110%, rgba(14,165,233,.10), transparent 55%),
      linear-gradient(140deg, #f6f8ff 0%, #eef1fb 55%, #f8f9fc 100%);
  }

  /* Catch every white-text inline style variant */
  html[data-theme="light"] [style*="color:#fff"],
  html[data-theme="light"] [style*="color: #fff"],
  html[data-theme="light"] [style*="color:#FFF"],
  html[data-theme="light"] [style*="color: #FFF"],
  html[data-theme="light"] [style*="color:#ffffff"],
  html[data-theme="light"] [style*="color: #ffffff"],
  html[data-theme="light"] [style*="color:white"],
  html[data-theme="light"] [style*="color: white"],
  html[data-theme="light"] [style*="color:rgba(255,255,255"],
  html[data-theme="light"] [style*="color: rgba(255,255,255"],
  html[data-theme="light"] [style*="color:rgba(255, 255, 255"],
  html[data-theme="light"] [style*="color: rgba(255, 255, 255"] {
    color: #1a1f3a !important;
  }

  /* "sub" / muted text — keep them readable but muted */
  html[data-theme="light"] [style*="color:rgba(255,255,255,.4"],
  html[data-theme="light"] [style*="color:rgba(255,255,255,.5"],
  html[data-theme="light"] [style*="color:rgba(255,255,255,.55"],
  html[data-theme="light"] [style*="color:rgba(255,255,255,.6"],
  html[data-theme="light"] [style*="color:rgba(255,255,255,.65"],
  html[data-theme="light"] [style*="color:rgba(255,255,255,.7"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.4"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.5"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.55"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.6"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.65"],
  html[data-theme="light"] [style*="color: rgba(255,255,255,.7"] {
    color: rgba(20,25,55,.62) !important;
  }

  /* Glass surfaces */
  html[data-theme="light"] .glass,
  html[data-theme="light"] .mcard,
  html[data-theme="light"] .mobile-card,
  html[data-theme="light"] .quick-tile,
  html[data-theme="light"] .tile {
    background: rgba(255,255,255,.82) !important;
    border: 1px solid rgba(60,60,90,.10) !important;
    backdrop-filter: blur(14px);
    box-shadow: 0 4px 14px -8px rgba(99,102,241,.18);
    color: #1a1f3a;
  }
  html[data-theme="light"] .glass-strong {
    background: #ffffff !important;
    border: 1px solid rgba(60,60,90,.12) !important;
    box-shadow: 0 8px 24px -12px rgba(99,102,241,.22);
    color: #1a1f3a;
  }
  html[data-theme="light"] .card-hover:hover {
    background: #ffffff !important;
    border-color: rgba(99,102,241,.30) !important;
  }

  /* Form fields */
  html[data-theme="light"] .input,
  html[data-theme="light"] .select,
  html[data-theme="light"] textarea.input {
    background: #fff !important;
    color: #1a1f3a !important;
    border: 1px solid rgba(60,60,90,.18) !important;
  }
  html[data-theme="light"] .input::placeholder { color: rgba(0,0,0,.42) !important; }
  html[data-theme="light"] option { background: #fff !important; color: #1a1f3a !important; }
  html[data-theme="light"] .label { color: rgba(0,0,0,.65) !important; }

  /* Buttons */
  html[data-theme="light"] .btn-ghost {
    background: rgba(99,102,241,.08) !important;
    border: 1px solid rgba(99,102,241,.22) !important;
    color: #312e81 !important;
  }
  html[data-theme="light"] .btn-ghost:hover { background: rgba(99,102,241,.16) !important; }
  html[data-theme="light"] .chip-btn {
    background: rgba(99,102,241,.08) !important;
    border: 1px solid rgba(99,102,241,.20) !important;
    color: #312e81 !important;
  }
  html[data-theme="light"] .chip-btn:hover { background: rgba(99,102,241,.16) !important; }
  html[data-theme="light"] .chip-active {
    background: linear-gradient(135deg,#6366f1,#a855f7) !important;
    color: #fff !important;
    border-color: transparent !important;
  }
  /* Primary button keeps gradient; ensure text stays white */
  html[data-theme="light"] .btn-primary { color: #fff !important; }

  /* Tables */
  html[data-theme="light"] table.nice th {
    color: rgba(0,0,0,.60) !important;
    border-bottom: 1px solid rgba(0,0,0,.10) !important;
  }
  html[data-theme="light"] table.nice td {
    border-bottom: 1px solid rgba(0,0,0,.06) !important;
    color: #1a1f3a !important;
  }
  html[data-theme="light"] table.nice tr:hover td { background: rgba(99,102,241,.04) !important; }

  /* Dividers and bars */
  html[data-theme="light"] .divider { background: rgba(0,0,0,.10) !important; }
  html[data-theme="light"] .bar-wrap { background: rgba(99,102,241,.10) !important; }

  /* Modal */
  html[data-theme="light"] .modal-card {
    background: #fff !important;
    color: #1a1f3a !important;
    border: 1px solid rgba(0,0,0,.10) !important;
  }
  html[data-theme="light"] .modal-bg { background: rgba(15,17,41,.32) !important; }

  /* Bottom nav (mobile) */
  html[data-theme="light"] .bottom-nav {
    background: rgba(255,255,255,.96) !important;
    border-top: 1px solid rgba(0,0,0,.08) !important;
    box-shadow: 0 -2px 12px -6px rgba(0,0,0,.08);
  }
  html[data-theme="light"] .bottom-nav button { color: rgba(0,0,0,.50) !important; }
  html[data-theme="light"] .bottom-nav button.active { color: #6366f1 !important; }

  /* Status bar (mobile time/battery row) */
  html[data-theme="light"] .status-bar { color: rgba(0,0,0,.78) !important; }

  /* Mobile phone frame — flip dark gradient to light */
  html[data-theme="light"] .phone-frame {
    background:
      radial-gradient(900px 600px at -10% 0%, rgba(99,102,241,.10), transparent 55%),
      radial-gradient(700px 500px at 110% 10%, rgba(236,72,153,.08), transparent 55%),
      radial-gradient(700px 500px at 50% 110%, rgba(14,165,233,.10), transparent 55%),
      linear-gradient(140deg, #f6f8ff 0%, #eef1fb 55%, #f8f9fc 100%) !important;
  }

  /* Tags — better contrast on light */
  html[data-theme="light"] .tag-blue   { background: rgba(59,130,246,.15) !important; color: #1d4ed8 !important; border-color: rgba(59,130,246,.30) !important; }
  html[data-theme="light"] .tag-green  { background: rgba(16,185,129,.15) !important; color: #047857 !important; border-color: rgba(16,185,129,.30) !important; }
  html[data-theme="light"] .tag-amber  { background: rgba(245,158,11,.18) !important; color: #b45309 !important; border-color: rgba(245,158,11,.35) !important; }
  html[data-theme="light"] .tag-red    { background: rgba(239,68,68,.15) !important; color: #b91c1c !important; border-color: rgba(239,68,68,.30) !important; }
  html[data-theme="light"] .tag-purple { background: rgba(168,85,247,.15) !important; color: #6b21a8 !important; border-color: rgba(168,85,247,.30) !important; }

  /* Inline "translucent white" backgrounds — flip to subtle light surface */
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.04)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.04)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.05)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.05)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.06)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.06)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.07)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.07)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.08)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.08)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,0.1)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.1)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.12)"],
  html[data-theme="light"] [style*="background:rgba(255,255,255,.15)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.04)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.05)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.06)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.07)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.08)"],
  html[data-theme="light"] [style*="background: rgba(255,255,255,.1)"] {
    background-color: rgba(99,102,241,.06) !important;
    background-image: none !important;
    border-color: rgba(60,60,90,.10) !important;
  }

  /* Inline "translucent black" overlays — keep but lighten */
  html[data-theme="light"] [style*="background:rgba(0,0,0,.2)"],
  html[data-theme="light"] [style*="background: rgba(0,0,0,.2)"],
  html[data-theme="light"] [style*="background:rgba(0,0,0,.25)"],
  html[data-theme="light"] [style*="background:rgba(0,0,0,.3)"] {
    background-color: rgba(99,102,241,.06) !important;
  }

  /* Toast keeps its own gradient bg + white text */
  html[data-theme="light"] .toast { color: #fff !important; }

  /* Hero gradient text remains as gradient — but make sure non-gradient hero text is dark */
  html[data-theme="light"] h1, html[data-theme="light"] h2, html[data-theme="light"] h3,
  html[data-theme="light"] .title-h1 { color: #1a1f3a; }

    /* ===== Vibrant tailwind-like text colors → darken for light bg ===== */
  html[data-theme="light"] [style*="color:#6ee7b7"],
  html[data-theme="light"] [style*="color: #6ee7b7"] { color: #047857 !important; }
  html[data-theme="light"] [style*="color:#c4b5fd"],
  html[data-theme="light"] [style*="color: #c4b5fd"] { color: #6b21a8 !important; }
  html[data-theme="light"] [style*="color:#fbbf24"],
  html[data-theme="light"] [style*="color: #fbbf24"] { color: #b45309 !important; }
  html[data-theme="light"] [style*="color:#fca5a5"],
  html[data-theme="light"] [style*="color: #fca5a5"] { color: #b91c1c !important; }
  html[data-theme="light"] [style*="color:#93c5fd"],
  html[data-theme="light"] [style*="color: #93c5fd"] { color: #1d4ed8 !important; }
  html[data-theme="light"] [style*="color:#fde68a"],
  html[data-theme="light"] [style*="color: #fde68a"] { color: #92400e !important; }
  html[data-theme="light"] [style*="color:#c084fc"],
  html[data-theme="light"] [style*="color: #c084fc"] { color: #6b21a8 !important; }
  html[data-theme="light"] [style*="color:#34d399"],
  html[data-theme="light"] [style*="color: #34d399"] { color: #047857 !important; }
  html[data-theme="light"] [style*="color:#a78bfa"],
  html[data-theme="light"] [style*="color: #a78bfa"] { color: #5b21b6 !important; }

  html[data-theme="light"] .pitch-link {
    background: rgba(251,191,36,.14) !important;
    border-color: rgba(251,191,36,.40) !important;
    color: #92400e !important;
  }
`;
