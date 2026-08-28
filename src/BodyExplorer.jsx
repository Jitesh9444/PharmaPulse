import { useState } from "react";

function BodyExplorer({ disease }) {
  const [selectedPart, setSelectedPart] = useState(null);

  const organInfo = {
    brain: {
      name: "Brain",
      icon: "🧠",
      title: "Brain & Addiction",
      effect:
        "Addiction can affect the brain's reward, motivation, memory and decision-making pathways.",
      points: [
        "Changes in reward pathways",
        "Strong craving and compulsive behaviour",
        "Difficulty with impulse control",
        "Changes in mood and motivation"
      ]
    },

    heart: {
      name: "Heart",
      icon: "❤️",
      title: "Heart & Addiction",
      effect:
        "Some substances can influence cardiovascular function and may increase cardiovascular risk.",
      points: [
        "Changes in heart rate",
        "Changes in blood pressure",
        "Possible cardiovascular stress",
        "Risk varies with substance and exposure"
      ]
    },

    lungs: {
      name: "Lungs",
      icon: "🫁",
      title: "Lungs & Substance Exposure",
      effect:
        "Respiratory effects depend on the substance, route of exposure and individual health.",
      points: [
        "Airway irritation may occur",
        "Breathing problems may develop",
        "Smoking-related exposure can damage lung tissue",
        "Respiratory risk varies by substance"
      ]
    },

    liver: {
      name: "Liver",
      icon: "🫀",
      title: "Liver & Medicines",
      effect:
        "The liver plays an important role in metabolism and processing of many medicines and substances.",
      points: [
        "Drug metabolism occurs in the liver",
        "Some substances can stress liver function",
        "Interactions may affect drug metabolism",
        "Effects depend on the substance and exposure"
      ]
    },

    kidneys: {
      name: "Kidneys",
      icon: "🫘",
      title: "Kidneys & Medicines",
      effect:
        "The kidneys help remove many medicines and metabolic waste products from the body.",
      points: [
        "Important role in drug elimination",
        "Some substances may affect kidney function",
        "Kidney function can influence drug clearance",
        "Clinical effects depend on the substance"
      ]
    },

    nervous: {
      name: "Nervous System",
      icon: "⚡",
      title: "Nervous System",
      effect:
        "Substances affecting the nervous system may influence sensation, movement, mood and behaviour.",
      points: [
        "Changes in alertness",
        "Mood and behavioural changes",
        "Changes in coordination",
        "Effects vary according to the substance"
      ]
    }
  };

  const bodyParts = Object.entries(organInfo);

  return (
    <div className="body-explorer">

      {/* HEADER */}

      <div className="body-explorer-heading">

        <div>
          <span>INTERACTIVE MEDICAL VISUAL</span>

          <h3>
            How {disease?.name} Can Affect the Body
          </h3>

          <p>
            Select an organ to explore its educational
            connection with the disease.
          </p>
        </div>

        <div className="body-live">
          ● LIVE EXPLORER
        </div>

      </div>


      {/* MAIN */}

      <div className="body-explorer-layout">


        {/* HUMAN BODY */}

        <div className="body-model">

          <div className="body-model-glow"></div>

          <div className="body-person">

            <div className="body-head"></div>

            <div className="body-neck"></div>

            <div className="body-torso">

              <button
                className="organ-hotspot brain"
                onClick={() => setSelectedPart(organInfo.brain)}
                aria-label="Explore Brain"
              >
                🧠
              </button>

              <button
                className="organ-hotspot heart"
                onClick={() => setSelectedPart(organInfo.heart)}
                aria-label="Explore Heart"
              >
                ❤️
              </button>

              <button
                className="organ-hotspot lungs"
                onClick={() => setSelectedPart(organInfo.lungs)}
                aria-label="Explore Lungs"
              >
                🫁
              </button>

            </div>

            <div className="body-arm left"></div>
            <div className="body-arm right"></div>

            <div className="body-leg left"></div>
            <div className="body-leg right"></div>

          </div>

          <div className="body-label">
            HUMAN BODY
          </div>

        </div>


        {/* ORGAN CARDS */}

        <div className="organ-grid">

          {bodyParts.map(([id, part]) => (

            <div
              className={`organ-card ${
                selectedPart?.name === part.name
                  ? "organ-card-active"
                  : ""
              }`}
              key={id}
            >

              <div className="organ-icon">
                {part.icon}
              </div>

              <div>

                <h4>
                  {part.name}
                </h4>

                <p>
                  {part.effect}
                </p>

              </div>

              <button
                onClick={() => setSelectedPart(part)}
              >
                Explore →
              </button>

            </div>

          ))}

        </div>

      </div>


      {/* SELECTED ORGAN DETAIL */}

      {selectedPart && (

        <div className="organ-detail-panel">

          <div className="organ-detail-icon">
            {selectedPart.icon}
          </div>

          <div className="organ-detail-content">

            <div className="organ-detail-label">
              PHARMA BODY INSIGHT
            </div>

            <h3>
              {selectedPart.title}
            </h3>

            <p>
              {selectedPart.effect}
            </p>

            <div className="organ-detail-points">

              {selectedPart.points.map((point, index) => (

                <div
                  className="organ-detail-point"
                  key={index}
                >
                  <span>✓</span>
                  {point}
                </div>

              ))}

            </div>

          </div>

          <button
            className="organ-detail-close"
            onClick={() => setSelectedPart(null)}
          >
            ✕
          </button>

        </div>

      )}

    </div>
  );
}

export default BodyExplorer;