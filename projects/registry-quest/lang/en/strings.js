/* English UI text, dialogue and question wording.
 * To translate: copy the lang/en folder to lang/<code>/, translate the values (never the keys),
 * and open index.html?lang=<code>. Untranslated keys fall back to English. */
I18N.register('en', {
  meta: {
    title: 'Registry Quest',
    subtitle: 'A childhood cancer registry training adventure',
    press: 'Press Z or Enter to start',
    disclaimer: 'Proof of concept · Characters, patients and data are fictional.',
    prototype: 'THIS IS A PROTOTYPE CONCEPT, UNDER REVIEW',
    prototypeSub: 'Content has not yet been validated by registry experts. Characters, patients and data are fictional. Not an official IARC product and not endorsed by IARC.',
    ackTitle: 'Acknowledgments',
    ack: 'This is a proof of concept made using large language models (LLMs) by Kevin Martinez-Folgar, MD, PhD, to improve childhood cancer registration worldwide.'
  },
  nameEntry: { prompt: "Welcome, new registrar! What's your name?", placeholder: 'Your name', fallback: 'Alex', ok: 'Start' },
  controlsTouch: 'D-pad: move (hold to walk) · A: talk & confirm · B: back · MENU: menu. You can also tap options directly, and swipe documents to scroll.',
  touch: { menu: 'MENU', rotate: 'Tip: turn your phone sideways for bigger text.' },
  controls: 'Arrows/WASD: move · Z/Enter/Space: talk & confirm · X/Esc: back · M/Esc: menu · PgUp/PgDn: scroll documents',

  places: {
    town: 'Willowmere',
    registry: 'Childhood Cancer Registry',
    hospital: "Willowmere Children's Hospital",
    pathlab: 'District Pathology Lab',
    records: 'Health Records Office',
    townhall: 'Town Hall'
  },
  speakers: {
    rosa: 'Rosa', imani: 'Nurse Imani', okafor: 'Dr. Okafor', pell: 'Mr. Pell', director: 'Director Hale', kevin: 'Kevin (IARC)',
    gardener: 'Gardener', kid: 'Kid', elder: 'Elder', volunteer: 'Volunteer', tech: 'Lab tech'
  },

  objective: {
    label: 'Objective',
    intro: 'Talk to Rosa.',
    casefinding: "Go east to the Children's Hospital and screen the case-finding list with Nurse Imani.",
    diagnosis: 'Visit the Pathology Lab (south-east) and confirm each diagnosis with Dr. Okafor.',
    records: 'Visit the Health Records Office (south-west) and request the right documents from Mr. Pell.',
    abstraction: 'Back at the Registry, use your workstation to abstract the three cases.',
    coding: 'Use your workstation again to code and stage the cases.',
    quality: "Run the registry's data quality review at your workstation (or ask Rosa).",
    analysis: 'Use your workstation to analyze the registry data.',
    present: 'Present your findings to Director Hale at Town Hall (north).',
    share: 'Someone from IARC is looking for you outside Town Hall.',
    done: 'Report delivered and data shared with IARC! Feel free to explore.'
  },

  chapters: {
    title: 'Chapters: play each one after its course lecture',
    chapter: 'Chapter {n}',
    minutes: 'about {n} min',
    time: '{m} min {s} s',
    timeLabel: 'Time',
    soon: 'Coming soon',
    soonMsg: 'This chapter is still being built. It will cover data quality: consistency checks, completeness and quality indicators.',
    reset: 'Delete saved progress',
    resetAsk: 'Delete your name and all saved chapter results on this device?',
    yes: 'Yes, delete',
    no: 'Cancel',
    resetDone: 'Saved progress deleted. Starting over from the title screen.',
    toTitle: 'Back to title screen',
    start: 'Start chapter',
    complete: 'Chapter complete: {title}',
    noScore: 'This chapter has no graded questions.',
    noScoreShort: 'done',
    returnCourse: 'Return to your course for the next lecture: {lecture}.',
    allDone: 'You have finished the last chapter. Here is your full report card:',
    next: 'Next chapter',
    menu: 'Chapter menu',
    explore: 'Keep exploring',
    intro: { title: 'Introduction', desc: 'Meet Rosa and discover what a childhood cancer registry does, and why its data matter.', lecture: 'Burden of childhood cancer' },
    collection: { title: 'Data collection', desc: 'Find cases at the hospital, confirm diagnoses at the pathology lab, and request the right medical records.', lecture: 'Registration' },
    coding: { title: 'Abstraction, coding & staging', desc: 'Abstract three cases, code them with ICD-O-3 and ICCC-3, and stage them with the Toronto guidelines.', lecture: 'Classification and staging' },
    quality: { title: 'Data quality', desc: 'Run edit checks on coded records, untangle possible duplicates, and use quality indicators to spot a registry that is missing cases.', lecture: 'Data quality assessment' },
    analysis: { title: 'Data analysis', desc: 'Choose the right chart, calculate an incidence rate and interpret small numbers.', lecture: 'Data analysis' },
    datause: { title: 'Data use', desc: 'Present your results to the Director, then share the dataset with IARC for IICC-4.', lecture: 'Data use' }
  },

  menu: { title: 'MENU', objective: 'Objective', chapters: 'Chapters', files: 'Case files', codebook: 'Codebook', progress: 'Progress', controls: 'Controls', close: 'Close' },
  ui: {
    continue: 'Continue', back: 'Back', close: 'Close', evidence: 'Case files', codebook: 'Codebook',
    correct: 'Correct!', incorrect: 'Not quite.', youChose: 'You chose: {choice}.', answerWas: 'Answer: {answer}',
    empty: 'No documents yet.'
  },
  progress: {
    title: 'Progress', stage: 'Stage', score: 'Score', notStarted: '—',
    stages: {
      casefinding: 'Case finding', diagnosis: 'Diagnosis', records: 'Medical records', abstraction: 'Abstraction',
      coding: 'Coding & staging', quality: 'Data quality', analysis: 'Analysis', present: 'Presentation', share: 'Data sharing (IICC-4)'
    }
  },

  /* ---------------- Dialogue ---------------- */
  rosa: {
    intro: [
      'Oh! You must be {name}. Welcome to the Willowmere District Childhood Cancer Registry!',
      "I'm Rosa, the registry lead. We count every cancer diagnosed in children and young people under 20 who live in this district.",
      'Good registry data helps doctors, families and the town plan care, and spot real changes early.',
      "This year's file is almost ready to close, and Director Hale at Town Hall is waiting for our report.",
      'Every case follows the same path: case finding → diagnosis → medical records → abstraction → coding & staging. Then we analyze and report.'
    ],
    codebook: '{name} received the registry CODEBOOK!',
    menuHint: 'Press M or Esc anytime to open your menu: objective, case files, codebook and progress.',
    go: [
      "Start at Willowmere Children's Hospital, east along Main Street. Nurse Imani has this month's case-finding list.",
      'And remember: behind every record is a child and a family. Accuracy is how we honor them.'
    ],
    hint: {
      casefinding: "The Children's Hospital is east along Main Street. Remember: under 20, malignant, and living in the district.",
      diagnosis: "Dr. Okafor's Pathology Lab is in the south-east corner of town.",
      records: 'Mr. Pell runs the Health Records Office in the south-west. Only request what you need!',
      abstraction: 'Your workstation is the computer by the window. Keep your case files open while you abstract.',
      coding: 'Coding time! The codebook has the ICD-O-3, ICCC-3 and Toronto staging excerpts you need.',
      quality: 'Ready for the quality review? Talk to me or use your workstation.',
      analysis: "Your workstation has the full 2021–2025 file. Let's see what the data says.",
      present: "Director Hale is waiting at Town Hall, north of Main Street. You've got this!",
      share: 'IARC wants our data? How exciting! Sharing is how local registries become global evidence.',
      done: 'Fantastic work, {name}. The registry is in good hands.'
    }
  },
  imani: {
    early: 'Hi there! Please check in with Rosa at the registry first.',
    start: [
      "Hi! You must be Rosa's new registrar. I'm Imani.",
      'Case finding means searching hospital sources (pathology reports, admission lists, clinic lists) for every possible new cancer.',
      "Here are this month's leads. For each one, decide whether it's reportable to the Willowmere registry.",
      'The rules: diagnosed before age 20, malignant, and living in the district at diagnosis.'
    ],
    done: [
      'You got {correct} of {total} right.',
      "Oh, Rosa just called. She'll abstract the 19-year-old with Hodgkin lymphoma herself. You take the other three: Mateo, Ava and Noah.",
      'Next, confirm the diagnoses at the Pathology Lab in the south-east corner of town.'
    ],
    after: 'Dr. Okafor at the Pathology Lab is expecting you!'
  },
  okafor: {
    wait: 'Welcome to the Pathology Lab. Come back once the hospital has given you cases.',
    start: [
      "Ah, the new registrar. I'm Dr. Okafor.",
      "Let's confirm each diagnosis and how it was proven. Registries call that the basis of diagnosis.",
      'The more microscopic the evidence, the more valid the diagnosis. Read each report carefully.'
    ],
    done: [
      '{correct} of {total}. Nicely done.',
      "Now you'll need the full records. Mr. Pell's Health Records Office is in the south-west corner of town."
    ],
    after: 'Histology is the gold standard, but always read the whole report!'
  },
  pell: {
    wait: "Health Records Office. You'll need confirmed cases before I can open any charts.",
    start: [
      "Health Records. Pell's the name.",
      'Patient privacy matters: request only the documents you need to abstract and stage each case.',
      "Choose carefully. I'll check your requests."
    ],
    missed: "You'll still need the ones you missed, so I've added them to your case files.",
    done: [
      '{correct} of {total} good calls.',
      'Your case files are ready. Head back to the Registry and abstract them at your workstation.'
    ],
    after: 'Remember: the minimum necessary, every time.'
  },
  pc: {
    notyet: 'The abstracting software is open, but there are no cases to work on yet.',
    abstraction: [
      'Abstraction time! Each blank field in the abstract is a challenge.',
      'Use the Case files button to check the evidence at any time.'
    ],
    abstractionDone: [
      'All three abstracts are complete!',
      "Next step: coding and staging. Use the workstation again when you're ready."
    ],
    coding: [
      'Coding & staging! Assign the ICD-O-3 codes, the ICCC-3 group and the Toronto stage.',
      'Open the Codebook whenever you need a reference.'
    ],
    codingDone: [
      'All cases are coded and staged!',
      'Before we close the 2025 file, the whole registry needs a data quality review. Use the workstation again, or talk to Rosa.'
    ],
    after: 'Your report is saved. Director Hale is waiting at Town Hall.'
  },
  director: {
    wait: ["Welcome to Town Hall! I'm Director Hale.", "I can't wait to hear about our children's health, but your report isn't ready yet."],
    start: ['Ah, {name}! Rosa says your report is ready.', 'The town council meets tomorrow. Let me check that I understand it.'],
    q1: {
      text: 'First: how many children and young people in our district were diagnosed with cancer from 2021 to 2025?',
      options: { '47': '47 cases', '3': '3 cases', '12': '12 cases', '188': '188 cases' },
      right: '47. Each one is a child and a family we must support.',
      wrong: "Hmm, that doesn't match your table. It's 47 cases: everyone aged 0–19 diagnosed in 2021–2025, including your three."
    },
    q2: {
      text: 'Which type of cancer was most common?',
      options: { I: 'Leukemias', III: 'CNS tumors', II: 'Lymphomas', VIII: 'Bone tumors' },
      right: 'Leukemias, followed by CNS tumors. That matches the pattern seen in children elsewhere.',
      wrong: 'Your chart shows leukemias as the most common group (13 cases), followed by CNS tumors (10).'
    },
    q3: {
      text: 'How should I describe the rate to the council?',
      options: {
        rate: 'About 188 new cases per million young people per year',
        count2025: '188 children got cancer in 2025',
        percent: '18.8% of children get cancer',
        nopy: '940 new cases per million young people per year'
      },
      right: 'Per million per year. Clear, and comparable with other places.',
      wrong: 'Careful: 47 cases ÷ 250,000 person-years × 1,000,000 = about 188 new cases per million young people per year.'
    },
    q4: {
      text: 'The newspaper says 12 cases in 2025 versus 7 in 2024 is an epidemic! Should I tell the council there is an outbreak?',
      options: {
        monitor: 'No. With small numbers, counts go up and down by chance. We will keep monitoring.',
        outbreak: 'Yes. A 71% jump means an outbreak.',
        useless: 'Registry data cannot tell us anything.',
        delete: 'Remove 2025 from the report.'
      },
      right: "Calm, honest and evidence-based. That's exactly what the council needs.",
      wrong: 'With so few cases, counts swing from year to year by chance. A real trend needs more years and rates with confidence intervals. We will keep monitoring.'
    },
    end: [
      'Thank you, {name}. Accurate registry data lets us plan care, support families and spot real changes early.',
      'Willowmere is lucky to have you!'
    ],
    share: 'Oh, I believe a visitor from IARC is waiting for you outside!',
    after: 'Thanks again for the report, {name}!'
  },
  kevin: {
    call: 'Wait! Excuse me, are you {name}?',
    intro: [
      "Hello! I'm Kevin, from the International Agency for Research on Cancer, IARC, in Lyon.",
      "We're preparing the International Incidence of Childhood Cancer, Volume 4 (IICC-4): a global picture of how often cancer occurs in children and adolescents.",
      'Director Hale told me about your report. Would you share the Willowmere registry dataset, so your country can be included in the global statistics?'
    ],
    again: 'Hello again! Have you thought about sharing your dataset for IICC-4?',
    ask: 'Will you share the Willowmere dataset with IARC?',
    yes: "Yes, I'd be glad to!",
    no: 'Not right now',
    later: "No problem. I'll wait here by Town Hall. Talk to me when you're ready.",
    accepted: "Wonderful! Let's make sure the submission goes smoothly.",
    q1: {
      text: 'Before anything leaves the registry, what needs to happen?',
      options: {
        approve: 'Get approval under our data-sharing rules, and send records without names or addresses',
        now: 'Email the full file today, names and all',
        mine: 'Send only the three cases I abstracted',
        nothing: 'Nothing: registry data are public anyway'
      },
      right: "Exactly. Follow your registry's governance and data-sharing agreement, and send records without direct identifiers: just the coded variables.",
      wrong: 'Careful! Data leave the registry only with proper approval and a data-sharing agreement, without direct identifiers such as names or addresses. And we need all eligible cases, not just a few.'
    },
    q2: {
      text: 'For each case we need coded variables: sex, dates of birth and incidence, ICD-O-3 topography and morphology, behavior and basis of diagnosis. What else do we need to calculate incidence rates?',
      options: {
        pop: 'Population counts by sex, age group and year for the registry area',
        beds: 'The number of hospital beds in the district',
        country: 'Only the total population of the country',
        staff: 'The number of registrars on staff'
      },
      right: 'Right. A rate needs the right denominator: the population at risk, by sex, age group and year.',
      wrong: 'Rates need the population at risk: counts by sex, age group and year for the area the registry covers.'
    },
    q3: {
      text: 'Our team will run quality checks on your file. If we flag a case, say a morphology that is unusual for its site, what do you do?',
      options: {
        verify: 'Go back to the source records, then correct the code or confirm it',
        delete: 'Delete the case so the error disappears',
        ignore: 'Ignore it; the check must be wrong',
        guess: 'Change the code to whatever passes the check'
      },
      right: 'Perfect. Check the source, then correct or confirm. Rare but true cases matter too.',
      wrong: 'Deleting or guessing would distort the statistics. Go back to the source records, verify, then correct the code or confirm that it is right.'
    },
    end: [
      'Thank you, {name}! With the Willowmere data, your country will be counted in IICC-4.',
      'Every registry that contributes helps us understand childhood cancer around the world. Rosa trained you well!'
    ],
    after: "Thanks again, {name}! I'll send you the data submission guidelines from Lyon."
  },
  npc: {
    gardener: ["These ducks don't care about data, but I do.", 'My niece is a cancer registrar in the city. She says a registry is only as good as its completeness: miss cases and the numbers mislead.'],
    kid: ['When I grow up I want to work with computers AND help sick kids!', 'Rosa says registrars get to do both!'],
    elder: ['When I was young, nobody knew how many children got cancer.', 'Now the registry follows every case. Knowing is the first step to caring.'],
    volunteer: ['I volunteer here on weekends.', 'Did you know? Registrars find cases from many sources: pathology, admissions, oncology clinics, even death certificates. More sources means fewer missed cases.'],
    tech: ['Shh... counting cells.', 'Tip: a pathology report has two dates, when the specimen was taken and when the report was signed out. For the incidence date you need the first one!']
  },
  signs: {
    town: 'WILLOWMERE: Home of the District Childhood Cancer Registry.',
    registry: 'CHILDHOOD CANCER REGISTRY: Every case counts.',
    hospital: "WILLOWMERE CHILDREN'S HOSPITAL",
    pathlab: 'DISTRICT PATHOLOGY LAB: Diagnosis under the microscope.',
    records: 'HEALTH RECORDS OFFICE: Confidential. Authorized staff only.',
    townhall: 'TOWN HALL: Office of Director Hale.'
  },
  flavor: {
    cabinet: 'Filing cabinets stuffed with years of registry abstracts.',
    shelf: "Rows of medical charts. Each one is somebody's story. Handle with care.",
    microscope: 'A microscope. Tissue examined under it is the gold standard for cancer diagnosis.'
  },

  /* ---------------- Stage UI ---------------- */
  cf: {
    title: 'Case finding · lead {n} of {total}',
    question: 'Is this case reportable to the Willowmere registry?',
    verdict: {
      reportable: 'Reportable',
      age: 'Not reportable: age',
      behavior: 'Not reportable: benign',
      residence: 'Not reportable: non-resident'
    },
    fields: { source: 'Source', patient: 'Patient', age: 'Age at diagnosis', residence: 'Residence', finding: 'Finding' }
  },
  dx: { title: 'Pathology lab · {patient}' },
  rec: {
    title: 'Health records · {patient}',
    instruction: 'Select the documents you need to abstract and stage this case, then submit your request.',
    submit: 'Submit request',
    reviewTitle: 'Request review · {patient}',
    requested: 'requested',
    notRequested: 'not requested'
  },
  q: {
    diagnosis: { dx: 'What is the confirmed diagnosis?', basis: 'Most valid basis of diagnosis (IARC code)?' },
    abstraction: {
      date: 'Incidence date (ENCR rules)?', age: 'Age at diagnosis (completed years)?', sex: 'Sex?',
      residence: 'Residence at diagnosis?', site: 'Primary site?', laterality: 'Laterality?'
    },
    coding: {
      topo: 'ICD-O-3 topography code?', morph: 'ICD-O-3 morphology code (histology/behavior)?',
      iccc: 'ICCC-3 diagnostic subgroup?', tier1: 'Toronto stage: Tier 1?', tier2: 'Toronto stage: Tier 2?'
    }
  },
  opt: {
    age: '{v} years',
    sex: { male: 'Male', female: 'Female', other: 'Other', unknown: 'Unknown' },
    residence: { willowmere: 'Willowmere district', stonebridge: 'Stonebridge (outside the district)', unknown: 'Unknown' },
    laterality: { na: 'Not a paired organ', right: 'Right', left: 'Left', bilateral: 'Bilateral' },
    site: {
      bonemarrow: 'Bone marrow', blood: 'Peripheral blood', lymphnode: 'Lymph nodes', spleen: 'Spleen',
      kidney: 'Kidney', adrenal: 'Adrenal gland', liver: 'Liver', retroperitoneum: 'Retroperitoneum'
    },
    basis: {
      '0': '0 · Death certificate only', '1': '1 · Clinical', '2': '2 · Clinical investigation (imaging)',
      '4': '4 · Specific tumor markers', '5': '5 · Cytology (incl. marrow aspirate)', '6': '6 · Histology of a metastasis',
      '7': '7 · Histology of the primary tumor', '9': '9 · Unknown'
    },
    dx: {
      ball: 'B-lymphoblastic leukemia', tall: 'T-lymphoblastic leukemia', aml: 'Acute myeloid leukemia',
      reactive: 'Reactive leukocytosis (not cancer)', wilms: 'Nephroblastoma (Wilms tumor)', rcc: 'Renal cell carcinoma',
      nb: 'Neuroblastoma', rhabdoid: 'Malignant rhabdoid tumor', hb: 'Hepatoblastoma', gn: 'Ganglioneuroma (benign)'
    },
    tier1: { cns_neg: 'CNS negative', cns_pos: 'CNS positive', localized: 'Localized', metastatic: 'Metastatic' },
    tier2: { CNS1: 'CNS1', CNS2: 'CNS2', CNS3: 'CNS3', I: 'Stage I', II: 'Stage II', III: 'Stage III', IV: 'Stage IV', L1: 'L1', L2: 'L2', M: 'M', MS: 'MS' }
  },
  battle: {
    appear: { abstraction: 'An incomplete abstract for {patient} blocks the way!', coding: 'The uncoded abstract for {patient} challenges you!' },
    hp: { abstraction: 'Blank fields', coding: 'Uncoded items' },
    focus: 'Focus',
    right: 'Field captured!',
    wrong: "That doesn't match the evidence...",
    tired: '{name} is losing focus... A deep breath and a sip of water restore it!',
    win: { abstraction: 'The abstract for {patient} is complete!', coding: "{patient}'s case is coded and staged!" }
  },
  an: {
    intro: [
      'Your three cases are now merged into the registry file: 47 cases in Willowmere residents aged 0–19, diagnosed 2021–2025.',
      "Now let's turn data into information."
    ],
    tableTitle: 'Cases by ICCC-3 main group, 2021–2025',
    group: 'ICCC-3 main group',
    cases: 'Cases',
    total: 'Total',
    q1: {
      question: 'Which chart best compares case counts across the 12 diagnostic groups?',
      options: { bar: 'Bar chart', line: 'Line chart', pie: 'Pie chart with 12 slices', scatter: 'Scatter plot' },
      explain: 'Bar charts make it easy to compare amounts across categories. Line charts suggest change along a continuous scale such as time; 12-slice pies are hard to read; scatter plots show the relationship between two numeric variables.'
    },
    chart1Title: 'Bar chart: cases by ICCC-3 main group, 2021–2025',
    q2: {
      question: 'Which group was most common?',
      explain: 'Leukemias: 13 of 47 cases (28%), followed by CNS tumors: 10 (21%).'
    },
    q3: {
      title: 'Crude incidence rate',
      data: 'Cases (2021–2025):            47\nPopulation aged 0–19:      50,000 (average per year)\nPeriod:                  5 years\n\nRate = cases ÷ person-years × 1,000,000\nPerson-years = population × years',
      question: 'What is the crude incidence rate?',
      options: { '188': '188 per million per year', '940': '940 per million per year', '18.8': '18.8 per million per year', '1880': '1,880 per million per year' },
      explain: 'Person-years = 50,000 × 5 = 250,000. Rate = 47 ÷ 250,000 × 1,000,000 = 188 per million per year. Forgetting the 5 years gives 940.'
    },
    chart2Title: 'Cases by year of diagnosis, 2021–2025',
    q4: {
      question: 'What can you conclude from the yearly counts?',
      options: {
        noise: 'Counts are small and vary by chance; five years cannot show a real trend',
        alarm: 'Cancer rose 71% in 2025, a public health alarm',
        falling: 'Cases are falling overall',
        error: '2024 must be a data error'
      },
      explain: 'With small numbers, random variation is large: counts of 7 and 12 are both plausible from the same underlying rate. Judging a trend needs more years, rates (not counts) and confidence intervals.'
    },
    done: [
      'Analysis complete! Your tables and charts are saved to the report.',
      'Time to present it to Director Hale at Town Hall, north of Main Street.'
    ]
  },
  end: {
    title: 'Registry Report Card',
    overall: 'Overall',
    rank: 'Your title',
    ranks: { gold: 'Gold Quill Registrar', senior: 'Senior Abstractor', trainee: 'Registrar in Training', junior: 'Junior Clerk: keep practicing!' },
    again: 'Play again',
    explore: 'Keep exploring',
    thanks: 'Thanks for playing this proof of concept!'
  }
});
