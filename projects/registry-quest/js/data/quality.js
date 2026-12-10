/* Language-neutral data for the Data quality chapter. All records are fictional.
 * Text (labels, explanations) lives in lang/<code>/quality.js. */
const QUALITY = {
  /* Part A: edit checks. Every record uses the same answer list (checkOptions). */
  checkOptions: ['sexsite', 'dates', 'age', 'morphsite', 'none'],
  checks: [
    { id: 'r1', rec: { id: 'REC-0412', sex: 'male', dob: '2011-09-14', inc: '2024-05-02', age: '12', topo: 'C56.9', morph: '9071/3', basis: '7' }, answer: 'sexsite' },
    { id: 'r2', rec: { id: 'REC-0388', sex: 'female', dob: '2018-06-02', inc: '2017-11-20', age: '', topo: 'C71.6', morph: '9470/3', basis: '7' }, answer: 'dates' },
    { id: 'r3', rec: { id: 'REC-0451', sex: 'male', dob: '2007-02-11', inc: '2024-08-19', age: '17', topo: 'C69.2', morph: '9510/3', basis: '7' }, answer: 'age' },
    { id: 'r4', rec: { id: 'REC-0473', sex: 'male', dob: '2020-03-30', inc: '2025-04-07', age: '5', topo: 'C64.9', morph: '8960/3', basis: '7' }, answer: 'none' },
    { id: 'r5', rec: { id: 'REC-0467', sex: 'female', dob: '2022-10-05', inc: '2025-01-14', age: '2', topo: 'C64.9', morph: '8970/3', basis: '7' }, answer: 'morphsite' }
  ],

  /* Part B: possible duplicates (pairs of records). */
  dupOptions: ['merge', 'different', 'twoprimaries', 'delete'],
  dups: [
    {
      id: 'd1', answer: 'merge',
      a: { name: 'Liam Okonkwo', sex: 'male', dob: '2015-04-03', address: '8 Elm Street, Willowmere', inc: '2024-03-10', topo: 'C42.1', morph: '9811/3', source: 'hemepath' },
      b: { name: 'Liam Okonkow', sex: 'male', dob: '2015-03-04', address: '8 Elm St, Willowmere', inc: '2024-03-12', topo: 'C42.1', morph: '9811/3', source: 'discharge' }
    },
    {
      id: 'd2', answer: 'twoprimaries',
      a: { name: 'Maya Lindqvist', sex: 'female', dob: '2015-01-22', address: '14 Brook Lane, Willowmere', inc: '2016-02-09', topo: 'C69.2', morph: '9510/3', source: 'oncology' },
      b: { name: 'Maya Lindqvist', sex: 'female', dob: '2015-01-22', address: '14 Brook Lane, Willowmere', inc: '2025-06-30', topo: 'C40.2', morph: '9180/3', source: 'path' }
    }
  ],

  /* Part C: registry-level quality indicators, Willowmere vs. neighboring Stonebridge (2021–2025, ages 0–19). */
  indicators: {
    willowmere: { cases: 47, pop: 50000, mv: 44, dco: 1, sources: 2.6 },
    stonebridge: { cases: 20, pop: 40000, mv: 12, dco: 4, sources: 1.2 }
  },
  years: 5,
  qi: [
    { id: 'q1', options: ['mv', 'dco', 'mi', 'sources'], answer: 'mv' },
    { id: 'q2', options: ['missed', 'good', 'deadly', 'nothing'], answer: 'missed' },
    { id: 'q3', options: ['under', 'healthier', 'over', 'chance'], answer: 'under' },
    { id: 'q4', options: ['sources', 'deletedco', 'deathonly', 'fewer'], answer: 'sources' }
  ]
};
