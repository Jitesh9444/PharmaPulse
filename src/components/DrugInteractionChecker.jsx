import { useState } from "react";

const medicines = [
  "Metformin",
  "Paracetamol",
  "Amoxicillin",
];

const interactionDatabase = {
  "Metformin|Paracetamol": {
    level: "Low / Monitor",
    message:
      "This educational demo does not list a major interaction for this pair. Actual compatibility depends on patient factors and the specific clinical situation.",
  },

  "Amoxicillin|Paracetamol": {
    level: "No demo interaction listed",
    message:
      "No interaction is included in this educational demo database for this pair. Always verify with an authoritative interaction reference before clinical use.",
  },

  "Amoxicillin|Metformin": {
    level: "Check clinically",
    message:
      "This educational demo does not provide a definitive interaction assessment for this pair. Verify the combination using an authoritative drug-interaction reference.",
  },
};

function DrugInteractionChecker() {
  const [drugOne, setDrugOne] = useState("");
  const [drugTwo, setDrugTwo] = useState("");
  const [result, setResult] = useState(null);

  const checkInteraction = () => {
    if (!drugOne || !drugTwo) {
      setResult({
        type: "error",
        message: "Please select both medicines.",
      });
      return;
    }

    if (drugOne === drugTwo) {
      setResult({
        type: "warning",
        level: "Same Medicine",
        message:
          "Please select two different medicines for an interaction check.",
      });
      return;
    }

    const keyOne = `${drugOne}|${drugTwo}`;
    const keyTwo = `${drugTwo}|${drugOne}`;

    const interaction =
      interactionDatabase[keyOne] || interactionDatabase[keyTwo];

    if (interaction) {
      setResult({
        type: "result",
        level: interaction.level,
        message: interaction.message,
      });
    } else {
      setResult({
        type: "result",
        level: "Not in demo database",
        message:
          "This medicine pair is not included in the current educational demo database. Do not interpret this as proof that no interaction exists.",
      });
    }
  };

  const resetChecker = () => {
    setDrugOne("");
    setDrugTwo("");
    setResult(null);
  };

  return (
    <section className="interaction-checker">
      <div className="interaction-header">
        <div>
          <span className="interaction-label">
            PHARMACEUTICAL SAFETY
          </span>

          <h2>Drug Interaction Checker</h2>

          <p>
            Select two medicines to explore the interaction information
            available in this educational demonstration.
          </p>
        </div>

        <div className="interaction-badge">
          Rx
        </div>
      </div>

      <div className="interaction-layout">
        <div className="interaction-form-card">
          <h3>💊 Select Medicines</h3>

          <label>Medicine 1</label>

          <select
            value={drugOne}
            onChange={(e) => setDrugOne(e.target.value)}
          >
            <option value="">Select medicine</option>

            {medicines.map((medicine) => (
              <option key={medicine} value={medicine}>
                {medicine}
              </option>
            ))}
          </select>

          <label>Medicine 2</label>

          <select
            value={drugTwo}
            onChange={(e) => setDrugTwo(e.target.value)}
          >
            <option value="">Select medicine</option>

            {medicines.map((medicine) => (
              <option key={medicine} value={medicine}>
                {medicine}
              </option>
            ))}
          </select>

          <div className="interaction-buttons">
            <button onClick={checkInteraction}>
              Check Interaction →
            </button>

            <button
              className="interaction-reset"
              onClick={resetChecker}
            >
              Reset
            </button>
          </div>

          <div className="interaction-formula">
            <strong>Educational Workflow</strong>

            <span>Medicine → Pair → Review → Verify</span>
          </div>
        </div>

        <div className="interaction-result-card">
          <h3>🔎 Interaction Result</h3>

          {!result && (
            <div className="interaction-empty">
              <div>💊💊</div>

              <p>
                Select two medicines and click
                <strong> Check Interaction</strong>.
              </p>
            </div>
          )}

          {result?.type === "error" && (
            <div className="interaction-error">
              ⚠️ {result.message}
            </div>
          )}

          {result?.type === "warning" && (
            <div className="interaction-warning">
              <strong>{result.level}</strong>
              <p>{result.message}</p>
            </div>
          )}

          {result?.type === "result" && (
            <div className="interaction-results">
              <div className="selected-drugs">
                <div>
                  <span>Medicine 1</span>
                  <strong>{drugOne}</strong>
                </div>

                <div className="interaction-symbol">
                  ↔
                </div>

                <div>
                  <span>Medicine 2</span>
                  <strong>{drugTwo}</strong>
                </div>
              </div>

              <div className="interaction-level">
                <span>DEMO RESULT</span>

                <strong>{result.level}</strong>
              </div>

              <div className="interaction-message">
                <strong>📋 Information</strong>

                <p>{result.message}</p>
              </div>

              <div className="interaction-disclaimer">
                <strong>⚠️ Important</strong>

                <p>
                  This is an educational demonstration, not a clinical
                  interaction database. A result shown here must not be
                  used to start, stop, combine, or change medicines.
                  Always verify interactions using an authoritative
                  clinical reference and qualified healthcare advice.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DrugInteractionChecker;