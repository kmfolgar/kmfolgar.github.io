/* English text for the Data quality chapter. All records are fictional. */
I18N.register('en', {
  quality: {
    intro: [
      'Before we analyze anything, we check the data. Even careful registrars make typos, and the same child can be registered twice.',
      'Registry data quality has four dimensions: comparability, validity, completeness and timeliness. Today we will practice the first three.',
      "First, the edit checks. The software flagged some records. Let's see what's wrong, if anything."
    ],
    fields: {
      id: 'Record', sex: 'Sex', dob: 'Date of birth', inc: 'Incidence date', age: 'Age at diagnosis',
      topo: 'Topography', morph: 'Morphology', basis: 'Basis of diagnosis', name: 'Name', address: 'Address', source: 'Source'
    },

    a: {
      title: 'Edit checks · record {n} of {total}',
      question: 'What is the problem with this record?',
      options: {
        sexsite: 'Sex and site do not match',
        dates: 'Dates are in an impossible order',
        age: 'Very unusual age for this tumor',
        morphsite: 'Morphology does not fit the site',
        none: 'No problem: the record is consistent'
      },
      explain: {
        r1: 'The ovary (C56.9) in a male record is impossible. Either sex or topography was entered wrongly; perhaps the tumor is testicular (C62.9). Never guess: go back to the source documents and correct the record.',
        r2: 'The incidence date (2017-11-20) is before the date of birth (2018-06-02), which is impossible. Probably a typo in one of the years. The age is blank because it cannot be calculated. Check the source and fix the date.',
        r3: 'Retinoblastoma almost always occurs in young children, usually before age 5. At 17 it is so unusual that the edit check flags it. A flag is not proof of an error: verify the pathology report, then correct the record or confirm it as a rare true case.',
        r4: 'Everything is consistent: a 5-year-old boy, Wilms tumor (8960/3) in the kidney (C64.9), dates in the right order and age matching the dates. Not every record is wrong. Changing correct data is also an error.',
        r5: 'Hepatoblastoma (8970/3) is a liver tumor, so it does not belong in the kidney (C64.9). Either the morphology should be a kidney tumor (such as 8960/3) or the site should be liver (C22.0). Check the pathology report.'
      }
    },

    b: {
      intro: "Next: possible duplicates. Records come from several sources, so the same child can be registered twice. But be careful: one child can also have two different cancers.",
      title: 'Possible duplicate · pair {n} of {total}',
      rec: 'Record {n}',
      question: 'What should you do with these two records?',
      options: {
        merge: 'Same child, same tumor: merge into one case',
        different: 'Two different children: keep both',
        twoprimaries: 'Same child, two different cancers: keep both tumors, linked to one person',
        delete: 'Delete both until someone complains'
      },
      source: { hemepath: 'Hematopathology report', discharge: 'Hospital discharge list', oncology: 'Oncology clinic', path: 'Surgical pathology report' },
      explain: {
        d1: 'Same child: the surname differs by one letter, the day and month of birth are swapped (04-03 vs 03-04), the same address is written differently, and the same leukemia was diagnosed two days apart. Merge into one case, keeping the most valid information (the hematopathology report sets the incidence date), and check the source to confirm the real date of birth.',
        d2: 'Same child (same name, birth date and address) but two DIFFERENT cancers years apart: retinoblastoma at age 1, then osteosarcoma at age 10. Survivors of hereditary retinoblastoma have a high risk of osteosarcoma later in life. Register both tumors, linked to the same person, following the multiple primary rules.'
      }
    },

    c: {
      intro: 'Finally, quality indicators. Here is our registry compared with our neighbor, Stonebridge, for 2021–2025.',
      title: 'Quality indicators · 2021–2025, ages 0–19',
      cols: { indicator: 'Indicator', willowmere: 'Willowmere', stonebridge: 'Stonebridge' },
      rows: {
        cases: 'Cases',
        pop: 'Population aged 0–19',
        rate: 'Incidence per million per year',
        mv: 'Microscopically verified (MV%)',
        dco: 'Death certificate only (DCO%)',
        sources: 'Average sources per case'
      },
      q1: {
        question: 'Which indicator shows how many cases were confirmed under the microscope?',
        options: { mv: 'MV%: microscopically verified', dco: 'DCO%: death certificate only', mi: 'M:I ratio: mortality to incidence', sources: 'Average sources per case' },
        explain: 'MV% is the share of cases confirmed by cytology or histology (IARC basis codes 5–7). It measures validity. In childhood cancer it is usually high, because most tumors are biopsied; some, like certain brain tumors or retinoblastoma, may be diagnosed on imaging or clinical grounds.'
      },
      q2: {
        question: 'Stonebridge has 20% DCO cases. What does that suggest?',
        options: {
          missed: 'Many cases were never found while the children were alive: case finding is incomplete',
          good: 'Their data quality is excellent',
          deadly: 'Childhood cancer is deadlier in Stonebridge',
          nothing: 'DCO% says nothing about data quality'
        },
        explain: 'A DCO case is known only from a death certificate: the registry never found it in any hospital or lab source. A high DCO% signals incomplete case finding, and these cases also lack detail (no exact date, histology or stage).'
      },
      q3: {
        question: "Stonebridge's rate is 100 per million per year, and Willowmere's is 188. What is the most likely explanation?",
        options: {
          under: 'Stonebridge is missing cases (under-registration)',
          healthier: 'Children in Stonebridge are healthier',
          over: 'Willowmere is double-counting cases',
          chance: 'Pure chance: nothing to look into'
        },
        explain: "At Willowmere's rate, Stonebridge's 200,000 person-years would give about 38 cases, but they found only 20. That gap is too big to be chance, and the high DCO%, low MV% and few sources per case all point to missed cases. (A good registry still checks itself for duplicates, as you just did.)"
      },
      q4: {
        question: 'What would best improve completeness in Stonebridge?',
        options: {
          sources: 'Add case-finding sources (pathology labs, pediatric oncology units, hospital admissions) and trace back DCO cases',
          deletedco: 'Remove the DCO cases from the counts',
          deathonly: 'Rely mainly on death certificates',
          fewer: 'Report only the years with more cases'
        },
        explain: 'More independent sources means fewer missed cases. Tracing back DCO cases (asking the certifying hospital for records) turns them into fully documented cases. Deleting DCO cases would hide the problem and lower completeness further.'
      }
    },

    done: [
      'Quality review done: {correct} of {total} correct.',
      'Clean data first, analysis second. Now use the workstation to analyze the full registry file.'
    ]
  }
});
