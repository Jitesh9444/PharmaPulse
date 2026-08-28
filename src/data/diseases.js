const diseases = [
  {
    id: "addiction",
    name: "Addiction",
    category: "Mental & Behavioral Health",
    color: "#7c3aed",
    icon: "🧠",

    shortDescription:
      "A chronic condition involving compulsive use of a substance or engagement in a behavior despite harmful consequences.",

    overview:
      "Addiction can involve substances such as alcohol, nicotine and certain drugs, as well as behavioral patterns. It can affect the brain's reward, motivation and decision-making systems.",

    symptoms: [
      "Strong craving",
      "Loss of control over use",
      "Difficulty reducing or stopping",
      "Continued use despite harmful consequences",
      "Changes in mood or behavior",
      "Problems in work, study or relationships"
    ],

    riskFactors: [
      "Genetic and family factors",
      "Repeated exposure to addictive substances",
      "Mental and social factors",
      "Peer influence",
      "Stress and environmental factors"
    ],

    bodyEffects: [
      "Changes in brain reward pathways",
      "Changes in decision-making and impulse control",
      "Sleep and mood disturbances",
      "Possible damage to organs depending on the substance"
    ],

    treatment: [
      "Behavioral therapy",
      "Counseling and psychosocial support",
      "Support groups",
      "Medicines for selected substance-use disorders",
      "Relapse-prevention strategies"
    ],

    relatedDrugs: [
      "Buprenorphine",
      "Methadone",
      "Naltrexone",
      "Nicotine replacement products"
    ],

    videoSearch:
      "addiction medicine pharmacology educational video"
  },

  {
  id: "diabetes",
  name: "Diabetes",
  category: "Metabolic Disorder",
  color: "#1677ff",
  icon: "🩸",

  shortDescription:
    "A chronic metabolic disorder in which blood glucose levels remain abnormally high because the body does not make enough insulin or does not use insulin effectively.",

  overview:
    "Diabetes mellitus is a group of metabolic disorders characterized by persistently elevated blood glucose. The major types include type 1 diabetes, type 2 diabetes and gestational diabetes. Insulin is a hormone produced by the pancreas that helps glucose enter cells for energy. In diabetes, insulin production, insulin action, or both are impaired.",

  symptoms: [
    "Increased thirst",
    "Frequent urination",
    "Increased hunger",
    "Unusual tiredness",
    "Blurred vision",
    "Unexplained weight loss",
    "Slow-healing wounds",
    "Frequent infections",
    "Numbness or tingling in hands or feet"
  ],

  riskFactors: [
    "Family history of diabetes",
    "Overweight or obesity",
    "Physical inactivity",
    "Insulin resistance",
    "Prediabetes",
    "Increasing age",
    "History of gestational diabetes",
    "High blood pressure",
    "Unhealthy dietary patterns"
  ],

  bodyEffects: [
    "Persistent high blood glucose can damage blood vessels",
    "Nerve damage may cause numbness or tingling",
    "Kidney damage may develop over time",
    "Eye and retinal damage may affect vision",
    "Cardiovascular disease risk may increase",
    "Poor wound healing may occur",
    "Foot complications may develop"
  ],

  organsAffected: [
    "Pancreas",
    "Heart and blood vessels",
    "Kidneys",
    "Eyes",
    "Nervous system",
    "Feet and skin"
  ],

  warningSigns: [
    "Very frequent urination",
    "Excessive thirst",
    "Unusual fatigue",
    "Blurred vision",
    "Unexplained weight loss",
    "Slow-healing cuts or wounds",
    "Repeated infections",
    "Numbness or tingling in the feet or hands"
  ],

  prevention: [
    "Maintain a healthy body weight",
    "Stay physically active",
    "Choose a balanced diet",
    "Limit excessive sugary drinks and highly processed foods",
    "Avoid tobacco use",
    "Monitor blood pressure and cholesterol",
    "Get regular health checkups when risk factors are present",
    "Follow professional advice for prediabetes management"
  ],

  treatment: [
    "Healthy eating and meal planning",
    "Regular physical activity",
    "Blood glucose monitoring when recommended",
    "Metformin and other medicines for selected type 2 diabetes patients",
    "Insulin therapy when medically required",
    "Blood pressure and cholesterol management",
    "Regular eye, kidney and foot checks",
    "Individualized diabetes education and follow-up"
  ],

  relatedDrugs: [
    "Metformin",
    "Insulin",
    "Glimepiride",
    "Gliclazide",
    "Sitagliptin",
    "Empagliflozin",
    "Dapagliflozin"
  ],

  videoSearch:
    "diabetes mellitus pharmacology pathophysiology treatment educational video"
},
{
  id: "ringworm",
  name: "Ringworm",
  category: "Fungal Infection",
  color: "#16a085",
  icon: "🍃",

  shortDescription:
    "A common fungal infection of the skin that often causes an itchy, circular or ring-shaped rash.",

  overview:
    "Ringworm is a superficial fungal infection of the skin caused by dermatophytes. Despite its name, it is not caused by a worm. It can affect the body, scalp, feet and groin and may spread through direct contact with an infected person, animal or contaminated objects.",

  symptoms: [
    "Itchy skin rash",
    "Circular or ring-shaped patches",
    "Red or scaly skin",
    "Raised edges around the rash",
    "Dry or cracked skin",
    "Burning or irritation",
    "Hair loss when the scalp is affected"
  ],

  riskFactors: [
    "Close contact with an infected person",
    "Contact with infected animals",
    "Sharing towels, clothing or personal items",
    "Warm and humid environments",
    "Excessive sweating",
    "Poor skin hygiene",
    "Using shared locker rooms or swimming facilities",
    "Weakened immune system"
  ],

  bodyEffects: [
    "Inflammation of the affected skin",
    "Itching and skin irritation",
    "Scaling and dryness",
    "Spread of the fungal infection to nearby skin",
    "Temporary hair loss when the scalp is affected"
  ],

  organsAffected: [
    "Skin",
    "Scalp",
    "Feet",
    "Groin",
    "Nails"
  ],

  warningSigns: [
    "Rapidly spreading rash",
    "Severe itching or irritation",
    "Painful or swollen skin",
    "Pus or signs of secondary infection",
    "Scalp involvement with hair loss",
    "Infection involving the nails",
    "Symptoms that do not improve with appropriate treatment"
  ],

  prevention: [
    "Keep skin clean and dry",
    "Avoid sharing towels, clothes or personal items",
    "Wear clean and breathable clothing",
    "Change socks regularly",
    "Wear footwear in public showers and locker rooms",
    "Avoid close contact with infected skin",
    "Keep pets checked and treated when fungal infection is suspected",
    "Wash clothes and bedding regularly"
  ],

  treatment: [
    "Topical antifungal medicines for localized skin infection",
    "Keep the affected area clean and dry",
    "Continue treatment for the recommended duration",
    "Oral antifungal medicines may be required for some infections",
    "Scalp or nail infections may require medical evaluation",
    "Avoid using steroid creams without professional advice"
  ],

  relatedDrugs: [
    "Clotrimazole",
    "Miconazole",
    "Terbinafine",
    "Ketoconazole",
    "Fluconazole"
  ],

  videoSearch:
    "ringworm fungal infection symptoms treatment antifungal pharmacology educational video"
},
  {
    id: "ringworm",
    name: "Ringworm",
    category: "Fungal Infection",
    color: "#16a05d",
    icon: "🦠",

    shortDescription:
      "A fungal infection of the skin that commonly produces an itchy, scaly, ring-shaped rash.",

    overview:
      "Ringworm is caused by dermatophyte fungi. Despite its name, it is not caused by a worm. Infection can occur on different parts of the skin and may spread through direct contact or contaminated objects.",

    symptoms: [
      "Circular or ring-shaped rash",
      "Itching",
      "Scaling",
      "Redness",
      "Inflammation",
      "Possible hair loss when the scalp is involved"
    ],

    riskFactors: [
      "Close contact with an infected person or animal",
      "Shared towels or personal items",
      "Warm and humid environments",
      "Excessive sweating",
      "Crowded living conditions"
    ],

    bodyEffects: [
      "Localized skin inflammation",
      "Scaling and itching",
      "Spread to nearby skin",
      "Hair loss in some scalp infections"
    ],

    treatment: [
      "Topical antifungal medicines",
      "Oral antifungal medicines for selected infections",
      "Keeping affected areas clean and dry",
      "Avoiding shared personal items"
    ],

    relatedDrugs: [
      "Clotrimazole",
      "Terbinafine",
      "Miconazole",
      "Ketoconazole"
    ],

    videoSearch:
      "ringworm dermatophyte antifungal pharmacology educational video"
  },

 {
  id: "cancer",
  name: "Cancer",
  category: "Oncology",
  color: "#7c3aed",
  icon: "🎗️",

  shortDescription:
    "A group of diseases in which abnormal cells grow uncontrollably and may invade nearby tissues or spread to other parts of the body.",

  overview:
    "Cancer is a large group of diseases caused by abnormal cells growing and dividing without normal control. Cancer can begin in almost any organ or tissue and may spread to other parts of the body through a process called metastasis.",

  symptoms: [
    "Unexplained weight loss",
    "Persistent fatigue",
    "Unusual lump or swelling",
    "Persistent pain",
    "Changes in skin or moles",
    "Persistent cough or breathing difficulty",
    "Unusual bleeding",
    "Changes in bowel or bladder habits"
  ],

  riskFactors: [
    "Tobacco use",
    "Alcohol consumption",
    "Overweight or obesity",
    "Physical inactivity",
    "Unhealthy diet",
    "Exposure to ultraviolet radiation",
    "Certain infections such as HPV and hepatitis viruses",
    "Family history and inherited genetic factors",
    "Exposure to certain carcinogenic chemicals",
    "Air pollution"
  ],

  bodyEffects: [
    "Uncontrolled abnormal cell growth",
    "Invasion of nearby tissues",
    "Possible spread to distant organs",
    "Fatigue and weakness",
    "Pain depending on cancer type and location",
    "Organ dysfunction in advanced disease"
  ],

  organsAffected: [
    "Lungs",
    "Breast",
    "Colon and rectum",
    "Liver",
    "Prostate",
    "Skin",
    "Stomach",
    "Pancreas",
    "Brain",
    "Kidneys"
  ],

  warningSigns: [
    "A new or growing lump",
    "Unexplained weight loss",
    "Persistent or worsening pain",
    "Unusual bleeding",
    "Persistent cough or hoarseness",
    "Persistent changes in bowel or bladder habits",
    "A sore that does not heal",
    "Changes in a mole or skin lesion"
  ],

  prevention: [
    "Avoid tobacco use",
    "Limit or avoid alcohol",
    "Maintain a healthy body weight",
    "Stay physically active",
    "Eat a balanced diet rich in fruits and vegetables",
    "Protect skin from excessive ultraviolet radiation",
    "Follow recommended HPV and hepatitis B vaccination guidance",
    "Reduce exposure to known carcinogens",
    "Follow appropriate cancer screening recommendations",
    "Seek medical evaluation for persistent or unusual symptoms"
  ],

  treatment: [
    "Surgery",
    "Radiotherapy",
    "Chemotherapy",
    "Hormone therapy for selected cancers",
    "Targeted therapy",
    "Immunotherapy",
    "Supportive and palliative care",
    "Regular follow-up and survivorship care"
  ],

  relatedDrugs: [
    "Cisplatin",
    "Carboplatin",
    "Paclitaxel",
    "Doxorubicin",
    "Cyclophosphamide",
    "Tamoxifen",
    "Imatinib",
    "Pembrolizumab"
  ],

  videoSearch:
    "cancer pharmacology pathophysiology treatment educational video"
}
];
  export default diseases; 