export const stg4Entries_87_173 = [
  {
    id: "STG-4.1",
    diagnosis: "Arrhythmias",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "87–95",
    complaints: ["palpitations", "dizziness", "syncope", "chest discomfort", "shortness of breath", "irregular heartbeat"],
    leadingSymptoms: [
      "Sudden or recurrent palpitations or skipped/racing beats",
      "Lightheadedness, presyncope, or syncope",
      "Chest discomfort, dyspnea, or exercise intolerance",
      "Irregular or abnormally fast/slow pulse on examination"
    ],
    investigations: [
      "12-Lead Electrocardiogram (ECG) and rhythm strip",
      "Serum Electrolytes (K+, Mg2+, Ca2+), Thyroid Function (TSH), and CBC",
      "Echocardiography and ambulatory Holter monitoring (when indicated)"
    ],
    expectedResults: {
      0: ["Tachyarrhythmia / Bradyarrhythmia / AFib or flutter on ECG", "Normal sinus rhythm (intermittent arrhythmia suspected)"],
      1: ["Electrolyte imbalance or thyroid dysfunction", "Normal electrolytes and TSH"],
      2: ["Structural heart disease or reduced EF", "Structurally normal heart"]
    },
    firstLinePharm: [
      "Hemodynamically unstable arrhythmia: Urgent synchronized cardioversion or emergency resuscitation per ACLS/STG",
      "Rate/rhythm control per specific arrhythmia (e.g., beta-blockers, digoxin, amiodarone, or anticoagulation for AFib per stroke risk)"
    ],
    secondLinePharm: [
      "Alternative antiarrhythmics or specialist referral for ablation / pacemaker / ICD evaluation"
    ],
    nonPharm: [
      "Vagal maneuvers (for suitable SVT), avoidance of caffeine/alcohol/stimulants/triggering drugs",
      "Stroke prevention counseling and regular rhythm/electrolyte monitoring"
    ]
  },
  {
    id: "STG-4.2",
    diagnosis: "Heart Failure",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "96–106",
    complaints: ["dyspnea", "orthopnea", "paroxysmal nocturnal dyspnea", "leg swelling", "edema", "fatigue"],
    leadingSymptoms: [
      "Exertional dyspnea, orthopnea, or paroxysmal nocturnal dyspnea (PND)",
      "Bilateral lower extremity edema, abdominal distension, or rapid weight gain",
      "Fatigue, reduced exercise tolerance, or jugular venous distension (JVD)",
      "Bibasilar crackles, third heart sound (S3), or cardiomegaly"
    ],
    investigations: [
      "12-Lead ECG and Chest X-ray",
      "Transthoracic Echocardiography (EF assessment)",
      "CBC, Serum Creatinine, Urea, Electrolytes (Na+, K+), and LFTs"
    ],
    expectedResults: {
      0: ["Cardiomegaly, pulmonary congestion, or pleural effusion / ECG abnormalities", "Mild or non-specific changes"],
      1: ["Reduced LVEF (HFrEF) or diastolic/valvular dysfunction", "Preserved EF with structural/valvular abnormality"],
      2: ["Anemia, renal impairment, or electrolyte disturbance", "Baseline renal function and electrolytes"]
    },
    firstLinePharm: [
      "Loop diuretics (e.g., furosemide) for volume overload and congestion relief",
      "ACE inhibitors (or ARBs if ACEi intolerant) + Beta-blockers (carvedilol/metoprolol succinate/bisoprolol) + MRA (spironolactone) for HFrEF"
    ],
    secondLinePharm: [
      "Hydralazine-isosorbide dinitrate, SGLT2 inhibitor/specialist therapy, or digoxin in selected symptomatic patients"
    ],
    nonPharm: [
      "Daily weight monitoring, sodium restriction, and fluid restriction in severe/hyponatremic cases",
      "Cardiac rehabilitation, vaccination (influenza/pneumococcal), and medication adherence counseling"
    ]
  },
  {
    id: "STG-4.3",
    diagnosis: "Hypertension",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "107–117",
    complaints: ["headache", "dizziness", "elevated blood pressure", "blurred vision", "chest pain", "asymptomatic"],
    leadingSymptoms: [
      "Persistently elevated blood pressure readings (>= 140/90 mmHg on repeated visits)",
      "Morning occipital headache, dizziness, or blurred vision",
      "Signs of end-organ damage (retinopathy, LVH, chest pain, focal deficit)",
      "Often asymptomatic on routine screening"
    ],
    investigations: [
      "Repeat standardized Blood Pressure measurements and 12-Lead ECG",
      "Urinalysis (proteinuria/hematuria), Serum Creatinine/eGFR, and Electrolytes",
      "Fasting Blood Glucose and Lipid Profile"
    ],
    expectedResults: {
      0: ["Elevated BP with or without ECG LVH/strain", "Elevated BP without ECG changes"],
      1: ["Proteinuria or elevated creatinine/reduced eGFR", "Normal urinalysis and renal function"],
      2: ["Dysglycemia or dyslipidemia (higher cardiovascular risk)", "Normal glucose and lipid profile"]
    },
    firstLinePharm: [
      "Thiazide/thiazide-like diuretics, ACE inhibitors/ARBs, or Calcium Channel Blockers (CCBs) — monotherapy or combination per STG/CV risk"
    ],
    secondLinePharm: [
      "Combination therapy optimization, beta-blockers (if compelling indication), or referral for resistant/secondary hypertension"
    ],
    nonPharm: [
      "Low-salt diet (< 5 g/day), weight reduction, regular aerobic exercise, and smoking/alcohol cessation",
      "Home/clinic BP log and long-term adherence follow-up"
    ]
  },
  {
    id: "STG-4.4",
    diagnosis: "Atherosclerotic Cardiovascular Diseases",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "118–127",
    complaints: ["chest pain", "angina", "chest pressure", "shortness of breath", "claudication", "sweating"],
    leadingSymptoms: [
      "Retrosternal chest pain/pressure/tightness exertional (stable angina) or prolonged/at rest (ACS)",
      "Pain radiating to left arm, jaw, neck, or back with diaphoresis or dyspnea",
      "Intermittent claudication or history of CAD / stroke / PAD",
      "ECG ischemic changes or elevated cardiac biomarkers"
    ],
    investigations: [
      "12-Lead ECG (serial if acute) and Cardiac Biomarkers (Troponin / CK-MB where available)",
      "Fasting Lipid Profile, Fasting Blood Glucose, CBC, and Renal Function",
      "Echocardiography or stress/referral evaluation"
    ],
    expectedResults: {
      0: ["ST-segment elevation/depression, T-wave inversion, or elevated troponin", "Non-diagnostic initial ECG/biomarkers"],
      1: ["Elevated LDL cholesterol or diabetes/dysglycemia", "Controlled metabolic parameters"],
      2: ["Regional wall motion abnormality or reduced EF", "Preserved systolic function"]
    },
    firstLinePharm: [
      "Antiplatelets (Aspirin +/- Clopidogrel per ACS/chronic ASCVD protocol) and high-intensity Statin",
      "Beta-blockers and Nitrates (for angina symptom relief); anticoagulation/thrombolysis/referral in acute MI per protocol"
    ],
    secondLinePharm: [
      "CCBs (if beta-blocker contraindicated/intolerant), ACE inhibitors, or urgent revascularization/PCI referral"
    ],
    nonPharm: [
      "Immediate rest and urgent emergency care for acute chest pain; smoking cessation (strict)",
      "Heart-healthy diet, structured physical activity, and risk factor control"
    ]
  },
  {
    id: "STG-4.5",
    diagnosis: "Rheumatic Heart Disease",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "128–130",
    complaints: ["dyspnea", "palpitations", "fatigue", "joint pain", "cough", "edema"],
    leadingSymptoms: [
      "History of recurrent sore throat or acute rheumatic fever (ARF)",
      "Progressive exertional dyspnea, palpitations, or fatigue",
      "Murmurs of mitral stenosis/regurgitation or aortic valve involvement",
      "Signs of heart failure or atrial fibrillation"
    ],
    investigations: [
      "Transthoracic Echocardiography (valve morphology, stenosis/regurgitation)",
      "12-Lead ECG and Chest X-ray",
      "ASO titer / throat swab / inflammatory markers if ARF suspected"
    ],
    expectedResults: {
      0: ["Valvular thickening, leaflet restriction, stenosis, or regurgitation", "Mild or borderline valvular findings"],
      1: ["Left atrial enlargement, AFib, or pulmonary congestion", "Sinus rhythm without major congestion"],
      2: ["Elevated ASO/ESR/CRP suggesting recent streptococcal/ARF activity", "Normal acute inflammatory markers"]
    },
    firstLinePharm: [
      "Secondary prophylaxis against Group A Streptococcus (Benzathine Penicillin G IM every 3–4 weeks per STG/national protocol)",
      "Symptom/complication management: diuretics, rate control, or anticoagulation (warfarin) if AFib/mechanical valve/high risk"
    ],
    secondLinePharm: [
      "Oral penicillin V or erythromycin if IM/penicillin allergy per protocol; cardiology/cardiothoracic referral for valve repair/replacement"
    ],
    nonPharm: [
      "Strict adherence to secondary antibiotic prophylaxis schedule and dental/oral hygiene",
      "Pregnancy counseling in women of childbearing age (teratogenicity of warfarin/ACEi)"
    ]
  },
  {
    id: "STG-4.6",
    diagnosis: "Valvular Heart Disease",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "131–133",
    complaints: ["dyspnea", "syncope", "chest pain", "palpitations", "fatigue", "edema"],
    leadingSymptoms: [
      "Dyspnea on exertion, orthopnea, or reduced exercise capacity",
      "Angina or exertional syncope/presyncope (especially aortic stenosis)",
      "Distinct cardiac murmurs on auscultation",
      "Signs of right or left heart failure"
    ],
    investigations: [
      "Transthoracic Echocardiography (severity grading, chamber size, EF)",
      "12-Lead ECG and Chest X-ray",
      "Routine labs (CBC, electrolytes, renal function)"
    ],
    expectedResults: {
      0: ["Moderate-to-severe stenosis or regurgitation with chamber remodeling", "Mild valvular lesion with preserved function"],
      1: ["Chamber enlargement, LVH, or arrhythmia on ECG/CXR", "Normal chamber size and rhythm"],
      2: ["Normal baseline labs", "Associated anemia or renal/electrolyte abnormality"]
    },
    firstLinePharm: [
      "Medical management tailored to valve lesion and symptoms (e.g., careful volume control, rate control, or vasodilators/HF therapy where indicated)",
      "Anticoagulation when indicated (e.g., atrial fibrillation, rheumatic mitral stenosis with indication, or prosthetic valves per guidelines)"
    ],
    secondLinePharm: [
      "Timely referral for surgical valve replacement/repair or percutaneous intervention"
    ],
    nonPharm: [
      "Periodic echocardiographic and clinical surveillance; avoid inappropriate vasodilators in severe fixed obstruction",
      "Activity guidance and infective endocarditis awareness"
    ]
  },
  {
    id: "STG-4.7",
    diagnosis: "Infective Endocarditis",
    chapter: "Chapter 4: Cardiovascular Disorders",
    pages: "134–138",
    complaints: ["fever", "chills", "fatigue", "night sweats", "weight loss", "dyspnea"],
    leadingSymptoms: [
      "Persistent, unexplained, or recurrent fever with chills, malaise, or weight loss",
      "New or changing heart murmur or signs of heart failure",
      "Peripheral stigmata or embolic phenomena (petechiae, splinter hemorrhages, neurologic/renal/limb emboli)",
      "Predisposing valvular/prosthetic heart disease or recent invasive procedure/IV access"
    ],
    investigations: [
      "Multiple sets of Blood Cultures (prior to antibiotics when feasible)",
      "Echocardiography (TTE / TEE for vegetations, abscess, or regurgitation)",
      "CBC, ESR/CRP, Urinalysis (hematuria), and 12-Lead ECG"
    ],
    expectedResults: {
      0: ["Positive blood cultures identifying causative organism", "Negative blood cultures (prior antibiotics or fastidious organism)"],
      1: ["Valvular vegetation, regurgitation, or perivalvular complication", "No definite vegetation on initial scan"],
      2: ["Leukocytosis/anemia, elevated ESR/CRP, or microscopic hematuria", "Mildly elevated inflammatory markers"]
    },
    firstLinePharm: [
      "Prompt empiric IV bactericidal antibiotics per STG/culture results (tailored once organism and sensitivities are known)"
    ],
    secondLinePharm: [
      "Regimen adjustment per culture/susceptibility and urgent surgical referral for severe HF, uncontrolled infection, large/embolic vegetation, or valve dehiscence"
    ],
    nonPharm: [
      "Inpatient monitoring for hemodynamic stability, embolic complications, and serial blood/clinical response",
      "Source control and long-term cardiac follow-up"
    ]
  },
  {
    id: "STG-5.1",
    diagnosis: "Diabetes Mellitus",
    chapter: "Chapter 5: Endocrine Disorders",
    pages: "139–156",
    complaints: ["polyuria", "polydipsia", "polyphagia", "weight loss", "fatigue", "blurred vision"],
    leadingSymptoms: [
      "Classic osmotic symptoms: polyuria, polydipsia, unexplained weight loss, or polyphagia",
      "Fatigue, blurred vision, slow-healing wounds, or recurrent infections",
      "Elevated blood glucose on fasting, random, or OGTT/HbA1c testing",
      "Warning signs of DKA/HHS (nausea, vomiting, abdominal pain, tachypnea, altered mental status)"
    ],
    investigations: [
      "Fasting Blood Glucose (FBG), Random Blood Glucose (RBG), or HbA1c",
      "Urinalysis (glucose and ketones), Serum Creatinine/eGFR, and Urine Albumin/Protein",
      "Fasting Lipid Profile, Blood Pressure check, and Foot/Eye screening"
    ],
    expectedResults: {
      0: ["FBG >= 126 mg/dL, RBG >= 200 mg/dL with symptoms, or HbA1c >= 6.5%", "Borderline/impaired glucose or controlled values"],
      1: ["Ketones/glucosuria, proteinuria, or elevated creatinine", "Negative ketones and normal renal function"],
      2: ["Dyslipidemia or hypertension comorbidity", "Controlled BP and lipids"]
    },
    firstLinePharm: [
      "Type 2 DM (without contraindication): Metformin alongside lifestyle modification (or Insulin if severely hyperglycemic/catabolic/DKA/pregnant)",
      "Type 1 DM: Basal-bolus insulin regimen per STG"
    ],
    secondLinePharm: [
      "Add-on/alternative agents per STG and comorbidities (e.g., sulfonylureas, insulin, or other available agents) and dose adjustment in renal impairment"
    ],
    nonPharm: [
      "Structured medical nutrition therapy, regular physical activity, and self-monitoring of blood glucose",
      "Daily foot care, hypoglycemia recognition/treatment, and annual complication screening"
    ]
  },
  {
    id: "STG-5.2",
    diagnosis: "Dyslipidemia and Metabolic Syndrome",
    chapter: "Chapter 5: Endocrine Disorders",
    pages: "157–160",
    complaints: ["asymptomatic", "abdominal obesity", "elevated bp", "elevated blood sugar", "fatigue", "xanthomas"],
    leadingSymptoms: [
      "Often asymptomatic until atherosclerotic complication occurs",
      "Clustering of metabolic risk factors: central/abdominal obesity, elevated BP, elevated fasting glucose, high triglycerides, or low HDL",
      "Abnormal lipid panel on screening or risk assessment",
      "Occasional tendon/cutaneous xanthomas in severe familial hyperlipidemia"
    ],
    investigations: [
      "Fasting Lipid Profile (Total Cholesterol, LDL-C, HDL-C, Triglycerides)",
      "Fasting Blood Glucose / HbA1c and Blood Pressure / Waist Circumference",
      "Baseline LFTs, TSH, and Renal Function (to rule out secondary causes / check safety)"
    ],
    expectedResults: {
      0: ["Elevated LDL-C, elevated triglycerides, or low HDL-C", "Borderline or target lipid levels"],
      1: ["Elevated fasting glucose, high BP, or abdominal obesity meeting metabolic syndrome criteria", "Normal glucose and BP"],
      2: ["Normal baseline LFT/TSH", "Hypothyroidism or hepatic abnormality contributing to dyslipidemia"]
    },
    firstLinePharm: [
      "Statin therapy (intensity guided by ASCVD/diabetes/10-year CV risk per STG) combined with lifestyle intervention"
    ],
    secondLinePharm: [
      "Statin dose titration, addition of ezetimibe/fibrate (for marked hypertriglyceridemia/pancreatitis risk), or management of secondary causes"
    ],
    nonPharm: [
      "Reduced saturated/trans fats and refined sugars, increased fiber/vegetables/fruits, and weight management",
      "Regular aerobic exercise and tobacco cessation"
    ]
  },
  {
    id: "STG-5.3",
    diagnosis: "Thyroid Disorders",
    chapter: "Chapter 5: Endocrine Disorders",
    pages: "161–168",
    complaints: ["goiter", "neck swelling", "palpitations", "weight change", "heat or cold intolerance", "fatigue"],
    leadingSymptoms: [
      "Anterior neck swelling / goiter or thyroid nodule",
      "Hypothyroid features: fatigue, cold intolerance, weight gain, constipation, dry skin, bradycardia",
      "Hyperthyroid features: palpitations, heat intolerance, weight loss, tremor, anxiety, sweating",
      "Menstrual irregularities or proximal muscle weakness"
    ],
    investigations: [
      "Serum TSH and Free T4 (and Free T3 when indicated)",
      "Neck/Thyroid Ultrasound (for goiter/nodules) and ECG (if palpitations/tachycardia)",
      "CBC and Lipid Profile"
    ],
    expectedResults: {
      0: ["High TSH + Low Free T4 (hypothyroidism) or Low TSH + High/Normal T4 (hyperthyroidism)", "Normal TSH and Free T4 (euthyroid goiter/nodule)"],
      1: ["Diffuse/multinodular goiter or nodule on ultrasound / sinus tachycardia or AFib on ECG", "Normal ultrasound and ECG"],
      2: ["Dyslipidemia or anemia (hypothyroidism)", "Normal baseline labs"]
    },
    firstLinePharm: [
      "Hypothyroidism: Levothyroxine (starting low and titrating in elderly or cardiac disease)",
      "Hyperthyroidism: Antithyroid drug (e.g., propylthiouracil or methimazole/carbimazole per STG/pregnancy status) + beta-blocker for symptomatic control"
    ],
    secondLinePharm: [
      "Radioactive iodine therapy or thyroidectomy (for large/compressive goiter, refractory hyperthyroidism, or suspicious nodule)"
    ],
    nonPharm: [
      "Iodized salt / appropriate iodine nutrition per public health guidance and regular TSH/FT4 follow-up",
      "Counseling on lifelong adherence (hypothyroidism) or agranulocytosis/hepatotoxicity warning signs (antithyroid drugs)"
    ]
  },
  {
    id: "STG-5.4",
    diagnosis: "Adrenal Disorders",
    chapter: "Chapter 5: Endocrine Disorders",
    pages: "169–172",
    complaints: ["fatigue", "weakness", "dizziness", "weight loss", "skin pigmentation", "abdominal pain"],
    leadingSymptoms: [
      "Adrenal insufficiency: chronic fatigue, weakness, weight loss, anorexia, nausea/vomiting, postural dizziness, hypotension, hyperpigmentation",
      "Adrenal crisis: severe hypotension/shock, severe abdominal pain, vomiting, confusion, hyponatremia, hyperkalemia",
      "Adrenal excess (Cushing's): central weight gain, proximal weakness, hypertension, easy bruising, striae"
    ],
    investigations: [
      "Serum Electrolytes (Na+, K+), Random/Morning Cortisol, and Blood Glucose",
      "ACTH and endocrine/imaging evaluation per suspected syndrome",
      "ECG (for hyperkalemia) and BP monitoring"
    ],
    expectedResults: {
      0: ["Hyponatremia, hyperkalemia, hypoglycemia, or low morning cortisol", "Normal electrolytes/glucose"],
      1: ["Abnormal cortisol/ACTH or imaging finding", "Pending specialist confirmatory testing"],
      2: ["Electrolyte-related ECG changes or orthostatic hypotension", "Stable baseline rhythm"]
    },
    firstLinePharm: [
      "Suspected acute adrenal crisis: Immediate IV hydrocortisone + rapid IV isotonic fluids (0.9% NaCl) + dextrose if hypoglycemic (do not delay treatment for testing)",
      "Chronic adrenal insufficiency: Maintenance oral glucocorticoid (hydrocortisone or prednisolone) +/- fludrocortisone per STG"
    ],
    secondLinePharm: [
      "Stress-dose glucocorticoid adjustments during illness/surgery/trauma and specialist management for Cushing's or secondary/adrenal tumors"
    ],
    nonPharm: [
      "Medical alert identification and sick-day / stress-dosing education",
      "Regular BP, weight, electrolyte, and symptom monitoring"
    ]
  },
  {
    id: "STG-5.5",
    diagnosis: "Mineral and Bone Disorders",
    chapter: "Chapter 5: Endocrine Disorders",
    pages: "173–178",
    complaints: ["bone pain", "muscle cramps", "weakness", "fracture", "numbness", "tetany"],
    leadingSymptoms: [
      "Bone pain, generalized muscle weakness, or fragility/low-trauma fractures (osteomalacia / osteoporosis)",
      "Hypocalcemia signs: perioral numbness, paresthesias, muscle cramps, carpopedal spasm, tetany, Chvostek/Trousseau signs",
      "Hypercalcemia signs: constipation, polyuria, polydipsia, confusion, bone pain, renal stones"
    ],
    investigations: [
      "Serum Calcium (and Albumin), Phosphate, Alkaline Phosphatase (ALP), and Magnesium",
      "Serum Creatinine/eGFR, Vitamin D (25-OH-D) / PTH (where available), and ECG (QT interval)",
      "Plain X-ray or Bone Mineral Density (DXA) when indicated"
    ],
    expectedResults: {
      0: ["Low, high, or abnormal calcium/phosphate or elevated ALP", "Normal baseline mineral panel"],
      1: ["Renal dysfunction, vitamin D/PTH abnormality, or prolonged/shortened QT on ECG", "Normal ECG and renal function"],
      2: ["Osteopenia/osteoporosis or insufficiency/fracture changes on imaging", "No acute fracture"]
    },
    firstLinePharm: [
      "Calcium and Vitamin D supplementation (and active vitamin D / IV calcium gluconate in symptomatic severe hypocalcemia)",
      "Osteoporosis/bone protection: antiresorptive therapy (e.g., bisphosphonates per STG/renal function) alongside calcium and vitamin D"
    ],
    secondLinePharm: [
      "Targeted treatment of underlying cause (renal, parathyroid, or malabsorption disorder) and specialist referral for refractory/severe cases"
    ],
    nonPharm: [
      "Weight-bearing exercise, fall prevention, adequate sunlight/dietary calcium & vitamin D",
      "Periodic monitoring of serum calcium, phosphate, renal function, and bone health"
    ]
  }
];
