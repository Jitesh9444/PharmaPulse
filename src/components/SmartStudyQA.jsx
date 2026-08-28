import { useState } from "react";

const studyQuestions = {
  Pharmacology: [
    {
      question: "What are beta blockers?",
      simple:
        "Beta blockers are medicines that block beta-adrenergic receptors. They can reduce heart rate and the workload of the heart.",
      exam:
        "Beta blockers are drugs that antagonize beta-adrenergic receptors. They reduce sympathetic effects such as heart rate and myocardial contractility. Examples include propranolol, atenolol and metoprolol.",
      points: [
        "Block beta-adrenergic receptors",
        "Can decrease heart rate",
        "Can reduce cardiac workload",
        "Examples: propranolol, atenolol and metoprolol",
      ],
    },
    {
      question: "What are hypolipidemic agents?",
      simple:
        "Hypolipidemic agents are medicines used to reduce abnormal levels of cholesterol and triglycerides in the blood.",
      exam:
        "Hypolipidemic agents are drugs used in the management of dyslipidemia. Important groups include statins, fibrates, bile acid sequestrants, niacin and cholesterol absorption inhibitors.",
      points: [
        "Used in dyslipidemia",
        "Statins mainly lower LDL cholesterol",
        "Fibrates mainly reduce triglycerides",
        "Choice depends on the lipid abnormality and patient factors",
      ],
    },
  ],

  Pharmaceutics: [
    {
      question: "What is tablet formulation?",
      simple:
        "Tablet formulation means selecting the drug and suitable ingredients and processing them to produce a tablet with the required quality.",
      exam:
        "Tablet formulation involves selection of the active pharmaceutical ingredient and suitable excipients followed by appropriate manufacturing processes such as mixing, granulation, drying, lubrication and compression.",
      points: [
        "API is the active ingredient",
        "Diluent provides bulk",
        "Binder improves particle adhesion",
        "Disintegrant promotes tablet breakup",
        "Lubricant reduces friction",
      ],
    },
    {
      question: "What is a disintegrant?",
      simple:
        "A disintegrant helps a tablet break into smaller particles after it comes in contact with fluid.",
      exam:
        "Disintegrants are excipients incorporated into tablets to facilitate their breakup into smaller particles after administration, thereby supporting drug release.",
      points: [
        "Promotes tablet disintegration",
        "Supports drug release",
        "Examples include sodium starch glycolate",
        "Used in suitable concentration",
      ],
    },
  ],

  Pharmacognosy: [
    {
      question: "What is senna?",
      simple:
        "Senna is a herbal drug commonly used as a stimulant laxative.",
      exam:
        "Senna consists of the dried leaflets and/or pods of Cassia species and contains sennosides. It is used as a stimulant laxative.",
      points: [
        "Herbal drug",
        "Contains sennosides",
        "Stimulant laxative",
        "Associated with constipation management",
      ],
    },
    {
      question: "What is Digitalis?",
      simple:
        "Digitalis is a medicinal plant source containing important cardiac glycosides.",
      exam:
        "Digitalis consists of leaves of Digitalis species and contains cardiac glycosides. These compounds have important effects on cardiac contractility.",
      points: [
        "Contains cardiac glycosides",
        "Important pharmacognostic drug",
        "Has cardiac activity",
        "Requires careful professional use",
      ],
    },
  ],

  "Pharmaceutical Chemistry": [
    {
      question: "What is paracetamol?",
      simple:
        "Paracetamol is an analgesic and antipyretic drug commonly used for pain and fever.",
      exam:
        "Paracetamol is an analgesic and antipyretic agent. Its molecular formula is C8H9NO2 and it is commonly used for relief of mild to moderate pain and fever.",
      points: [
        "Analgesic",
        "Antipyretic",
        "Molecular formula: C8H9NO2",
        "Used for pain and fever",
      ],
    },
    {
      question: "What is metformin?",
      simple:
        "Metformin is an oral antidiabetic drug belonging to the biguanide class.",
      exam:
        "Metformin is a biguanide antidiabetic agent. It primarily reduces hepatic glucose production and improves insulin sensitivity.",
      points: [
        "Biguanide",
        "Antidiabetic drug",
        "Commonly used in type 2 diabetes",
        "Reduces hepatic glucose production",
      ],
    },
  ],

  "Pharmaceutical Jurisprudence": [
    {
      question: "What is the Drugs and Cosmetics Act?",
      simple:
        "The Drugs and Cosmetics Act is an important Indian law dealing with the regulation of drugs and cosmetics.",
      exam:
        "The Drugs and Cosmetics Act, 1940 provides legal provisions relating to the import, manufacture, distribution and sale of drugs and cosmetics in India.",
      points: [
        "Enacted in 1940",
        "Deals with drugs and cosmetics",
        "Provides regulatory provisions",
        "Important topic in Pharmaceutical Jurisprudence",
      ],
    },
    {
      question: "What is administration of pharmaceutical legislation?",
      simple:
        "Administration means the system of authorities and officers responsible for implementing and enforcing pharmaceutical laws.",
      exam:
        "Administration of pharmaceutical legislation involves central and state authorities, licensing authorities, drug inspectors and testing laboratories responsible for implementation and enforcement.",
      points: [
        "Central authorities",
        "State authorities",
        "Licensing authorities",
        "Drug inspectors",
        "Testing laboratories",
      ],
    },
  ],
};

const quickQuestions = [
  "What are beta blockers?",
  "What is tablet formulation?",
  "What is senna?",
  "What is paracetamol?",
];

function SmartStudyQA() {
  const subjects = Object.keys(studyQuestions);

  const [subject, setSubject] = useState(subjects[0]);
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState(null);
  const [mode, setMode] = useState("simple");
  const [recentQuestions, setRecentQuestions] = useState([]);

  const findQuestion = (text) => {
    const normalized = text.toLowerCase().trim();

    if (!normalized) {
      return null;
    }

    return studyQuestions[subject].find((item) => {
      const words = item.question
        .toLowerCase()
        .split(" ")
        .filter((word) => word.length > 3);

      return words.some((word) =>
        normalized.includes(word)
      );
    });
  };

  const askQuestion = (text = query) => {
    const cleanText = text.trim();

    if (!cleanText) {
      setAnswer({
        error: "Please enter a question first.",
      });
      return;
    }

    const matched = findQuestion(cleanText);

    if (matched) {
      setAnswer(matched);

      setRecentQuestions((old) => [
        cleanText,
        ...old.filter((item) => item !== cleanText),
      ].slice(0, 5));
    } else {
      setAnswer({
        unknown: true,
        question: cleanText,
      });
    }
  };

  const changeSubject = (value) => {
    setSubject(value);
    setQuery("");
    setAnswer(null);
    setRecentQuestions([]);
  };

  const useQuickQuestion = (text) => {
    setQuery(text);
    askQuestion(text);
  };

  return (
    <section className="smart-study-qa">

      {/* HEADER */}
      <div className="study-qa-header">

        <div>
          <span className="study-qa-label">
            SMART LEARNING
          </span>

          <h2>🧠 Smart Study Q&A</h2>

          <p>
            Ask pharmacy questions and switch between simple
            explanations and exam-oriented answers.
          </p>
        </div>

        <div className="study-qa-badge">
          Q&A
        </div>

      </div>

      {/* CONTROLS */}
      <div className="study-qa-controls">

        <div>
          <label>Subject</label>

          <select
            value={subject}
            onChange={(e) =>
              changeSubject(e.target.value)
            }
          >
            {subjects.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Answer Mode</label>

          <div className="qa-mode-buttons">

            <button
              className={
                mode === "simple" ? "active" : ""
              }
              onClick={() => setMode("simple")}
            >
              😊 Simple
            </button>

            <button
              className={
                mode === "exam" ? "active" : ""
              }
              onClick={() => setMode("exam")}
            >
              📝 Exam
            </button>

          </div>
        </div>

      </div>

      {/* QUESTION INPUT */}
      <div className="qa-question-box">

        <div className="qa-input-wrapper">

          <span>❓</span>

          <input
            type="text"
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            placeholder="Ask a pharmacy question..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askQuestion();
              }
            }}
          />

          {query && (
            <button
              onClick={() => {
                setQuery("");
                setAnswer(null);
              }}
            >
              ✕
            </button>
          )}

        </div>

        <button
          className="qa-ask-button"
          onClick={() => askQuestion()}
        >
          Ask Question →
        </button>

      </div>

      {/* QUICK QUESTIONS */}
      <div className="qa-quick">

        <span>Quick questions:</span>

        <div>
          {quickQuestions.map((item) => (
            <button
              key={item}
              onClick={() =>
                useQuickQuestion(item)
              }
            >
              {item}
            </button>
          ))}
        </div>

      </div>

      {/* ANSWER */}
      <div className="qa-answer-card">

        {!answer && (
          <div className="qa-empty">

            <div>📖</div>

            <h3>Ask your first question</h3>

            <p>
              Select a subject, choose your preferred answer
              mode and ask a pharmacy question.
            </p>

          </div>
        )}

        {answer?.error && (
          <div className="qa-error">
            ⚠️ {answer.error}
          </div>
        )}

        {answer?.unknown && (
          <div className="qa-unknown">

            <div>🔎</div>

            <h3>
              Topic not found
            </h3>

            <p>
              This demo does not have an answer for
              <strong> "{answer.question}" </strong>
              yet.
            </p>

            <span>
              Try one of the Quick Questions above.
            </span>

          </div>
        )}

        {answer &&
          !answer.error &&
          !answer.unknown && (
            <div className="qa-answer-content">

              <div className="qa-answer-title">

                <div>
                  <span>
                    {subject}
                  </span>

                  <h3>
                    {answer.question}
                  </h3>
                </div>

                <div className="qa-answer-icon">
                  💡
                </div>

              </div>

              <div className="qa-main-answer">

                <h4>
                  {mode === "simple"
                    ? "😊 Simple Explanation"
                    : "📝 Exam-Oriented Answer"}
                </h4>

                <p>
                  {mode === "simple"
                    ? answer.simple
                    : answer.exam}
                </p>

              </div>

              <div className="qa-points">

                <h4>
                  ⭐ Important Points
                </h4>

                {answer.points.map(
                  (point, index) => (
                    <div
                      className="qa-point"
                      key={index}
                    >
                      <span>
                        {index + 1}
                      </span>

                      <p>{point}</p>
                    </div>
                  )
                )}

              </div>

              <div className="qa-exam-tip">
                🎯 <strong>Exam Tip:</strong>{" "}
                First remember the definition, then
                classification/examples and finally the
                important points.
              </div>

            </div>
          )}

      </div>

      {/* RECENT */}
      {recentQuestions.length > 0 && (
        <div className="qa-history">

          <h3>
            🕘 Recent Questions
          </h3>

          <div>
            {recentQuestions.map(
              (item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    askQuestion(item);
                  }}
                >
                  {item}
                </button>
              )
            )}
          </div>

        </div>
      )}

      <div className="qa-disclaimer">
        ⚠️ <strong>Educational use only.</strong>{" "}
        This feature is a study aid and should not be used
        for diagnosis, prescribing or individualized treatment
        decisions.
      </div>

    </section>
  );
}

export default SmartStudyQA;