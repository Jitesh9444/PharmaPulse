import { useState } from "react";

function DrugExplorer() {
  const [selectedDrug, setSelectedDrug] = useState(null);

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
        "Pharmaceutical quality should be assessed against the applicable official monograph and current regulatory requirements.",
      diseases: [
        "Diabetes"
      ],
      structure:
        "Chemical structure visualization will be added in the next step."
    },

    {
      id: "paracetamol",
      name: "Paracetamol",
      className: "Analgesic & Antipyretic",
      formula: "C₈H₉NO₂",
      molecularWeight: "151.16 g/mol",
      mechanism:
        "Produces analgesic and antipyretic effects through central mechanisms.",
      uses: [
        "Fever",
        "Mild to moderate pain"
      ],
      adverseEffects: [
        "Usually well tolerated at recommended doses",
        "Liver toxicity can occur with overdose"
      ],
      standard:
        "Quality testing should follow the applicable official pharmacopoeial monograph and regulatory requirements.",
      diseases: [
        "Fever",
        "Pain"
      ],
      structure:
        "Chemical structure visualization will be added in the next step."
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
        "Drug quality should be evaluated using the applicable official monograph and current regulatory requirements.",
      diseases: [
        "Bacterial infections"
      ],
      structure:
        "Chemical structure visualization will be added in the next step."
    }
  ];

  return (
    <section className="drug-explorer">

      {/* HEADER */}

      <div className="drug-explorer-header">

        <div>
          <span>PHARMACEUTICAL KNOWLEDGE</span>

          <h2>
            Drug Explorer
          </h2>

          <p>
            Explore drug classes, chemical information,
            mechanisms, uses and pharmaceutical quality references.
          </p>
        </div>

        <div className="drug-count">
          <strong>
            {drugs.length}
          </strong>
          <small>
            Featured Drugs
          </small>
        </div>

      </div>


      {/* DRUG CARDS */}

      <div className="drug-grid">

        {drugs.map((drug) => (

          <div
            className={`drug-card ${
              selectedDrug?.id === drug.id
                ? "drug-card-active"
                : ""
            }`}
            key={drug.id}
          >

            <div className="drug-card-top">

              <div className="drug-icon">
                💊
              </div>

              <span>
                {drug.className}
              </span>

            </div>

            <h3>
              {drug.name}
            </h3>

            <p className="drug-formula">
              {drug.formula}
            </p>

            <div className="drug-mini-info">

              <div>
                <small>
                  Molecular Weight
                </small>

                <strong>
                  {drug.molecularWeight}
                </strong>
              </div>

              <div>
                <small>
                  Class
                </small>

                <strong>
                  {drug.className}
                </strong>
              </div>

            </div>

            <button
              className="drug-explore-btn"
              onClick={() => setSelectedDrug(drug)}
            >
              Explore Drug →
            </button>

          </div>

        ))}

      </div>


      {/* DRUG DETAIL */}

      {selectedDrug && (

        <div className="drug-detail-panel">

          <button
            className="drug-detail-close"
            onClick={() => setSelectedDrug(null)}
          >
            ✕
          </button>


          <div className="drug-detail-header">

            <div className="drug-detail-icon">
              💊
            </div>

            <div>

              <span>
                DRUG PROFILE
              </span>

              <h2>
                {selectedDrug.name}
              </h2>

              <p>
                {selectedDrug.className}
              </p>

            </div>

          </div>


          {/* CHEMICAL INFORMATION */}

          <div className="drug-detail-grid">

            <div className="drug-info-box">

              <span>
                CHEMICAL FORMULA
              </span>

              <strong>
                {selectedDrug.formula}
              </strong>

            </div>


            <div className="drug-info-box">

              <span>
                MOLECULAR WEIGHT
              </span>

              <strong>
                {selectedDrug.molecularWeight}
              </strong>

            </div>

          </div>


          {/* STRUCTURE */}

          <div className="drug-section">

            <h3>
              🧬 Chemical Structure
            </h3>

            <div className="chemical-structure-placeholder">

              <div>
                🧬
              </div>

              <p>
                {selectedDrug.structure}
              </p>

            </div>

          </div>


          {/* MECHANISM */}

          <div className="drug-section">

            <h3>
              ⚙️ Mechanism of Action
            </h3>

            <div className="drug-text-card">

              {selectedDrug.mechanism}

            </div>

          </div>


          {/* USES */}

          <div className="drug-section">

            <h3>
              🎯 Uses
            </h3>

            <div className="drug-points">

              {selectedDrug.uses.map((item, index) => (

                <div key={index}>
                  <span>✓</span>
                  {item}
                </div>

              ))}

            </div>

          </div>


          {/* ADVERSE EFFECTS */}

          <div className="drug-section">

            <h3>
              ⚠️ Adverse Effects
            </h3>

            <div className="drug-points warning">

              {selectedDrug.adverseEffects.map(
                (item, index) => (

                  <div key={index}>
                    <span>!</span>
                    {item}
                  </div>

                )
              )}

            </div>

          </div>


          {/* STANDARD */}

          <div className="drug-standard">

            <div className="standard-icon">
              📋
            </div>

            <div>

              <span>
                PHARMACEUTICAL STANDARD
              </span>

              <p>
                {selectedDrug.standard}
              </p>

            </div>

          </div>


          {/* DISEASE */}

          <div className="drug-section">

            <h3>
              🩺 Related Conditions
            </h3>

            <div className="drug-tags">

              {selectedDrug.diseases.map(
                (disease, index) => (

                  <span key={index}>
                    {disease}
                  </span>

                )
              )}

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default DrugExplorer;