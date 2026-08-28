import { useMemo, useState } from "react";

function VirtualLab() {
    const [dose, setDose] = useState("");
const [patientWeight, setPatientWeight] = useState("");
const [concentration, setConcentration] = useState("");
const [doseResult, setDoseResult] = useState(null);
  const [drug, setDrug] = useState("Metformin");
  const [tabletWeight, setTabletWeight] = useState(500);

  const [excipients, setExcipients] = useState({
    diluent: "Microcrystalline Cellulose",
    binder: "PVP K30",
    disintegrant: "Sodium Starch Glycolate",
    lubricant: "Magnesium Stearate",
  });

  const [showResult, setShowResult] = useState(false);

  const drugData = {
    Metformin: {
      strength: "500 mg",
      className: "Biguanide",
      color: "#6d3df5",
    },
    Paracetamol: {
      strength: "500 mg",
      className: "Analgesic & Antipyretic",
      color: "#ff4d88",
    },
    Amoxicillin: {
      strength: "500 mg",
      className: "Penicillin Antibiotic",
      color: "#22a06b",
    },
  };

  const selectedDrug = drugData[drug];

  const changeExcipient = (name, value) => {
    setExcipients((old) => ({
      ...old,
      [name]: value,
    }));
  };

  const formulation = useMemo(() => {
    const total = Number(tabletWeight);
    const drugAmount = Math.min(500, total);

    const remaining = Math.max(total - drugAmount, 0);

    const diluent = Math.round(remaining * 0.55);
    const binder = Math.round(remaining * 0.15);
    const disintegrant = Math.round(remaining * 0.20);
    const lubricant = Math.max(
      remaining - diluent - binder - disintegrant,
      0
    );

    return {
      drugAmount,
      diluent,
      binder,
      disintegrant,
      lubricant,
      total:
        drugAmount + diluent + binder + disintegrant + lubricant,
    };
  }, [tabletWeight]);

  const resetForm = () => {
    setDrug("Metformin");
    setTabletWeight(500);
    setExcipients({
      diluent: "Microcrystalline Cellulose",
      binder: "PVP K30",
      disintegrant: "Sodium Starch Glycolate",
      lubricant: "Magnesium Stearate",
    });
    setShowResult(false);
  };

  return (
    <section
      id="virtual-lab"
      style={{
        padding: "70px 5%",
        background:
          "linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%)",
        color: "#182052",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 35px",
          display: "flex",
          justifyContent: "space-between",
          gap: "25px",
          alignItems: "flex-end",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              color: "#7540ff",
              fontSize: "12px",
              fontWeight: "800",
              letterSpacing: "2px",
              marginBottom: "10px",
            }}
          >
            PHARMACEUTICAL VIRTUAL LAB
          </div>

          <h2
            style={{
              fontSize: "38px",
              margin: 0,
              fontWeight: "800",
            }}
          >
            Tablet Formulation Simulator
          </h2>

          <p
            style={{
              color: "#68719b",
              maxWidth: "720px",
              lineHeight: "1.7",
              marginTop: "12px",
            }}
          >
            Explore the basic educational principles of tablet
            formulation by selecting a drug, tablet weight and
            pharmaceutical excipients.
          </p>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e5ddff",
            borderRadius: "20px",
            padding: "18px 25px",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(80,55,180,.08)",
          }}
        >
          <div
            style={{
              fontSize: "28px",
              fontWeight: "800",
              color: "#7540ff",
            }}
          >
            🧪
          </div>

          <small
            style={{
              color: "#737b9f",
              fontWeight: "700",
            }}
          >
            EDUCATIONAL LAB
          </small>
        </div>
      </div>

      {/* MAIN GRID */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "25px",
        }}
      >
        {/* LEFT PANEL */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e8e3ff",
            borderRadius: "24px",
            padding: "28px",
            boxShadow: "0 15px 45px rgba(53,38,130,.08)",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              fontSize: "22px",
            }}
          >
            ⚙️ Formulation Setup
          </h3>

          {/* DRUG */}
          <label style={labelStyle}>
            Active Pharmaceutical Ingredient
          </label>

          <select
            value={drug}
            onChange={(e) => {
              setDrug(e.target.value);
              setShowResult(false);
            }}
            style={inputStyle}
          >
            <option>Metformin</option>
            <option>Paracetamol</option>
            <option>Amoxicillin</option>
          </select>

          <div
            style={{
              background: "#f5f1ff",
              borderRadius: "15px",
              padding: "14px",
              marginBottom: "22px",
            }}
          >
            <strong>{selectedDrug.strength}</strong>
            <span
              style={{
                marginLeft: "10px",
                color: "#6f45ef",
                fontSize: "13px",
                fontWeight: "700",
              }}
            >
              {selectedDrug.className}
            </span>
          </div>

          {/* TABLET WEIGHT */}
          <label style={labelStyle}>
            Target Tablet Weight (mg)
          </label>

          <input
            type="number"
            min="500"
            max="1000"
            value={tabletWeight}
            onChange={(e) => {
              setTabletWeight(e.target.value);
              setShowResult(false);
            }}
            style={inputStyle}
          />

          {/* EXCIPIENTS */}
          <h4
            style={{
              marginTop: "28px",
              marginBottom: "15px",
            }}
          >
            🧂 Select Excipients
          </h4>

          <label style={labelStyle}>Diluent</label>

          <select
            value={excipients.diluent}
            onChange={(e) =>
              changeExcipient("diluent", e.target.value)
            }
            style={inputStyle}
          >
            <option>Microcrystalline Cellulose</option>
            <option>Lactose</option>
            <option>Dicalcium Phosphate</option>
            <option>Mannitol</option>
          </select>

          <label style={labelStyle}>Binder</label>

          <select
            value={excipients.binder}
            onChange={(e) =>
              changeExcipient("binder", e.target.value)
            }
            style={inputStyle}
          >
            <option>PVP K30</option>
            <option>Starch Paste</option>
            <option>HPMC</option>
          </select>

          <label style={labelStyle}>Disintegrant</label>

          <select
            value={excipients.disintegrant}
            onChange={(e) =>
              changeExcipient("disintegrant", e.target.value)
            }
            style={inputStyle}
          >
            <option>Sodium Starch Glycolate</option>
            <option>Croscarmellose Sodium</option>
            <option>Crospovidone</option>
          </select>

          <label style={labelStyle}>Lubricant</label>

          <select
            value={excipients.lubricant}
            onChange={(e) =>
              changeExcipient("lubricant", e.target.value)
            }
            style={inputStyle}
          >
            <option>Magnesium Stearate</option>
            <option>Talc</option>
            <option>Stearic Acid</option>
          </select>

          {/* BUTTONS */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "25px",
            }}
          >
            <button
              onClick={() => setShowResult(true)}
              style={primaryButton}
            >
              🧮 Calculate Formulation
            </button>

            <button
              onClick={resetForm}
              style={secondaryButton}
            >
              Reset
            </button>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            background:
              "linear-gradient(145deg, #21175f, #40219c)",
            borderRadius: "24px",
            padding: "28px",
            color: "#ffffff",
            boxShadow: "0 20px 50px rgba(52,30,130,.2)",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              fontSize: "22px",
            }}
          >
            🔬 Formulation Preview
          </h3>

          {/* TABLET VISUAL */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "25px 0 35px",
            }}
          >
            <div
              style={{
                width: "145px",
                height: "145px",
                borderRadius: "50%",
                background:
                  "linear-gradient(145deg, #ffffff, #ddd5ff)",
                border: `10px solid ${selectedDrug.color}`,
                boxShadow:
                  "0 0 0 8px rgba(255,255,255,.08), 0 20px 40px rgba(0,0,0,.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "#29215e",
                fontWeight: "800",
              }}
            >
              <div>
                💊
                <br />
                {drug}
                <br />
                <span style={{ fontSize: "12px" }}>
                  {tabletWeight} mg
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "12px",
            }}
          >
            <ResultRow
              name="Active Drug"
              value={`${formulation.drugAmount} mg`}
            />

            <ResultRow
              name={excipients.diluent}
              value={`${formulation.diluent} mg`}
            />

            <ResultRow
              name={excipients.binder}
              value={`${formulation.binder} mg`}
            />

            <ResultRow
              name={excipients.disintegrant}
              value={`${formulation.disintegrant} mg`}
            />

            <ResultRow
              name={excipients.lubricant}
              value={`${formulation.lubricant} mg`}
            />

            <div
              style={{
                marginTop: "8px",
                padding: "18px",
                borderRadius: "16px",
                background: "rgba(255,255,255,.12)",
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "800",
              }}
            >
              <span>Total Tablet Weight</span>
              <span>{formulation.total} mg</span>
            </div>
          </div>

          {showResult && (
            <div
              style={{
                marginTop: "20px",
                background: "#ffffff",
                color: "#29215e",
                padding: "18px",
                borderRadius: "16px",
              }}
            >
              <strong>✅ Formulation Calculated</strong>

              <p
                style={{
                  marginBottom: 0,
                  fontSize: "13px",
                  lineHeight: "1.6",
                }}
              >
                This is an educational formulation simulation.
                Actual pharmaceutical manufacturing requires
                validated formulation development, quality testing
                and professional supervision.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* EDUCATIONAL NOTE */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "25px auto 0",
          padding: "18px 22px",
          background: "#fff8e8",
          border: "1px solid #f1dfad",
          borderRadius: "16px",
          color: "#6d5a28",
          fontSize: "13px",
          lineHeight: "1.6",
        }}
      >
        💡 <strong>Learning Note:</strong> Excipients perform
        different functions such as improving flow, binding,
        disintegration and lubrication. This simulator is for
        pharmaceutical education only and is not a manufacturing
        or dispensing instruction.
      </div>

      {/* RESPONSIVE STYLE */}
      <style>
        {`
          @media (max-width: 850px) {
            #virtual-lab > div:nth-of-type(2) {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </section>
  );
}

function ResultRow({ name, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px",
        padding: "13px 15px",
        borderRadius: "13px",
        background: "rgba(255,255,255,.08)",
        fontSize: "13px",
      }}
    >
      <span>{name}</span>
      <strong>{value}</strong>
    </div>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "12px",
  fontWeight: "800",
  color: "#68719b",
  marginBottom: "7px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "13px 14px",
  borderRadius: "12px",
  border: "1px solid #ddd8f5",
  background: "#faf9ff",
  color: "#20265a",
  fontSize: "14px",
  marginBottom: "16px",
  outline: "none",
};

const primaryButton = {
  flex: 1,
  border: "none",
  borderRadius: "12px",
  padding: "14px 18px",
  background: "linear-gradient(90deg, #6637ff, #b63cff)",
  color: "#ffffff",
  fontWeight: "800",
  cursor: "pointer",
};

const secondaryButton = {
  border: "1px solid #ddd8f5",
  borderRadius: "12px",
  padding: "14px 18px",
  background: "#ffffff",
  color: "#4e3c9d",
  fontWeight: "800",
  cursor: "pointer",
};

export default VirtualLab;