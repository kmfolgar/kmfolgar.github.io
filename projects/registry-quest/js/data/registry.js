/* Fictional registry dataset for the analysis stage (Willowmere residents aged 0–19, 2021–2025).
 * The player's three cases are included in these totals (I, IV and VI). */
const REGISTRY = {
  years: [2021, 2022, 2023, 2024, 2025],
  population: 50000, // average resident population aged 0–19
  byGroup: { I: 13, II: 6, III: 10, IV: 3, V: 1, VI: 2, VII: 1, VIII: 3, IX: 3, X: 2, XI: 3, XII: 0 },
  byYear: { 2021: 8, 2022: 11, 2023: 9, 2024: 7, 2025: 12 }
};
REGISTRY.total = Object.values(REGISTRY.byGroup).reduce((a, b) => a + b, 0); // 47
REGISTRY.rate = REGISTRY.total / (REGISTRY.population * REGISTRY.years.length) * 1e6; // 188

/* Director's questions at Town Hall. Labels: director.<id>.options.<value> */
const DIRECTOR_QS = [
  { id: 'q1', options: ['47', '3', '12', '188'], answer: '47' },
  { id: 'q2', options: ['I', 'III', 'II', 'VIII'], answer: 'I' },
  { id: 'q3', options: ['rate', 'count2025', 'percent', 'nopy'], answer: 'rate' },
  { id: 'q4', options: ['monitor', 'outbreak', 'useless', 'delete'], answer: 'monitor' }
];

/* Kevin's (IARC) data-sharing questions for IICC-4. Labels: kevin.<id>.options.<value> */
const SHARE_QS = [
  { id: 'q1', options: ['approve', 'now', 'mine', 'nothing'], answer: 'approve' },
  { id: 'q2', options: ['pop', 'beds', 'country', 'staff'], answer: 'pop' },
  { id: 'q3', options: ['verify', 'delete', 'ignore', 'guess'], answer: 'verify' }
];
