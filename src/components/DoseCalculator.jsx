import { useState } from "react";

function DoseCalculator() {
  const [weight, setWeight] = useState("");
  const [dosePerKg, setDosePerKg] = useState("");
  const [frequency, setFrequency] = useState("1");

  const [result, setResult] = useState(null);

  const calculateDose = () => {
    const patientWeight = Number(weight);
    const dose = Number(dosePerKg);
    const dosesPerDay = Number(frequency);

    if (
      !patientWeight ||
      !dose ||
      !dosesPerDay ||
      patientWeight <= 0 ||
      dose <= 0 ||
      dosesPerDay <= 0
    ) {
      setResult({
        error: "Please enter valid positive values.",
      });
      return;
    }

    const singleDose = patientWeight * dose;
    const dailyDose = singleDose * dosesPerDay;

    setResult({
      singleDose: singleDose.toFixed(2),
      dailyDose: dailyDose.toFixed(2),
      dosesPerDay,
    });
  };

  const resetCalculator = () => {
    setWeight("");
    setDosePerKg("");
    setFrequency("1");
    setResult(null);
  };

  return (
    <section className="dose-calculator">
      <div className="dose-header">
        <div>
          <span className="dose-label">PHARMACEUTICAL CALCULATION</span>

          <h2>Patient Dose Calculator</h2>

          <p>
            Educational calculator for understanding basic weight-based dose
            calculations.
          </p>
        </div>

        <div className="dose-badge">
          mg/kg
        </div>
      </div>

      <div className="dose-layout">
        {/* LEFT SIDE */}
        <div className="dose-form-card">
          <h3>⚕️ Dose Setup</h3>

          <label>Patient Weight (kg)</label>

          <input
            type="number"
            min="0"
            placeholder="Example: 60"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <label>Dose per kg (mg/kg)</label>

          <input
            type="number"
            min="0"
            placeholder="Example: 5"
            value={dosePerKg}
            onChange={(e) => setDosePerKg(e.target.value)}
          />

          <label>Doses per Day</label>

          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="1">1 dose/day</option>
            <option value="2">2 doses/day</option>
            <option value="3">3 doses/day</option>
            <option value="4">4 doses/day</option>
          </select>

          <div className="dose-actions">
            <button onClick={calculateDose}>
              Calculate Dose →
            </button>

            <button
              className="dose-reset"
              onClick={resetCalculator}
            >
              Reset
            </button>
          </div>

          <div className="dose-formula">
            <strong>Basic Formula</strong>

            <span>
              Dose = Body Weight × Dose/kg
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="dose-result-card">
          <h3>📊 Calculation Result</h3>

          {!result && (
            <div className="dose-empty">
              <div>⚕️</div>

              <p>
                Enter the patient weight and educational dose value
                to calculate.
              </p>
            </div>
          )}

          {result?.error && (
            <div className="dose-error">
              ⚠️ {result.error}
            </div>
          )}

          {result && !result.error && (
            <div className="dose-results">
              <div className="dose-result-item">
                <span>Single Dose</span>

                <strong>
                  {result.singleDose} mg
                </strong>
              </div>

              <div className="dose-result-item">
                <span>Doses per Day</span>

                <strong>
                  {result.dosesPerDay}
                </strong>
              </div>

              <div className="dose-result-item dose-total">
                <span>Total Daily Amount</span>

                <strong>
                  {result.dailyDose} mg/day
                </strong>
              </div>

              <div className="dose-warning">
                <strong>⚠️ Educational Use Only</strong>

                <p>
                  This calculator demonstrates the mathematics of
                  weight-based dosing. It does not determine a safe
                  or appropriate dose for a real patient. Actual
                  dosing must follow the applicable medicine,
                  patient factors, clinical guidance and a
                  healthcare professional's instructions.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default DoseCalculator;