import { useState } from "react";

const drugDatabase = [
  {
    name: "Paracetamol",
    generic: "Paracetamol",
    className: "Analgesic & Antipyretic",
    category: "Pain & Fever",
    uses: [
      "Relief of mild to moderate pain",
      "Reduction of fever",
    ],
    mechanism:
      "It produces analgesic and antipyretic effects mainly through reduction of prostaglandin-related pathways in the central nervous system.",
    precautions: [
      "Use carefully in patients with liver problems.",
      "Avoid exceeding the recommended product dose.",
      "Check other medicines for duplicate paracetamol content.",
    ],
    interactions: [
      "Some medicines can increase the risk of liver toxicity.",
      "Long-term use may interact with certain anticoagulant therapies.",
    ],
  },

  {
    name: "Metformin",
    generic: "Metformin",
    className: "Biguanide Antidiabetic",
    category: "Diabetes",
    uses: [
      "Commonly used in type 2 diabetes",
      "Helps improve glycemic control",
    ],
    mechanism:
      "It primarily reduces hepatic glucose production and improves insulin sensitivity.",
    precautions: [
      "Kidney function is important when using metformin.",
      "Gastrointestinal effects can occur.",
      "Use should follow professional medical advice.",
    ],
    interactions: [
      "Some medicines may affect kidney function.",
      "Certain contrast procedures require special consideration.",
    ],
  },

  {
    name: "Amoxicillin",
    generic: "Amoxicillin",
    className: "Penicillin Antibiotic",
    category: "Antibacterial",
    uses: [
      "Treatment of susceptible bacterial infections",
      "Used for several respiratory and other bacterial infections",
    ],
    mechanism:
      "It inhibits bacterial cell-wall synthesis by interfering with penicillin-binding proteins.",
    precautions: [
      "Check for history of serious penicillin allergy.",
      "Antibiotics should be used only when appropriate.",
      "Complete prescribed therapy as directed by a healthcare professional.",
    ],
    interactions: [
      "Some medicines may alter antibiotic effectiveness or adverse-effect risk.",
      "Always check the complete medication list before use.",
    ],
  },

  {
    name: "Omeprazole",
    generic: "Omeprazole",
    className: "Proton Pump Inhibitor",
    category: "Gastrointestinal",
    uses: [
      "Reduction of gastric acid secretion",
      "Used in acid-related gastrointestinal conditions",
    ],
    mechanism:
      "It suppresses gastric acid secretion by inhibiting the gastric proton pump.",
    precautions: [
      "Long-term use should be medically supervised.",
      "Persistent gastrointestinal symptoms require professional evaluation.",
    ],
    interactions: [
      "It can affect the absorption or metabolism of some medicines.",
      "Check for clinically significant drug interactions.",
    ],
  },

  {
    name: "Ibuprofen",
    generic: "Ibuprofen",
    className: "NSAID",
    category: "Pain & Inflammation",
    uses: [
      "Relief of pain",
      "Reduction of inflammation and fever",
    ],
    mechanism:
      "It inhibits cyclooxygenase enzymes, reducing prostaglandin synthesis.",
    precautions: [
      "May irritate the gastrointestinal tract.",
      "Use cautiously in patients with kidney or cardiovascular problems.",
      "Avoid inappropriate combination with other NSAIDs.",
    ],
    interactions: [
      "May interact with anticoagulants and some antihypertensive medicines.",
      "Combination with other NSAIDs can increase adverse effects.",
    ],
  },

  {
    name: "Azithromycin",
    generic: "Azithromycin",
    className: "Macrolide Antibiotic",
    category: "Antibacterial",
    uses: [
      "Treatment of susceptible bacterial infections",
      "Used for selected respiratory and other infections",
    ],
    mechanism:
      "It inhibits bacterial protein synthesis by binding to the 50S ribosomal subunit.",
    precautions: [
      "Use only when bacterial infection is suspected or confirmed as appropriate.",
      "Consider cardiac risk factors in susceptible patients.",
    ],
    interactions: [
      "Some medicines can increase the risk of cardiac rhythm effects.",
      "Medication history should be reviewed before use.",
    ],
  },
];

function SmartDrugSearch() {
  const [search, setSearch] = useState("");
  const [selectedDrug, setSelectedDrug] = useState(null);

  const filteredDrugs = drugDatabase.filter((drug) =>
    `${drug.name} ${drug.generic} ${drug.className} ${drug.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const selectDrug = (drug) => {
    setSelectedDrug(drug);
  };

  const clearSearch = () => {
    setSearch("");
    setSelectedDrug(null);
  };

  return (
    <section className="smart-drug-search">

      {/* HEADER */}
      <div className="drug-search-header">
        <div>
          <span className="drug-search-label">
            SMART PHARMACY DATABASE
          </span>

          <h2>💊 Smart Drug Search</h2>

          <p>
            Search medicines and explore concise educational drug
            information in one place.
          </p>
        </div>

        <div className="drug-database-badge">
          {drugDatabase.length} Drugs
        </div>
      </div>

      {/* SEARCH */}
      <div className="drug-search-box">

        <div className="drug-search-input">

          <span>🔍</span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search drug name, class or category..."
          />

          {search && (
            <button onClick={clearSearch}>
              ✕
            </button>
          )}

        </div>

        <div className="drug-search-hint">
          Try: Paracetamol, Metformin, Antibiotic, NSAID
        </div>

      </div>

      <div className="drug-search-layout">

        {/* DRUG LIST */}
        <div className="drug-list-card">

          <div className="drug-list-header">
            <h3>💊 Medicines</h3>

            <span>
              {filteredDrugs.length} found
            </span>
          </div>

          {filteredDrugs.length === 0 && (
            <div className="drug-no-results">
              <div>🔎</div>

              <h4>No medicine found</h4>

              <p>
                Try searching by another drug name or class.
              </p>
            </div>
          )}

          {filteredDrugs.map((drug) => (
            <button
              key={drug.name}
              className={`drug-list-item ${
                selectedDrug?.name === drug.name
                  ? "selected"
                  : ""
              }`}
              onClick={() => selectDrug(drug)}
            >
              <div className="drug-list-icon">
                💊
              </div>

              <div>
                <strong>{drug.name}</strong>

                <span>{drug.className}</span>
              </div>

              <div className="drug-arrow">
                →
              </div>
            </button>
          ))}

        </div>

        {/* DETAILS */}
        <div className="drug-details-card">

          {!selectedDrug && (
            <div className="drug-details-empty">

              <div>💊</div>

              <h3>Select a medicine</h3>

              <p>
                Choose a medicine from the list to view its
                educational information.
              </p>

            </div>
          )}

          {selectedDrug && (
            <div className="drug-details">

              {/* DRUG TITLE */}
              <div className="drug-details-header">

                <div>
                  <span>
                    {selectedDrug.category}
                  </span>

                  <h3>{selectedDrug.name}</h3>

                  <p>
                    Generic name:{" "}
                    <strong>
                      {selectedDrug.generic}
                    </strong>
                  </p>
                </div>

                <div className="drug-large-icon">
                  💊
                </div>

              </div>

              {/* CLASS */}
              <div className="drug-class-box">

                <span>DRUG CLASS</span>

                <strong>
                  {selectedDrug.className}
                </strong>

              </div>

              {/* USES */}
              <div className="drug-info-section">

                <h4>🎯 Common Uses</h4>

                {selectedDrug.uses.map(
                  (item, index) => (
                    <div
                      className="drug-info-item"
                      key={index}
                    >
                      <span>✓</span>
                      <p>{item}</p>
                    </div>
                  )
                )}

              </div>

              {/* MECHANISM */}
              <div className="drug-info-section">

                <h4>⚙️ Mechanism</h4>

                <div className="drug-mechanism">
                  {selectedDrug.mechanism}
                </div>

              </div>

              {/* PRECAUTIONS */}
              <div className="drug-info-section">

                <h4>⚠️ Precautions</h4>

                {selectedDrug.precautions.map(
                  (item, index) => (
                    <div
                      className="drug-info-item warning"
                      key={index}
                    >
                      <span>!</span>
                      <p>{item}</p>
                    </div>
                  )
                )}

              </div>

              {/* INTERACTIONS */}
              <div className="drug-info-section">

                <h4>🔄 Interaction Notes</h4>

                {selectedDrug.interactions.map(
                  (item, index) => (
                    <div
                      className="drug-info-item"
                      key={index}
                    >
                      <span>i</span>
                      <p>{item}</p>
                    </div>
                  )
                )}

              </div>

              <div className="drug-disclaimer">
                ⚠️ <strong>Educational use only.</strong>{" "}
                This information is a learning reference and
                is not a substitute for professional prescribing,
                diagnosis or individualized treatment advice.
              </div>

            </div>
          )}

        </div>

      </div>

    </section>
  );
}

export default SmartDrugSearch;