import { useState } from "react";

const studyData = {
  Pharmacology: {
    "Beta Blockers": {
      easy: "Beta blockers reduce the effects of adrenaline on the heart. They can decrease heart rate and blood pressure.",
      exam:
        "Beta blockers are drugs that block beta-adrenergic receptors. They decrease heart rate, myocardial contractility and renin release. Examples include propranolol, atenolol and metoprolol.",
      points: [
        "Block β-adrenergic receptors",
        "Decrease heart rate",
        "Decrease cardiac workload",
        "Examples: Propranolol, Atenolol, Metoprolol",
      ],
    },

    "Hypolipidemic Agents": {
      easy: "Hypolipidemic drugs reduce abnormal levels of lipids such as cholesterol and triglycerides in the blood.",
      exam:
        "Hypolipidemic agents are drugs used to reduce plasma lipids. Major groups include statins, fibrates, bile acid sequestrants, niacin and cholesterol absorption inhibitors.",
      points: [
        "Reduce cholesterol and/or triglycerides",
        "Statins are important LDL-lowering drugs",
        "Fibrates mainly reduce triglycerides",
        "Used in dyslipidemia",
      ],
    },
  },

  Pharmaceutics: {
    "Tablet Formulation": {
      easy: "A tablet is a solid dosage form prepared by compressing a mixture of active drug and suitable excipients.",
      exam:
        "Tablet formulation involves selection of the drug and suitable excipients followed by processes such as mixing, granulation, drying, lubrication and compression.",
      points: [
        "Active pharmaceutical ingredient",
        "Diluent",
        "Binder",
        "Disintegrant",
        "Lubricant",
        "Compression",
      ],
    },

    "Capsules": {
      easy: "Capsules are solid dosage forms in which the drug is enclosed inside a hard or soft shell.",
      exam:
        "Capsules are solid dosage forms in which medicinal substances are enclosed in a suitable gelatin or polymeric shell. They may be hard or soft capsules.",
      points: [
        "Hard gelatin capsules",
        "Soft gelatin capsules",
        "Contain powders, granules or liquids",
        "Easy to swallow",
      ],
    },
  },

  "Pharmaceutical Chemistry": {
    "Paracetamol": {
      easy: "Paracetamol is an analgesic and antipyretic drug used for pain and fever.",
      exam:
        "Paracetamol is an analgesic and antipyretic agent. Its molecular formula is C8H9NO2. It is commonly used for relief of mild to moderate pain and fever.",
      points: [
        "Analgesic",
        "Antipyretic",
        "Formula: C8H9NO2",
        "Used for pain and fever",
      ],
    },

    "Metformin": {
      easy: "Metformin is an oral antidiabetic drug mainly used in type 2 diabetes.",
      exam:
        "Metformin is a biguanide antidiabetic agent. It primarily reduces hepatic glucose production and improves insulin sensitivity.",
      points: [
        "Biguanide",
        "Antidiabetic drug",
        "Used mainly in type 2 diabetes",
        "Reduces hepatic glucose production",
      ],
    },
  },

  Pharmacognosy: {
    "Digitalis": {
      easy: "Digitalis is a medicinal plant source containing cardiac glycosides.",
      exam:
        "Digitalis leaves contain cardiac glycosides such as digoxin-related compounds. They have important effects on cardiac contractility.",
      points: [
        "Biological source: Digitalis species",
        "Contains cardiac glycosides",
        "Important medicinal plant",
        "Associated with cardiac activity",
      ],
    },

    "Senna": {
      easy: "Senna is a herbal drug commonly used as a stimulant laxative.",
      exam:
        "Senna consists of the dried leaflets and pods of Cassia species. It contains sennosides and is used as a stimulant laxative.",
      points: [
        "Stimulant laxative",
        "Contains sennosides",
        "Herbal drug",
        "Used for constipation",
      ],
    },
  },

  "Pharmaceutical Jurisprudence": {
    "Drug and Cosmetics Act": {
      easy: "The Drugs and Cosmetics Act regulates the import, manufacture, distribution and sale of drugs and cosmetics in India.",
      exam:
        "The Drugs and Cosmetics Act, 1940 provides legal provisions for regulating the import, manufacture, distribution and sale of drugs and cosmetics in India.",
      points: [
        "Passed in 1940",
        "Regulates drugs and cosmetics",
        "Controls import and manufacture",
        "Provides legal standards and requirements",
      ],
    },

    "Administration of the Act": {
      easy: "Administration involves authorities and officers responsible for implementing and enforcing drug laws.",
      exam:
        "Administration of pharmaceutical legislation involves central and state authorities, licensing authorities, inspectors and testing laboratories responsible for implementation and enforcement.",
      points: [
        "Central authorities",
        "State authorities",
        "Licensing authorities",
        "Drug inspectors",
        "Testing laboratories",
      ],
    },
  },
};

function StudyMode() {
  const subjects = Object.keys(studyData);

  const [subject, setSubject] = useState(subjects[0]);
  const [topic, setTopic] = useState(
    Object.keys(studyData[subjects[0]])[0]
  );
  const [mode, setMode] = useState("easy");

  const topics = Object.keys(studyData[subject]);
  const currentTopic = studyData[subject][topic];

  const changeSubject = (value) => {
    setSubject(value);

    const firstTopic = Object.keys(studyData[value])[0];
    setTopic(firstTopic);
  };

  return (
    <section className="study-mode">
      <div className="study-header">
        <div>
          <span className="study-label">PHARMACY LEARNING SYSTEM</span>

          <h2>📚 Study Mode</h2>

          <p>
            Learn pharmacy topics in simple language and quickly switch
            to exam-oriented answers.
          </p>
        </div>

        <div className="study-badge">STUDY</div>
      </div>

      <div className="study-layout">
        {/* LEFT PANEL */}
        <div className="study-control-card">
          <h3>🎯 Select Topic</h3>

          <label>Subject</label>

          <select
            value={subject}
            onChange={(e) => changeSubject(e.target.value)}
          >
            {subjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Topic</label>

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            {topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Learning Mode</label>

          <div className="study-mode-buttons">
            <button
              className={mode === "easy" ? "active" : ""}
              onClick={() => setMode("easy")}
            >
              😊 Easy
            </button>

            <button
              className={mode === "exam" ? "active" : ""}
              onClick={() => setMode("exam")}
            >
              📝 Exam
            </button>
          </div>

          <div className="study-tip">
            💡 <strong>Study Tip</strong>
            <p>
              First understand the topic in Easy Mode, then switch to
              Exam Mode for revision.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="study-content-card">
          <div className="study-topic-header">
            <div>
              <span>{subject}</span>
              <h3>{topic}</h3>
            </div>

            <div className="study-mode-indicator">
              {mode === "easy" ? "😊 EASY MODE" : "📝 EXAM MODE"}
            </div>
          </div>

          <div className="study-explanation">
            <h4>
              {mode === "easy"
                ? "📖 Simple Explanation"
                : "📝 Exam-Oriented Answer"}
            </h4>

            <p>
              {mode === "easy"
                ? currentTopic.easy
                : currentTopic.exam}
            </p>
          </div>

          <div className="important-points">
            <h4>⭐ Important Points</h4>

            <div className="points-grid">
              {currentTopic.points.map((point, index) => (
                <div className="study-point" key={index}>
                  <span>{index + 1}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="study-footer-note">
            📌 <strong>Quick Revision:</strong> Read the important
            points once after studying the explanation.
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudyMode;