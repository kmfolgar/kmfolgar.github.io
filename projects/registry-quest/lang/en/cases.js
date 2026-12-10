/* English case content: case-finding leads, medical documents and teaching explanations.
 * ALL PATIENTS ARE FICTIONAL. Answer keys live in js/data/cases.js (language-neutral). */
I18N.register('en', {
  cases: {
    /* ---------- Cases worked through the full pipeline ---------- */
    A: {
      name: 'Mateo R.',
      cf: {
        source: 'Hematopathology report P25-0117',
        patient: 'Mateo R. (male)',
        age: '15 years',
        residence: '12 Birch Lane, Willowmere',
        finding: 'B-lymphoblastic leukemia'
      },
      explain: {
        cf: 'Reportable: age 15 (under 20), leukemia is malignant (/3), and he lives in Willowmere.',
        dx: '84% lymphoblasts with a B-cell immunophenotype (CD19, CD10, CD22, cCD79a, TdT): B-lymphoblastic leukemia. MPO and CD3 are negative, which rules out AML and T-lineage disease.',
        basis: 'A bone marrow ASPIRATE with flow cytometry is 5, Cytology. IARC counts peripheral blood and marrow aspirates as cytology; only a marrow trephine (core) biopsy would be 7, Histology.',
        date: 'ENCR rule 1: the date of first histological or cytological confirmation, meaning the day the specimen was taken: the marrow aspirate on 2025-02-05. Not the admission (02-03), the report sign-out (02-06) or the start of treatment (02-10).',
        age: 'Born 2009-03-14 and diagnosed 2025-02-05. His 16th birthday had not happened yet, so he was 15.',
        sex: 'The face sheet records male.',
        residence: '12 Birch Lane, Willowmere: a district resident.',
        site: 'Leukemias are coded to the bone marrow, where the disease arises, even though blasts also circulate in the blood.',
        laterality: 'Bone marrow is not a paired organ, so laterality does not apply.',
        topo: 'C42.1 Bone marrow is the topography for leukemias.',
        morph: '9811/3 B lymphoblastic leukemia/lymphoma, NOS. Behavior /3 = malignant. 9837/3 would be T-lineage.',
        iccc: 'Ia Lymphoid leukemias: group I (leukemias), subgroup a.',
        tier1: 'No lymphoblasts in the CSF, so CNS negative.',
        tier2: 'CNS1: no lymphoblasts in the CSF (WBC 2/µL, cytospin negative). CNS2 needs blasts with CSF WBC <5/µL; CNS3 needs blasts with WBC ≥5/µL or clinical signs of CNS disease.'
      }
    },
    B: {
      name: 'Ava T.',
      cf: {
        source: 'Surgical pathology report S25-0388',
        patient: 'Ava T. (female)',
        age: '3 years',
        residence: '3 Mill Road, Willowmere',
        finding: 'Nephroblastoma (Wilms tumor), right kidney'
      },
      explain: {
        cf: 'Reportable: age 3, Wilms tumor is malignant (/3), and she lives in Willowmere.',
        dx: 'Triphasic nephroblastoma with favorable histology is a Wilms tumor.',
        basis: 'Diagnosed on the nephrectomy specimen, which is tissue from the primary tumor: 7, Histology of the primary.',
        date: 'First histological confirmation: the nephrectomy on 2025-05-09 (the specimen date). The ultrasound and CT were suspicious but not microscopic; 05-13 is only the sign-out date.',
        age: 'Born 2022-01-20, diagnosed 2025-05-09: 3 years old.',
        sex: 'The face sheet records female.',
        residence: '3 Mill Road, Willowmere: a district resident.',
        site: 'The mass arises from the kidney.',
        laterality: 'The tumor is in the right kidney.',
        topo: 'C64.9 Kidney, NOS. C65.9 is the renal pelvis, and the adrenal gland is a different organ.',
        morph: '8960/3 Nephroblastoma, NOS. Rhabdoid tumor and clear cell sarcoma are distinct, more aggressive kidney tumors.',
        iccc: 'VIa Nephroblastoma and other nonepithelial renal tumors.',
        tier1: 'Regional (abdominal) lymph nodes are still locoregional disease, so Localized. Metastatic means blood-borne spread, e.g. to the lungs or liver, and the CT shows none.',
        tier2: 'Positive abdominal lymph nodes (2 of 6) make it Stage III, even though the tumor was confined to the kidney with negative margins. Note the CT missed the nodes: pathology wins.'
      }
    },
    C: {
      name: 'Noah K.',
      cf: {
        source: 'Surgical pathology report S25-0611',
        patient: 'Noah K. (male)',
        age: '10 months',
        residence: '5 Lantern Row, Willowmere',
        finding: 'Metastatic neuroblastoma in a liver biopsy'
      },
      explain: {
        cf: 'Reportable: 10 months old, neuroblastoma is malignant, and he lives in Willowmere.',
        dx: 'Small round blue cells with neuropil, Homer-Wright rosettes and PHOX2B positivity: neuroblastoma, found in the liver as a metastasis. Hepatoblastoma is a primary liver tumor; ganglioneuroma is benign.',
        basis: 'The tissue examined came from a liver METASTASIS: 6, Histology of a metastasis. The urine catecholamines would only be 4 if nothing better existed.',
        date: 'First microscopic confirmation: the liver core biopsy on 2025-07-17. The ultrasound (07-14) and urine markers (07-15) came earlier but are not histology or cytology; 07-19 is only the sign-out date.',
        age: 'Born 2024-09-01, diagnosed 2025-07-17: 10 months, which is 0 completed years.',
        sex: 'The face sheet records male.',
        residence: '5 Lantern Row, Willowmere: a district resident.',
        site: 'The PRIMARY tumor is in the left adrenal gland. The liver is a metastatic site: never code the primary site to a metastasis.',
        laterality: 'The primary is in the left adrenal gland.',
        topo: 'C74.9 Adrenal gland, NOS is the primary site. C22.0 (liver) is where the biopsy came from, but that is a metastasis.',
        morph: '9500/3 Neuroblastoma, NOS. Not 8970/3 hepatoblastoma just because the biopsy came from the liver.',
        iccc: 'IVa Neuroblastoma and ganglioneuroblastoma.',
        tier2: 'INRGSS MS: younger than 18 months, with metastases limited to skin, liver and/or bone marrow (<10% tumor cells; here about 5%). MIBG and CT show no bone or lung disease. In an older child the same picture would be M.'
      }
    },

    /* ---------- Case-finding leads only ---------- */
    D: {
      name: 'Daniel V.',
      cf: {
        source: 'Oncology clinic list',
        patient: 'Daniel V. (male)',
        age: '22 years',
        residence: '8 Orchard Way, Willowmere',
        finding: 'Osteosarcoma, left distal femur'
      },
      explain: { cf: 'Not reportable: he was 22 at diagnosis. The Willowmere registry covers diagnoses before the 20th birthday; his case belongs to the adult registry.' }
    },
    E: {
      name: 'Lily P.',
      cf: {
        source: 'Dermatopathology report S25-0402',
        patient: 'Lily P. (female)',
        age: '6 months',
        residence: '21 Fern Court, Willowmere',
        finding: 'Infantile hemangioma, left forearm. Benign vascular lesion; no malignancy.'
      },
      explain: { cf: 'Not reportable: infantile hemangioma is benign (behavior /0). Only malignant (/3) tumors are in scope for this registry.' }
    },
    F: {
      name: 'Ethan B.',
      cf: {
        source: 'Hospital admission list',
        patient: 'Ethan B. (male)',
        age: '7 years',
        residence: '44 Quarry Street, Stonebridge (outside the district)',
        finding: 'Medulloblastoma, cerebellum'
      },
      explain: { cf: 'Not reportable here: he lives in Stonebridge. Cases are registered by residence at diagnosis, not by where they are treated. This one should be shared with the Stonebridge registry.' }
    },
    G: {
      name: 'Sofia M.',
      cf: {
        source: 'Hematopathology report P25-0131',
        patient: 'Sofia M. (female)',
        age: '19 years',
        residence: '17 Harbor Street, Willowmere',
        finding: 'Classical Hodgkin lymphoma, nodular sclerosis, cervical lymph node'
      },
      explain: { cf: 'Reportable! At 19 she is still under 20. Classical Hodgkin lymphoma is malignant, and she lives in Willowmere.' }
    }
  },

  /* ---------- Medical documents ---------- */
  docs: {
    A_face: {
      title: 'Registration face sheet',
      body:
`WILLOWMERE CHILDREN'S HOSPITAL: REGISTRATION FACE SHEET
Name:            Mateo R.
MRN:             WCH-104417
Sex:             Male
Date of birth:   2009-03-14
Address:         12 Birch Lane, Willowmere
Admission date:  2025-02-03
Reason:          Fatigue, bruising, pallor.
                 CBC 2025-02-03: WBC 38 x10^9/L, Hb 7.9 g/dL,
                 platelets 21 x10^9/L. Bone marrow evaluation planned.
Plan:            Induction chemotherapy to start 2025-02-10.`,
      why: 'Needed: demographics (date of birth, sex, address) and the admission date.'
    },
    A_bm: {
      title: 'Bone marrow aspirate report (P25-0117)',
      body:
`HEMATOPATHOLOGY REPORT   P25-0117
Patient: Mateo R.      MRN: WCH-104417
Specimen collected:  2025-02-05
Report signed out:   2025-02-06
Specimen:   Bone marrow ASPIRATE, posterior iliac crest.
            (No trephine core biopsy obtained.)
Clinical:   15-year-old with fatigue, bruising, WBC 38 x10^9/L.
Morphology: Hypercellular aspirate; 84% blasts with
            lymphoblast morphology.
Flow cytometry: Blasts positive for CD19, CD10, CD22,
            cytoplasmic CD79a and TdT; negative for MPO and CD3.
DIAGNOSIS:  B-lymphoblastic leukemia (precursor B-cell ALL).`,
      why: 'Needed: the diagnosis, the basis of diagnosis and the incidence date.'
    },
    A_csf: {
      title: 'Cerebrospinal fluid analysis',
      body:
`CEREBROSPINAL FLUID (CSF) ANALYSIS
Patient: Mateo R.      MRN: WCH-104417
Collected:  2025-02-06 (diagnostic lumbar puncture, atraumatic)
CSF WBC:    2 /µL        CSF RBC: 0 /µL
Cytospin:   No lymphoblasts identified.
Neuro exam: Normal. No cranial nerve palsies.
Impression: No evidence of CNS involvement by leukemia.`,
      why: 'Needed: CNS status is the Toronto stage for ALL.'
    },
    A_derm: {
      title: 'Dermatology clinic note (2023)',
      body:
`DERMATOLOGY CLINIC NOTE
Date: 2023-08-11      Patient: Mateo R.
Mild eczema on both elbows. Moisturizer advised.
Follow-up as needed.`,
      why: 'Not needed: an old eczema visit, unrelated to the cancer.'
    },
    A_imm: {
      title: 'Immunization record',
      body:
`IMMUNIZATION RECORD
Patient: Mateo R.
All routine childhood vaccines up to date (last update 2024-09-15).`,
      why: 'Not needed: vaccination history is not part of the cancer abstract.'
    },

    B_face: {
      title: 'Registration face sheet',
      body:
`WILLOWMERE CHILDREN'S HOSPITAL: REGISTRATION FACE SHEET
Name:            Ava T.
MRN:             WCH-118250
Sex:             Female
Date of birth:   2022-01-20
Address:         3 Mill Road, Willowmere
Admission date:  2025-05-03
Reason:          Abdominal swelling noticed by her mother at bath
                 time on 2025-05-02. Ultrasound 2025-05-03: large
                 solid right renal mass, suspicious for Wilms tumor.`,
      why: 'Needed: demographics and the admission date.'
    },
    B_ct: {
      title: 'CT chest/abdomen/pelvis report',
      body:
`CT CHEST / ABDOMEN / PELVIS WITH CONTRAST
Patient: Ava T.      Date: 2025-05-05
Comparison: Ultrasound 2025-05-03.
Abdomen:  10.2 cm heterogeneous solid mass arising from the
          RIGHT kidney. No tumor thrombus in renal vein or IVC.
          Left kidney normal. Liver normal. No ascites.
          No enlarged lymph nodes by size criteria.
Chest:    Lungs clear. No pulmonary nodules.
Impression: Right renal mass, likely Wilms tumor.
          No evidence of distant metastasis.`,
      why: 'Needed: it shows no distant metastases (lungs, liver), which staging requires.'
    },
    B_path: {
      title: 'Nephrectomy pathology report (S25-0388)',
      body:
`SURGICAL PATHOLOGY REPORT   S25-0388
Patient: Ava T.      MRN: WCH-118250
Procedure date:     2025-05-09
Report signed out:  2025-05-13
Procedure: Right radical nephrectomy with lymph node sampling.
Tumor:     10.5 cm, confined within the renal capsule.
           Renal sinus and vessels not involved.
Histology: Nephroblastoma (Wilms tumor), triphasic,
           favorable histology (no anaplasia).
Margins:   Negative.     Tumor spill: None reported.
Lymph nodes: 2 of 6 hilar/para-aortic lymph nodes POSITIVE
           for nephroblastoma.
DIAGNOSIS: Nephroblastoma, right kidney, favorable histology,
           with regional lymph node metastases (2/6).`,
      why: 'Needed: histology, the incidence date and lymph node status for staging.'
    },
    B_ent: {
      title: 'ENT clinic note (2024)',
      body:
`ENT CLINIC NOTE
Date: 2024-11-18      Patient: Ava T.
Acute otitis media, left ear. Amoxicillin prescribed.
Resolved at follow-up.`,
      why: 'Not needed: an ear infection months earlier, unrelated to the cancer.'
    },
    B_dent: {
      title: 'Dental visit (2024)',
      body:
`DENTAL VISIT
Date: 2024-06-02      Patient: Ava T.
First dental check-up. No cavities.`,
      why: 'Not needed: dental history is not part of the cancer abstract.'
    },

    C_face: {
      title: 'Registration face sheet',
      body:
`WILLOWMERE CHILDREN'S HOSPITAL: REGISTRATION FACE SHEET
Name:            Noah K.
MRN:             WCH-121903
Sex:             Male
Date of birth:   2024-09-01
Address:         5 Lantern Row, Willowmere
Admission date:  2025-07-14
Reason:          Abdominal distension and an enlarged liver found
                 at a routine visit. Referred for imaging.`,
      why: 'Needed: demographics and the admission date.'
    },
    C_liver: {
      title: 'Liver biopsy pathology report (S25-0611)',
      body:
`SURGICAL PATHOLOGY REPORT   S25-0611
Patient: Noah K.      MRN: WCH-121903
Procedure date:     2025-07-17
Report signed out:  2025-07-19
Procedure:  Ultrasound-guided core needle biopsy, liver lesion.
Clinical:   10-month-old with hepatomegaly, left adrenal mass on
            ultrasound, elevated urine catecholamines.
Microscopy: Small round blue cells in a neuropil background
            with Homer-Wright rosettes.
IHC:        PHOX2B positive, synaptophysin positive.
MYCN (FISH): Not amplified.
DIAGNOSIS:  Metastatic neuroblastoma, poorly differentiated,
            involving liver.
Comment:    Consistent with metastasis from the known left
            adrenal primary.`,
      why: 'Needed: the diagnosis, the basis of diagnosis and the incidence date.'
    },
    C_staging: {
      title: 'Imaging & staging summary',
      body:
`IMAGING & STAGING SUMMARY (tumor board 2025-07-23)
Patient: Noah K.      MRN: WCH-121903
2025-07-14  Abdominal ultrasound: hepatomegaly with multiple
            liver lesions; 3.1 cm solid mass in the LEFT
            adrenal gland.
2025-07-15  Urine catecholamines: HVA and VMA markedly elevated.
2025-07-19  MIBG scan: uptake in the left adrenal mass and
            diffusely in the liver. NO skeletal uptake.
2025-07-20  CT chest: no lung lesions.
2025-07-21  Bilateral bone marrow aspirates and trephine biopsies:
            neuroblastoma cells ~5% of nucleated cells.
Skin exam:  No skin nodules.
Conclusion: Left adrenal primary neuroblastoma with liver and
            limited bone marrow metastases.`,
      why: 'Needed: it identifies the primary site and the extent of spread for staging.'
    },
    C_well: {
      title: 'Well-child visit (6 months)',
      body:
`WELL-CHILD VISIT
Date: 2025-03-03      Patient: Noah K. (6 months)
Growing well along the 50th centile. Routine vaccines given.`,
      why: 'Not needed: a routine visit before any sign of cancer.'
    },
    C_hear: {
      title: 'Newborn hearing screen',
      body:
`NEWBORN HEARING SCREEN
Date: 2024-09-03      Patient: Noah K.
Result: PASS, both ears.`,
      why: 'Not needed: unrelated to the cancer.'
    }
  }
});
