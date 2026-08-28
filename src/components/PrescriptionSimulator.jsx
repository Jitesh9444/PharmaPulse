import { useState } from "react";

const medicines = [
  "Metformin",
  "Paracetamol",
  "Amoxicillin",
  "Azithromycin",
  "Omeprazole",
  "Ibuprofen",
];

const createMedicine = () => ({
  medicine: "",
  dose: "",
  frequency: "",
  duration: "",
  instructions: "",
});

function PrescriptionSimulator() {
  const [patientName, setPatientName] = useState("");

  // 3 medicine rows by default
  const [medicineList, setMedicineList] = useState([
    createMedicine(),
    createMedicine(),
    createMedicine(),
  ]);

  const [prescription, setPrescription] = useState(null);

  const updateMedicine = (index, field, value) => {
    setMedicineList((current) =>
      current.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  const addMedicine = () => {
    setMedicineList((current) => [
      ...current,
      createMedicine(),
    ]);
  };

  const removeMedicine = (index) => {
    if (medicineList.length <= 3) {
      return;
    }

    setMedicineList((current) =>
      current.filter((_, i) => i !== index)
    );
  };

  const generatePrescription = () => {
    if (!patientName.trim()) {
      setPrescription({
        error: "Please enter the patient name.",
      });
      return;
    }

    const incomplete = medicineList.some(
      (item) =>
        !item.medicine ||
        !item.dose.trim() ||
        !item.frequency ||
        !item.duration.trim()
    );

    if (incomplete) {
      setPrescription({
        error:
          "Please complete all required fields for all medicines.",
      });
      return;
    }

    setPrescription({
      patientName: patientName.trim(),
      medicines: medicineList,
    });
  };

  const resetPrescription = () => {
    setPatientName("");

    setMedicineList([
      createMedicine(),
      createMedicine(),
      createMedicine(),
    ]);

    setPrescription(null);
  };

  return (
    <section className="prescription-simulator">

      {/* HEADER */}
      <div className="prescription-header">
        <div>
          <span className="prescription-label">
            PHARMACEUTICAL EDUCATION
          </span>

          <h2>Prescription Simulator</h2>

          <p>
            Build a sample educational prescription with multiple
            medicines, dose, frequency and duration.
          </p>
        </div>

        <div className="prescription-badge">
          Rx
        </div>
      </div>

      <div className="prescription-layout">

        {/* LEFT FORM */}
        <div className="prescription-form-card">

          <h3>📝 Prescription Setup</h3>

          {/* PATIENT */}
          <label>Patient Name *</label>

          <input
            type="text"
            placeholder="Example: Rahul Kumar"
            value={patientName}
            onChange={(e) =>
              setPatientName(e.target.value)
            }
          />

          {/* MEDICINES */}
          <div className="medicine-section-title">

            <h4>💊 Medicines</h4>

            <span>
              {medicineList.length} medicines
            </span>

          </div>

          {medicineList.map((item, index) => (
            <div
              className="medicine-entry"
              key={index}
            >

              <div className="medicine-entry-header">

                <strong>
                  Medicine {index + 1}
                </strong>

                {medicineList.length > 3 && (
                  <button
                    type="button"
                    className="remove-medicine"
                    onClick={() =>
                      removeMedicine(index)
                    }
                  >
                    🗑 Remove
                  </button>
                )}

              </div>

              {/* MEDICINE */}
              <label>Medicine *</label>

              <select
                value={item.medicine}
                onChange={(e) =>
                  updateMedicine(
                    index,
                    "medicine",
                    e.target.value
                  )
                }
              >
                <option value="">
                  Select medicine
                </option>

                {medicines.map((medicine) => (
                  <option
                    key={medicine}
                    value={medicine}
                  >
                    {medicine}
                  </option>
                ))}
              </select>

              {/* DOSE */}
              <label>Dose *</label>

              <input
                type="text"
                placeholder="Example: 500 mg"
                value={item.dose}
                onChange={(e) =>
                  updateMedicine(
                    index,
                    "dose",
                    e.target.value
                  )
                }
              />

              {/* FREQUENCY */}
              <label>Frequency *</label>

              <select
                value={item.frequency}
                onChange={(e) =>
                  updateMedicine(
                    index,
                    "frequency",
                    e.target.value
                  )
                }
              >
                <option value="">
                  Select frequency
                </option>

                <option value="Once daily">
                  Once daily
                </option>

                <option value="Twice daily">
                  Twice daily
                </option>

                <option value="Three times daily">
                  Three times daily
                </option>

                <option value="Four times daily">
                  Four times daily
                </option>

                <option value="As directed">
                  As directed
                </option>
              </select>

              {/* DURATION */}
              <label>Duration *</label>

              <input
                type="text"
                placeholder="Example: 5 days"
                value={item.duration}
                onChange={(e) =>
                  updateMedicine(
                    index,
                    "duration",
                    e.target.value
                  )
                }
              />

              {/* INSTRUCTIONS */}
              <label>Instructions</label>

              <textarea
                rows="2"
                placeholder="Example: Take with water."
                value={item.instructions}
                onChange={(e) =>
                  updateMedicine(
                    index,
                    "instructions",
                    e.target.value
                  )
                }
              />

            </div>
          ))}

          {/* ADD MEDICINE */}
          <button
            type="button"
            className="add-medicine-btn"
            onClick={addMedicine}
          >
            ➕ Add Another Medicine
          </button>

          {/* ACTIONS */}
          <div className="prescription-actions">

            <button
              onClick={generatePrescription}
            >
              Generate Prescription →
            </button>

            <button
              className="prescription-reset"
              onClick={resetPrescription}
            >
              Reset
            </button>

          </div>

        </div>

        {/* RIGHT PREVIEW */}
        <div className="prescription-preview-card">

          <div className="prescription-paper">

            {/* PAPER HEADER */}
            <div className="prescription-paper-header">

              <div>
                <span>PHARMAPULSE</span>

                <h3>
                  Educational Prescription
                </h3>
              </div>

              <strong>Rx</strong>

            </div>

            {/* EMPTY */}
            {!prescription && (
              <div className="prescription-empty">

                <div>📄</div>

                <p>
                  Complete all three medicine entries
                  to generate the prescription preview.
                </p>

              </div>
            )}

            {/* ERROR */}
            {prescription?.error && (
              <div className="prescription-error">
                ⚠️ {prescription.error}
              </div>
            )}

            {/* OUTPUT */}
            {prescription &&
              !prescription.error && (
                <div className="prescription-output">

                  {/* PATIENT */}
                  <div className="patient-row">

                    <span>
                      Patient
                    </span>

                    <strong>
                      {prescription.patientName}
                    </strong>

                  </div>

                  <div className="rx-symbol">
                    ℞
                  </div>

                  {/* MEDICINE LIST */}
                  {prescription.medicines.map(
                    (item, index) => (
                      <div
                        className="preview-medicine"
                        key={index}
                      >

                        <div className="preview-medicine-title">

                          <span>
                            Medicine {index + 1}
                          </span>

                          <h4>
                            {item.medicine}
                          </h4>

                        </div>

                        <div className="prescription-line">
                          <span>
                            Dose
                          </span>

                          <strong>
                            {item.dose}
                          </strong>
                        </div>

                        <div className="prescription-line">
                          <span>
                            Frequency
                          </span>

                          <strong>
                            {item.frequency}
                          </strong>
                        </div>

                        <div className="prescription-line">
                          <span>
                            Duration
                          </span>

                          <strong>
                            {item.duration}
                          </strong>
                        </div>

                        {item.instructions && (
                          <div className="instruction-box">

                            <span>
                              Instructions
                            </span>

                            <p>
                              {item.instructions}
                            </p>

                          </div>
                        )}

                      </div>
                    )
                  )}

                  {/* FOOTER */}
                  <div className="prescription-footer">

                    <span>
                      Educational Sample
                    </span>

                    <span>
                      Not a valid medical prescription
                    </span>

                  </div>

                </div>
              )}

          </div>

          <div className="prescription-disclaimer">

            <strong>
              ⚠️ Educational Use Only
            </strong>

            <p>
              This simulator demonstrates prescription
              structure and documentation concepts. It
              does not generate a valid medical prescription
              or provide individualized treatment advice.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default PrescriptionSimulator;