/* Language-neutral case data: answer keys and option values.
 * All text (labels, documents, explanations) lives in lang/<code>/cases.js.
 * Option values are either codes (labelled via the `codes` dict) or keys under `opt.<questionId>`. */
const CASES = {
  // Case-finding leads, in the order shown. verdict: reportable | age | behavior | residence
  candidates: [
    { id: 'A', verdict: 'reportable' },
    { id: 'D', verdict: 'age' },
    { id: 'B', verdict: 'reportable' },
    { id: 'E', verdict: 'behavior' },
    { id: 'G', verdict: 'reportable' },
    { id: 'F', verdict: 'residence' },
    { id: 'C', verdict: 'reportable' }
  ],
  // Cases the player takes through the whole pipeline (G is handled by Rosa in the story).
  workCases: ['A', 'B', 'C'],

  cases: {
    /* Mateo R., 15 y: B-lymphoblastic leukemia, CNS1 */
    A: {
      dxDoc: 'A_bm',
      diagnosis: [
        { id: 'dx', options: ['ball', 'tall', 'aml', 'reactive'], answer: 'ball' },
        { id: 'basis', options: ['7', '5', '4', '2'], answer: '5' }
      ],
      records: { required: ['A_face', 'A_bm', 'A_csf'], distractors: ['A_derm', 'A_imm'] },
      abstraction: [
        { id: 'date', options: ['2025-02-03', '2025-02-05', '2025-02-06', '2025-02-10'], answer: '2025-02-05' },
        { id: 'age', options: ['14', '15', '16', '17'], answer: '15' },
        { id: 'sex', options: ['male', 'female', 'other', 'unknown'], answer: 'male' },
        { id: 'residence', options: ['willowmere', 'stonebridge', 'unknown'], answer: 'willowmere' },
        { id: 'site', options: ['blood', 'bonemarrow', 'lymphnode', 'spleen'], answer: 'bonemarrow' },
        { id: 'laterality', options: ['na', 'right', 'left', 'bilateral'], answer: 'na' }
      ],
      coding: [
        { id: 'topo', options: ['C42.0', 'C42.1', 'C42.2', 'C77.9'], answer: 'C42.1' },
        { id: 'morph', options: ['9811/3', '9837/3', '9861/3', '9823/3'], answer: '9811/3' },
        { id: 'iccc', options: ['Ia', 'Ib', 'Ie', 'IIb'], answer: 'Ia' },
        { id: 'tier1', options: ['cns_neg', 'cns_pos'], answer: 'cns_neg' },
        { id: 'tier2', options: ['CNS1', 'CNS2', 'CNS3'], answer: 'CNS1' }
      ]
    },

    /* Ava T., 3 y: Wilms tumor, right kidney, positive regional nodes -> Stage III, Localized */
    B: {
      dxDoc: 'B_path',
      diagnosis: [
        { id: 'dx', options: ['wilms', 'rcc', 'nb', 'rhabdoid'], answer: 'wilms' },
        { id: 'basis', options: ['2', '5', '6', '7'], answer: '7' }
      ],
      records: { required: ['B_face', 'B_ct', 'B_path'], distractors: ['B_ent', 'B_dent'] },
      abstraction: [
        { id: 'date', options: ['2025-05-02', '2025-05-05', '2025-05-09', '2025-05-13'], answer: '2025-05-09' },
        { id: 'age', options: ['2', '3', '4', '5'], answer: '3' },
        { id: 'sex', options: ['male', 'female', 'other', 'unknown'], answer: 'female' },
        { id: 'residence', options: ['willowmere', 'stonebridge', 'unknown'], answer: 'willowmere' },
        { id: 'site', options: ['kidney', 'adrenal', 'liver', 'retroperitoneum'], answer: 'kidney' },
        { id: 'laterality', options: ['na', 'right', 'left', 'bilateral'], answer: 'right' }
      ],
      coding: [
        { id: 'topo', options: ['C64.9', 'C65.9', 'C74.9', 'C48.0'], answer: 'C64.9' },
        { id: 'morph', options: ['8960/3', '8963/3', '8964/3', '8312/3'], answer: '8960/3' },
        { id: 'iccc', options: ['VIa', 'VIb', 'IVa', 'IXa'], answer: 'VIa' },
        { id: 'tier1', options: ['localized', 'metastatic'], answer: 'localized' },
        { id: 'tier2', options: ['I', 'II', 'III', 'IV'], answer: 'III' }
      ]
    },

    /* Noah K., 10 mo: neuroblastoma, left adrenal primary, liver + marrow <10% -> INRGSS MS */
    C: {
      dxDoc: 'C_liver',
      diagnosis: [
        { id: 'dx', options: ['nb', 'hb', 'wilms', 'gn'], answer: 'nb' },
        { id: 'basis', options: ['7', '6', '4', '2'], answer: '6' }
      ],
      records: { required: ['C_face', 'C_liver', 'C_staging'], distractors: ['C_well', 'C_hear'] },
      abstraction: [
        { id: 'date', options: ['2025-07-14', '2025-07-15', '2025-07-17', '2025-07-19'], answer: '2025-07-17' },
        { id: 'age', options: ['0', '1', '2', '10'], answer: '0' },
        { id: 'sex', options: ['male', 'female', 'other', 'unknown'], answer: 'male' },
        { id: 'residence', options: ['willowmere', 'stonebridge', 'unknown'], answer: 'willowmere' },
        { id: 'site', options: ['liver', 'adrenal', 'kidney', 'bonemarrow'], answer: 'adrenal' },
        { id: 'laterality', options: ['na', 'right', 'left', 'bilateral'], answer: 'left' }
      ],
      coding: [
        { id: 'topo', options: ['C22.0', 'C74.9', 'C48.0', 'C64.9'], answer: 'C74.9' },
        { id: 'morph', options: ['9500/3', '9490/3', '9490/0', '8970/3'], answer: '9500/3' },
        { id: 'iccc', options: ['IVa', 'IVb', 'VIIa', 'VIa'], answer: 'IVa' },
        { id: 'tier2', options: ['L1', 'L2', 'M', 'MS'], answer: 'MS' }
      ]
    }
  }
};
