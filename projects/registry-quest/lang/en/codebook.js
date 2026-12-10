/* English codebook: code labels and the in-game reference manual.
 * Simplified excerpts for training. Always follow the official ICD-O-3, ICCC-3, ENCR/IARC and Toronto manuals. */
I18N.register('en', {
  codes: {
    // ICD-O-3 topography
    'C22.0': 'C22.0 Liver',
    'C40.2': 'C40.2 Long bones of lower limb',
    'C56.9': 'C56.9 Ovary',
    'C69.2': 'C69.2 Retina',
    'C71.6': 'C71.6 Cerebellum',
    'C42.0': 'C42.0 Blood',
    'C42.1': 'C42.1 Bone marrow',
    'C42.2': 'C42.2 Spleen',
    'C48.0': 'C48.0 Retroperitoneum',
    'C64.9': 'C64.9 Kidney, NOS',
    'C65.9': 'C65.9 Renal pelvis',
    'C74.9': 'C74.9 Adrenal gland, NOS',
    'C77.9': 'C77.9 Lymph node, NOS',
    // ICD-O-3 morphology
    '8312/3': '8312/3 Renal cell carcinoma, NOS',
    '8960/3': '8960/3 Nephroblastoma, NOS',
    '8963/3': '8963/3 Malignant rhabdoid tumor',
    '8964/3': '8964/3 Clear cell sarcoma of kidney',
    '8970/3': '8970/3 Hepatoblastoma',
    '9071/3': '9071/3 Yolk sac tumor',
    '9180/3': '9180/3 Osteosarcoma, NOS',
    '9470/3': '9470/3 Medulloblastoma, NOS',
    '9510/3': '9510/3 Retinoblastoma, NOS',
    '9490/0': '9490/0 Ganglioneuroma',
    '9490/3': '9490/3 Ganglioneuroblastoma',
    '9500/3': '9500/3 Neuroblastoma, NOS',
    '9811/3': '9811/3 B lymphoblastic leukemia/lymphoma, NOS',
    '9823/3': '9823/3 Chronic lymphocytic leukemia/SLL',
    '9837/3': '9837/3 T lymphoblastic leukemia/lymphoma',
    '9861/3': '9861/3 Acute myeloid leukemia, NOS',
    // ICCC-3 subgroups
    'Ia': 'Ia Lymphoid leukemias',
    'Ib': 'Ib Acute myeloid leukemias',
    'Ie': 'Ie Unspecified and other specified leukemias',
    'IIb': 'IIb Non-Hodgkin lymphomas (except Burkitt)',
    'IVa': 'IVa Neuroblastoma and ganglioneuroblastoma',
    'IVb': 'IVb Other peripheral nervous cell tumors',
    'VIa': 'VIa Nephroblastoma and other nonepithelial renal tumors',
    'VIb': 'VIb Renal carcinomas',
    'VIIa': 'VIIa Hepatoblastoma',
    'IXa': 'IXa Rhabdomyosarcomas'
  },
  // ICCC-3 main groups (short labels for charts)
  iccc: {
    I: 'I Leukemias',
    II: 'II Lymphomas',
    III: 'III CNS tumors',
    IV: 'IV Neuroblastoma & PNS',
    V: 'V Retinoblastoma',
    VI: 'VI Renal tumors',
    VII: 'VII Hepatic tumors',
    VIII: 'VIII Bone tumors',
    IX: 'IX Soft tissue sarcomas',
    X: 'X Germ cell tumors',
    XI: 'XI Carcinomas & melanoma',
    XII: 'XII Other & unspecified'
  },
  codebook: {
    title: 'Codebook',
    note: "Simplified for training. Always follow your registry's official manuals.",
    sections: [
      {
        title: 'Reportability',
        body:
`WHO BELONGS IN THE WILLOWMERE REGISTRY?

1. AGE: diagnosed before the 20th birthday (0–19 years).
   Age = completed years on the incidence date.

2. BEHAVIOR: malignant tumors (ICD-O-3 behavior /3).
   Benign (/0) tumors are not reportable in this scenario.
   (Many registries also collect non-malignant CNS tumors;
   that is out of scope here.)

3. RESIDENCE: living in the Willowmere district at diagnosis.
   Cases are registered by residence, not by where they are
   treated. Non-residents are shared with their home registry.`
      },
      {
        title: 'Incidence date & basis of diagnosis',
        body:
`INCIDENCE DATE (ENCR rules, simplified)
Use the first item available, in this priority order:
 1. Date of first histological or cytological confirmation
    (the date the SPECIMEN WAS TAKEN, not the sign-out date)
 2. Date of admission to hospital for this cancer
 3. Date of first outpatient consultation for this cancer
 4. Date of diagnosis, other than 1–3
 5. Date of death, if the cancer was first found at death
 6. Date of death, for death-certificate-only cases

BASIS OF DIAGNOSIS (IARC codes): record the MOST VALID evidence
 0  Death certificate only
 1  Clinical (before death, without the tests below)
 2  Clinical investigation (imaging, endoscopy, surgery
    without tissue)
 4  Specific tumor markers (e.g. urine catecholamines, AFP)
 5  Cytology: cells, including peripheral blood and bone
    marrow ASPIRATES
 6  Histology of a metastasis
 7  Histology of the primary tumor (incl. bone marrow
    trephine/core biopsy)
 9  Unknown`
      },
      {
        title: 'ICD-O-3 topography',
        body:
`ICD-O-3 TOPOGRAPHY: where the tumor STARTED (primary site)
Code the primary site, never a metastatic site.
Leukemias are coded to bone marrow, C42.1.

 C22.0  Liver
 C42.0  Blood
 C42.1  Bone marrow
 C42.2  Spleen
 C48.0  Retroperitoneum
 C64.9  Kidney, NOS
 C65.9  Renal pelvis
 C74.9  Adrenal gland, NOS
 C77.9  Lymph node, NOS

LATERALITY applies to paired organs such as the kidneys and
adrenal glands: right, left or bilateral.`
      },
      {
        title: 'ICD-O-3 morphology',
        body:
`ICD-O-3 MORPHOLOGY = histology code + behavior code
Example: 8960/3 = nephroblastoma, malignant

Behavior:  /0 benign   /1 uncertain   /2 in situ   /3 malignant

 8312/3  Renal cell carcinoma, NOS
 8960/3  Nephroblastoma, NOS (Wilms tumor)
 8963/3  Malignant rhabdoid tumor
 8964/3  Clear cell sarcoma of kidney
 8970/3  Hepatoblastoma
 9490/0  Ganglioneuroma
 9490/3  Ganglioneuroblastoma
 9500/3  Neuroblastoma, NOS
 9811/3  B lymphoblastic leukemia/lymphoma, NOS
 9823/3  Chronic lymphocytic leukemia/SLL
 9837/3  T lymphoblastic leukemia/lymphoma
 9861/3  Acute myeloid leukemia, NOS`
      },
      {
        title: 'ICCC-3 groups',
        body:
`INTERNATIONAL CLASSIFICATION OF CHILDHOOD CANCER (ICCC-3)
Childhood cancers are grouped mainly by morphology,
combined with topography where needed.

 I     Leukemias, myeloproliferative & myelodysplastic diseases
         Ia  Lymphoid leukemias
         Ib  Acute myeloid leukemias
         Ie  Unspecified and other specified leukemias
 II    Lymphomas and reticuloendothelial neoplasms
         IIa Hodgkin lymphomas
         IIb Non-Hodgkin lymphomas (except Burkitt)
 III   CNS and misc. intracranial/intraspinal neoplasms
 IV    Neuroblastoma and other peripheral nervous cell tumors
         IVa Neuroblastoma and ganglioneuroblastoma
         IVb Other peripheral nervous cell tumors
 V     Retinoblastoma
 VI    Renal tumors
         VIa Nephroblastoma and other nonepithelial renal tumors
         VIb Renal carcinomas
 VII   Hepatic tumors
         VIIa Hepatoblastoma
 VIII  Malignant bone tumors
 IX    Soft tissue and other extraosseous sarcomas
         IXa Rhabdomyosarcomas
 X     Germ cell tumors, trophoblastic tumors, gonadal neoplasms
 XI    Other malignant epithelial neoplasms and melanomas
 XII   Other and unspecified malignant neoplasms`
      },
      {
        title: 'Data quality',
        body:
`DATA QUALITY: four dimensions
 Comparability  Same definitions and coding rules as everyone else
 Validity       Cases are coded correctly (e.g. MV%, % unknown)
 Completeness   All cases in the population are registered
 Timeliness     Data are available quickly enough to be useful

EDIT CHECKS: run on every record (tools such as IARCcrgTools)
 Sex/site         e.g. ovary in a male, testis in a female
 Date order       birth ≤ incidence ≤ death / last contact
 Age              age must match the dates; some tumors are
                  very unlikely at some ages (e.g. retinoblastoma
                  in a teenager)
 Morphology/site  e.g. hepatoblastoma outside the liver
 A FLAG IS NOT PROOF: check the source, then correct the record
 or confirm it as a rare but true case. Never guess.

DUPLICATES
 Compare name, date of birth, sex and address. Watch for
 spelling variants and swapped day/month.
 Same person + same tumor        → merge into one case
 Same person + different cancer  → keep both tumors, linked
                                   (multiple primary rules)

QUALITY INDICATORS
 MV%   Share of cases microscopically verified
       (IARC basis codes 5–7). Higher = more valid.
 DCO%  Share of cases known only from a death certificate.
       High DCO% = cases missed while alive (incomplete).
 M:I   Deaths ÷ new cases in the same period. Unexpectedly
       high values can mean missed cases.
 Sources per case: more independent sources = fewer misses.
 Unexpectedly low incidence compared with similar populations
 is a warning sign of under-registration.`
      },
      {
        title: 'Toronto staging',
        body:
`TORONTO CHILDHOOD CANCER STAGE GUIDELINES (simplified)
Stage for population-based registries.
 Tier 1 = simpler categories, for registries with limited data
 Tier 2 = more detail; use it when the records allow

ACUTE LYMPHOBLASTIC LEUKEMIA: CNS status
 Tier 1:  CNS negative | CNS positive
 Tier 2:
  CNS1  No lymphoblasts in the cerebrospinal fluid (CSF)
  CNS2  CSF WBC <5/µL WITH lymphoblasts
  CNS3  CSF WBC ≥5/µL WITH lymphoblasts, or clinical signs of
        CNS leukemia (e.g. cranial nerve palsy, CNS mass)

WILMS TUMOR (nephroblastoma)
 Tier 1:  Localized (Stage I–III) | Metastatic (Stage IV)
 Tier 2:
  I    Confined to the kidney and completely resected
  II   Extends beyond the kidney but completely resected
  III  Residual tumor confined to the abdomen: positive
       abdominal lymph nodes, tumor spill, positive margins
       or peritoneal implants
  IV   Blood-borne metastases (e.g. lung, liver, bone, brain)
       or lymph node metastases beyond the abdomen/pelvis
  (Bilateral tumors are often called Stage V; each side is
   staged separately.)

NEUROBLASTOMA: INRG Staging System (INRGSS)
 Tier 2:
  L1  Localized, no image-defined risk factors (IDRFs),
      confined to one body compartment
  L2  Locoregional with one or more IDRFs
  M   Distant metastatic disease (except MS)
  MS  Age <18 months with metastases confined to skin,
      liver and/or bone marrow (<10% tumor cells)`
      }
    ]
  }
});
