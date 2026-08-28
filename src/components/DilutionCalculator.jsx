import { useState } from "react";

function DilutionCalculator() {
  const [stock, setStock] = useState("");
  const [finalConcentration, setFinalConcentration] = useState("");
  const [finalVolume, setFinalVolume] = useState("");

  const [result, setResult] = useState(null);

  const calculateDilution = () => {
    const C1 = Number(stock);
    const C2 = Number(finalConcentration);
    const V2 = Number(finalVolume);

    if (!C1 || !C2 || !V2 || C1 <= 0 || C2 <= 0 || V2 <= 0) {
      setResult(null);
      return;
    }

    if (C2 >= C1) {
      setResult({
        error: "Final concentration must be lower than stock concentration.",
      });
      return;
    }

    const V1 = (C2 * V2) / C1;
    const diluent = V2 - V1;

    setResult({
      stockVolume: V1.toFixed(2),
      diluentVolume: diluent.toFixed(2),
      finalVolume: V2.toFixed(2),
    });
  };

  const resetCalculator = () => {
    setStock("");
    setFinalConcentration("");
    setFinalVolume("");
    setResult(null);
  };

  return (
    <section className="dilution-calculator">
      <div className="dilution-header">
        <div>
          <span className="dilution-label">PHARMACEUTICAL CALCULATION</span>
          <h2>Dilution Calculator</h2>
          <p>
            Calculate the volume of stock solution and diluent required to
            prepare a desired concentration.
          </p>
        </div>

        <div className="dilution-badge">C₁V₁ = C₂V₂</div>
      </div>

      <div className="dilution-layout">
        <div className="dilution-form-card">
          <h3>🧪 Dilution Setup</h3>

          <label>Stock Concentration (C₁)</label>
          <input
            type="number"
            min="0"
            placeholder="Example: 100"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />

          <label>Desired Concentration (C₂)</label>
          <input
            type="number"
            min="0"
            placeholder="Example: 20"
            value={finalConcentration}
            onChange={(e) => setFinalConcentration(e.target.value)}
          />

          <label>Final Volume (V₂) in mL</label>
          <input
            type="number"
            min="0"
            placeholder="Example: 500"
            value={finalVolume}
            onChange={(e) => setFinalVolume(e.target.value)}
          />

          <div className="dilution-actions">
            <button onClick={calculateDilution}>
              Calculate Dilution →
            </button>

            <button className="dilution-reset" onClick={resetCalculator}>
              Reset
            </button>
          </div>

          <div className="dilution-formula">
            <strong>Formula:</strong>
            <span>C₁V₁ = C₂V₂</span>
          </div>
        </div>

        <div className="dilution-result-card">
          <h3>📊 Calculation Result</h3>

          {!result && (
            <div className="dilution-empty">
              <div>🧪</div>
              <p>Enter the values and calculate the required volumes.</p>
            </div>
          )}

          {result?.error && (
            <div className="dilution-error">
              ⚠️ {result.error}
            </div>
          )}

          {result && !result.error && (
            <div className="dilution-results">
              <div className="result-item">
                <span>Stock Solution Required</span>
                <strong>{result.stockVolume} mL</strong>
              </div>

              <div className="result-item">
                <span>Diluent Required</span>
                <strong>{result.diluentVolume} mL</strong>
              </div>

              <div className="result-item result-total">
                <span>Final Volume</span>
                <strong>{result.finalVolume} mL</strong>
              </div>

              <div className="dilution-note">
                <strong>Educational Note</strong>
                <p>
                  Measure the calculated stock solution and add sufficient
                  diluent to obtain the required final volume.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DilutionCalculator;