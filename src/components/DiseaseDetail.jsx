import BodyExplorer from "../BodyExplorer";

function DiseaseDetail({ disease, onClose, onDrugSelect }) {
  if (!disease) return null;

  return (
    <div className="disease-detail-overlay">

      <div className="disease-detail">

        {/* HEADER */}
        <div
          className="detail-header"
          style={{
            background: `linear-gradient(135deg, ${disease.color}, #161044)`
          }}
        >

          <button
            className="close-detail"
            onClick={onClose}
          >
            ✕
          </button>

          <div className="detail-icon">
            {disease.icon}
          </div>

          <div>
            <p className="detail-category">
              {disease.category}
            </p>

            <h1>{disease.name}</h1>

            <p className="detail-short">
              {disease.shortDescription}
            </p>
          </div>

        </div>


        {/* MAIN CONTENT */}
        <div className="detail-body">

          {/* OVERVIEW */}
          <section className="detail-section overview-box">

            <div className="detail-section-title">
              <span>🩺</span>
              <h2>Overview</h2>
            </div>

            <p>
              {disease.overview}
            </p>

          </section>


          {/* SYMPTOMS */}
          <section className="detail-section">

            <div className="detail-section-title">
              <span>⚠️</span>
              <h2>Signs & Symptoms</h2>
            </div>

            <div className="detail-list-grid">

              {disease.symptoms.map((symptom, index) => (
                <div
                  className="detail-list-card symptom-card"
                  key={index}
                >
                  <span>✓</span>
                  {symptom}
                </div>
              ))}

            </div>

          </section>


          {/* RISK FACTORS */}
          <section className="detail-section">

            <div className="detail-section-title">
              <span>🎯</span>
              <h2>Risk Factors</h2>
            </div>

            <div className="detail-list-grid">

              {disease.riskFactors.map((risk, index) => (
                <div
                  className="detail-list-card risk-card"
                  key={index}
                >
                  <span>◆</span>
                  {risk}
                </div>
              ))}

            </div>

          </section>
{/* ORGANS AFFECTED */}
{(disease.organsAffected || []).map((organ, index) => (
  <div
    className="detail-list-card organ-card"
    key={index}
  >
    <span className="organ-icon" aria-hidden="true">
      
    </span>

    <p>{organ}</p>
  </div>
))}

{/* WARNING SIGNS */}
{disease.warningSigns && (
  <section className="detail-section">
    <div className="detail-section-title">
      <span>⚠️</span>
      <h2>Warning Signs</h2>
    </div>

    <div className="detail-list-grid">
      {disease.warningSigns.map((sign, index) => (
        <div
          className="detail-list-card warning-card"
          key={index}
        >
          <span>⚠️</span>
          <p>{sign}</p>
        </div>
      ))}
    </div>
  </section>
)}

{/* PREVENTION */}
{disease.prevention && (
  <section className="detail-section">
    <div className="detail-section-title">
      <span>🛡️</span>
      <h2>Prevention</h2>
    </div>

    <div className="detail-list-grid">
      {disease.prevention.map((item, index) => (
        <div
          className="detail-list-card prevention-card"
          key={index}
        >
          <span>🛡️</span>
          <p>{item}</p>
        </div>
      ))}
    </div>
  </section>
)}

          {/* INTERACTIVE BODY EXPLORER */}
          <BodyExplorer disease={disease} />


          {/* TREATMENT */}
          <section className="detail-section">

            <div className="detail-section-title">
              <span>💊</span>
              <h2>Treatment & Management</h2>
            </div>

            <div className="treatment-grid">

              {disease.treatment.map((item, index) => (
                <div
                  className="treatment-card"
                  key={index}
                >

                  <div className="treatment-number">
                    {index + 1}
                  </div>

                  <span>
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </section>


          {/* RELATED DRUGS */}
          <section className="detail-section">

            <div className="detail-section-title">
              <span>💊</span>
              <h2>Related Drugs & Medicines</h2>
            </div>

            <div className="drug-tags">

              {disease.relatedDrugs.map((drug, index) => (
  <button
    className="drug-tag"
    key={index}
    type="button"
    onClick={() => onDrugSelect(drug)}
  >
    💊 {drug}
  </button>
))}

            </div>


            <div className="medical-note">

              <strong>
                Educational Note
              </strong>

              <p>
                Drug selection, dose and duration depend on
                the specific clinical condition and should be
                determined by a qualified healthcare professional.
              </p>

            </div>

          </section>


          {/* VIDEO */}
          <section className="detail-section video-section">

            <div className="detail-section-title">
              <span>🎥</span>
              <h2>Learn Visually</h2>
            </div>

            <p>
              Explore educational videos related to{" "}
              <strong>{disease.name}</strong>.
            </p>

            <a
              className="youtube-button"
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                disease.videoSearch
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              ▶ Search Educational Videos on YouTube
            </a>

          </section>


          {/* AI SECTION */}
          <section className="detail-ai">

            <div className="ai-icon">
              🤖
            </div>

            <div>

              <p>
                PHARMAPULSE AI
              </p>

              <h2>
                Have a question about {disease.name}?
              </h2>

              <span>
                Ask our pharmaceutical AI assistant about
                symptoms, drugs, mechanisms and treatment
                information.
              </span>

            </div>

            <button>
              Ask PharmaPulse AI →
            </button>

          </section>

        </div>

      </div>

    </div>
  );
}

export default DiseaseDetail;