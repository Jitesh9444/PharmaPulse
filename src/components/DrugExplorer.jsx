import { useState } from "react";
import drugs from "../drugs";

function DrugExplorer({ selectedDrug, onDrugSelect }) {
 const [searchTerm, setSearchTerm] = useState("");
const [selectedClass, setSelectedClass] = useState("All");


const activeDrug = selectedDrug;
const drugClasses = ["All", ...new Set(drugs.map((drug) => drug.className))];

const filteredDrugs = drugs.filter((drug) => {
  const matchesSearch =
    drug.name.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesClass =
    selectedClass === "All" || drug.className === selectedClass;

  return matchesSearch && matchesClass;
});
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

<div className="drug-filters">

  <input
    type="text"
    placeholder="Search drug..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={selectedClass}
    onChange={(e) => setSelectedClass(e.target.value)}
  >
    {drugClasses.map((drugClass) => (
      <option key={drugClass} value={drugClass}>
        {drugClass}
      </option>
    ))}
  </select>

</div>
      {/* DRUG CARDS */}

      <div className="drug-grid">

       {filteredDrugs.map((drug) => (

         <div
  className={`drug-card ${
    selectedDrug === drug.name
      ? "drug-card-active"
      : ""
  }`}
  key={drug.id}
  onClick={() => onDrugSelect(drug)}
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

    <div className="molecule-viewer">

      <div className="molecule-title">
        <span>🧬</span>

        <div>
          <strong>{selectedDrug.name}</strong>
          <small>2D Molecular Visualization</small>
        </div>
      </div>

      <div className="molecule-canvas">

        <img
          src={`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(
            selectedDrug.name
          )}/PNG?image_size=500x300`}
          alt={`${selectedDrug.name} 2D chemical structure`}
          className="pubchem-structure-image"
        />

      </div>

      <div className="molecule-formula">

        <span>
          Formula
        </span>

        <strong>
          {selectedDrug.formula}
        </strong>

      </div>

      <div className="molecule-note">
        2D chemical structure visualization
      </div>

    </div>

    <div className="structure-info">

      <strong>
        2D Chemical Structure
      </strong>

      <p>
        {selectedDrug.structure}
      </p>

      <span>
        Molecular representation of {selectedDrug.name}
      </span>

    </div>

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
{}
