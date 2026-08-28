import { useState } from "react";

const knowledgeBase = [
  {
    keywords: ["paracetamol", "acetaminophen"],
    title: "Paracetamol",
    category: "Analgesic & Antipyretic",
    answer:
      "Paracetamol is commonly used to reduce fever and relieve mild to moderate pain.",
    points: [
      "Analgesic",
      "Antipyretic",
      "Commonly used for pain and fever",
      "Dose and suitability depend on the patient and product",
    ],
  },
  {
    keywords: ["beta blocker", "beta blockers", "propranolol"],
    title: "Beta Blockers",
    category: "Cardiovascular Pharmacology",
    answer:
      "Beta blockers reduce the effects of beta-adrenergic stimulation and can decrease heart rate and cardiac workload.",
    points: [
      "Block beta-adrenergic receptors",
      "Can reduce heart rate",
      "Examples include propranolol and atenolol",
      "Used in several cardiovascular conditions",
    ],
  },
  {
    keywords: ["metformin"],
    title: "Metformin",
    category: "Antidiabetic",
    answer:
      "Metformin is an oral antidiabetic drug belonging to the biguanide class.",
    points: [
      "Biguanide",
      "Commonly used in type 2 diabetes",
      "Reduces hepatic glucose production",
      "Improves insulin sensitivity",
    ],
  },
  {
    keywords: ["tablet", "tablet formulation"],
    title: "Tablet Formulation",
    category: "Pharmaceutics",
    answer:
      "Tablets are solid dosage forms prepared using an active pharmaceutical ingredient and suitable excipients.",
    points: [
      "API provides the therapeutic effect",
      "Diluent provides bulk",
      "Binder improves particle adhesion",
      "Disintegrant helps tablet breakup",
      "Lubricant reduces manufacturing friction",
    ],
  },
  {
    keywords: ["senna"],
    title: "Senna",
    category: "Pharmacognosy",
    answer:
      "Senna is a herbal drug containing sennosides and is commonly used as a stimulant laxative.",
    points: [
      "Herbal drug",
      "Contains sennosides",
      "Stimulant laxative",
      "Commonly associated with constipation",
    ],
  },
  {
    keywords: ["digitalis"],
    title: "Digitalis",
    category: "Pharmacognosy",
    answer:
      "Digitalis is a medicinal plant source associated with cardiac glycosides.",
    points: [
      "Contains cardiac glycosides",
      "Important pharmacognostic drug",
      "Has significant cardiac effects",
      "Requires careful professional use",
    ],
  },
  {
    keywords: ["drugs and cosmetics act", "pharmaceutical jurisprudence"],
    title: "Drugs and Cosmetics Act",
    category: "Pharmaceutical Jurisprudence",
    answer:
      "The Drugs and Cosmetics Act, 1940 provides legal provisions relating to drugs and cosmetics in India.",
    points: [
      "Enacted in 1940",
      "Deals with drugs and cosmetics",
      "Includes regulatory requirements",
      "Important topic in Pharmaceutical Jurisprudence",
    ],
  },
];

const suggestions = [
  "What is paracetamol?",
  "Explain beta blockers",
  "What is metformin?",
  "Explain tablet formulation",
];

function PharmacyAIAssistant() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState(null);
  const [history, setHistory] = useState([]);

  const findAnswer = (text) => {
    const normalized = text.toLowerCase().trim();

    if (!normalized) {
      return {
        type: "error",
        message: "Please enter a pharmacy-related question.",
      };
    }

    const matched = knowledgeBase.find((item) =>
      item.keywords.some((keyword) =>
        normalized.includes(keyword)
      )
    );

    if (!matched) {
      return {
        type: "unknown",
        title: "Let's search another way",
        answer:
          "I don't have a matching topic in this educational demo database yet.",
        points: [
          "Try asking about paracetamol",
          "Try asking about beta blockers",
          "Try asking about metformin",
          "Try asking about tablet formulation",
        ],
      };
    }

    return {
      type: "answer",
      ...matched,
    };
  };

  const askAssistant = (text = query) => {
    const result = findAnswer(text);

    setResponse(result);

    if (text.trim()) {
      setHistory((oldHistory) => [
        {
          question: text,
          answer: result.title || "Pharmacy Assistant",
        },
        ...oldHistory,
      ].slice(0, 5));
    }
  };

  const useSuggestion = (text) => {
    setQuery(text);
    askAssistant(text);
  };

  const clearAssistant = () => {
    setQuery("");
    setResponse(null);
    setHistory([]);
  };

  return (
    <section className="pharmacy-ai">
      <div className="pharmacy-ai-header">
        <div>
          <span className="pharmacy-ai-label">
            SMART PHARMACY
          </span>

          <h2>🤖 Pharmacy AI Assistant</h2>

          <p>
            Ask pharmacy-related questions and explore concise,
            student-friendly educational information.
          </p>
        </div>

        <div className="ai-status">
          <span></span>
          Educational AI
        </div>
      </div>

      <div className="pharmacy-ai-layout">

        {/* LEFT */}
        <div className="ai-chat-card">

          <div className="ai-chat-top">
            <div className="ai-avatar">
              🤖
            </div>

            <div>
              <strong>PharmaPulse Assistant</strong>
              <span>Ready to help you learn</span>
            </div>
          </div>

          <div className="ai-input-area">

            <textarea
              rows="4"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask something like: What is paracetamol?"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  askAssistant();
                }
              }}
            />

            <button
              className="ai-ask-btn"
              onClick={() => askAssistant()}
            >
              Ask Assistant →
            </button>

          </div>

          <div className="ai-suggestions">
            <span>Try asking:</span>

            <div>
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => useSuggestion(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div className="ai-response-card">

          {!response && (
            <div className="ai-empty">

              <div className="ai-empty-icon">
                🧠
              </div>

              <h3>How can I help?</h3>

              <p>
                Ask a pharmacy question to get an educational
                explanation.
              </p>

            </div>
          )}

          {response?.type === "error" && (
            <div className="ai-error">
              ⚠️ {response.message}
            </div>
          )}

          {response &&
            response.type !== "error" && (
              <div className="ai-answer">

                <div className="ai-answer-header">
                  <div>
                    <span>
                      {response.category || "PHARMACY"}
                    </span>

                    <h3>
                      {response.title}
                    </h3>
                  </div>

                  <div className="ai-answer-icon">
                    💊
                  </div>
                </div>

                <div className="ai-main-answer">
                  <h4>📖 Explanation</h4>

                  <p>
                    {response.answer}
                  </p>
                </div>

                <div className="ai-key-points">
                  <h4>⭐ Key Points</h4>

                  {response.points.map(
                    (point, index) => (
                      <div
                        className="ai-point"
                        key={index}
                      >
                        <span>{index + 1}</span>
                        <p>{point}</p>
                      </div>
                    )
                  )}
                </div>

                <div className="ai-disclaimer">
                  ⚠️ <strong>Educational information only.</strong>
                  {" "}
                  This assistant is a demo learning tool and
                  should not be used for diagnosis, prescribing,
                  dosing decisions or treatment changes.
                </div>

              </div>
            )}

        </div>

      </div>

      {/* HISTORY */}
      {history.length > 0 && (
        <div className="ai-history">

          <div className="ai-history-header">
            <h3>🕘 Recent Questions</h3>

            <button onClick={clearAssistant}>
              Clear
            </button>
          </div>

          <div className="ai-history-list">
            {history.map((item, index) => (
              <div
                className="ai-history-item"
                key={index}
              >
                <span>Q</span>

                <div>
                  <strong>{item.question}</strong>
                  <small>{item.answer}</small>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </section>
  );
}

export default PharmacyAIAssistant;