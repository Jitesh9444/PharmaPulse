const drugs = [
  {
    id: "metformin",
    name: "Metformin",
    className: "Biguanide",
    formula: "C₄H₁₁N₅",
    molecularWeight: "129.16 g/mol",
    mechanism:
      "Reduces hepatic glucose production and improves insulin sensitivity.",
    uses: [
      "Type 2 diabetes",
      "Blood glucose control"
    ],
    adverseEffects: [
      "Nausea",
      "Diarrhoea",
      "Abdominal discomfort"
    ],
    standard:
      "Pharmaceutical quality should be assessed against applicable official standards.",
    diseases: [
      "Diabetes"
    ],
    structure:
      "Chemical structure of Metformin"
  },

  {
    id: "paracetamol",
    name: "Paracetamol",
    className: "Analgesic & Antipyretic",
    formula: "C₈H₉NO₂",
    molecularWeight: "151.16 g/mol",
    mechanism:
      "Produces analgesic and antipyretic effects mainly through central mechanisms.",
    uses: [
      "Fever",
      "Mild to moderate pain"
    ],
    adverseEffects: [
      "Usually well tolerated at recommended doses",
      "Liver toxicity can occur with overdose"
    ],
    standard:
      "Quality testing should follow applicable official pharmaceutical standards.",
    diseases: [
      "Fever",
      "Pain"
    ],
    structure:
      "Chemical structure of Paracetamol"
  },

  {
    id: "amoxicillin",
    name: "Amoxicillin",
    className: "Penicillin Antibiotic",
    formula: "C₁₆H₁₉N₃O₅S",
    molecularWeight: "365.40 g/mol",
    mechanism:
      "Inhibits bacterial cell-wall synthesis.",
    uses: [
      "Susceptible bacterial infections",
      "Selected respiratory infections"
    ],
    adverseEffects: [
      "Nausea",
      "Diarrhoea",
      "Allergic reactions"
    ],
    standard:
      "Drug quality should be evaluated using applicable official standards.",
    diseases: [
      "Bacterial infections"
    ],
    structure:
      "Chemical structure of Amoxicillin"
  }
];

export default drugs;