import { useState } from "react";

const quizData = {
  Pharmacology: [
    {
      question: "Which drug class is commonly used to reduce LDL cholesterol?",
      options: ["Statins", "Antacids", "Antibiotics", "Antihistamines"],
      answer: 0,
      explanation:
        "Statins are important LDL-lowering drugs and inhibit HMG-CoA reductase.",
    },
    {
      question: "Which drug is a beta blocker?",
      options: ["Propranolol", "Metformin", "Omeprazole", "Amoxicillin"],
      answer: 0,
      explanation:
        "Propranolol is a non-selective beta-adrenergic receptor blocker.",
    },
    {
      question: "Metformin belongs to which class?",
      options: ["Biguanide", "Sulfonamide", "Macrolide", "NSAID"],
      answer: 0,
      explanation:
        "Metformin is an oral antidiabetic drug belonging to the biguanide class.",
    },
    {
      question: "Fibrates are particularly useful for reducing:",
      options: [
        "Triglycerides",
        "Blood calcium",
        "Body temperature",
        "Blood oxygen",
      ],
      answer: 0,
      explanation:
        "Fibrates primarily help reduce triglyceride levels.",
    },
    {
      question: "Which receptor is blocked by beta blockers?",
      options: [
        "Beta-adrenergic receptor",
        "Insulin receptor",
        "Histamine H1 receptor",
        "Muscarinic receptor",
      ],
      answer: 0,
      explanation:
        "Beta blockers antagonize beta-adrenergic receptors.",
    },
  ],

  Pharmaceutics: [
    {
      question: "Which excipient is commonly used as a tablet binder?",
      options: ["PVP K30", "Magnesium stearate", "Talc", "Sodium chloride"],
      answer: 0,
      explanation:
        "PVP K30 is commonly used as a binder in tablet formulation.",
    },
    {
      question: "Which excipient helps a tablet break apart after administration?",
      options: ["Disintegrant", "Lubricant", "Binder", "Colorant"],
      answer: 0,
      explanation:
        "Disintegrants promote breakup of tablets into smaller particles.",
    },
    {
      question: "Magnesium stearate is mainly used as a:",
      options: ["Lubricant", "Binder", "Sweetener", "Preservative"],
      answer: 0,
      explanation:
        "Magnesium stearate is commonly used as a tablet lubricant.",
    },
    {
      question: "A tablet is generally classified as a:",
      options: [
        "Solid dosage form",
        "Liquid dosage form",
        "Gaseous dosage form",
        "Semisolid dosage form",
      ],
      answer: 0,
      explanation:
        "Tablets are solid dosage forms prepared by compression or other suitable processes.",
    },
    {
      question: "Which excipient can act as a diluent?",
      options: [
        "Microcrystalline cellulose",
        "Magnesium stearate",
        "PVP K30",
        "Sodium starch glycolate",
      ],
      answer: 0,
      explanation:
        "Microcrystalline cellulose is widely used as a tablet diluent/filler.",
    },
  ],

  "Pharmaceutical Chemistry": [
    {
      question: "What is the molecular formula of paracetamol?",
      options: ["C8H9NO2", "C4H11N5", "C16H19N3O5S", "C6H12O6"],
      answer: 0,
      explanation:
        "Paracetamol has the molecular formula C8H9NO2.",
    },
    {
      question: "Paracetamol is primarily classified as a:",
      options: [
        "Analgesic and antipyretic",
        "Antibiotic",
        "Antacid",
        "Anticoagulant",
      ],
      answer: 0,
      explanation:
        "Paracetamol is commonly used for pain relief and reduction of fever.",
    },
    {
      question: "Metformin belongs to the:",
      options: ["Biguanides", "Penicillins", "Macrolides", "Fibrates"],
      answer: 0,
      explanation:
        "Metformin is a biguanide antidiabetic drug.",
    },
  ],

  Pharmacognosy: [
    {
      question: "Senna is mainly used as a:",
      options: [
        "Stimulant laxative",
        "Antibiotic",
        "Antacid",
        "Antiseptic",
      ],
      answer: 0,
      explanation:
        "Senna contains sennosides and is used as a stimulant laxative.",
    },
    {
      question: "Digitalis contains important:",
      options: [
        "Cardiac glycosides",
        "Alkaloids only",
        "Tannins only",
        "Proteins",
      ],
      answer: 0,
      explanation:
        "Digitalis contains cardiac glycosides with important cardiac effects.",
    },
    {
      question: "Senna is commonly associated with treatment of:",
      options: ["Constipation", "Fever", "Hypertension", "Asthma"],
      answer: 0,
      explanation:
        "Senna is commonly used as a stimulant laxative for constipation.",
    },
  ],

  "Pharmaceutical Jurisprudence": [
    {
      question: "The Drugs and Cosmetics Act in India was enacted in:",
      options: ["1940", "1950", "1960", "1970"],
      answer: 0,
      explanation:
        "The Drugs and Cosmetics Act was enacted in India in 1940.",
    },
    {
      question: "The Drugs and Cosmetics Act regulates:",
      options: [
        "Drugs and cosmetics",
        "Only food",
        "Only hospitals",
        "Only medical colleges",
      ],
      answer: 0,
      explanation:
        "The Act provides legal provisions relating to drugs and cosmetics.",
    },
    {
      question: "Drug inspectors are involved in:",
      options: [
        "Enforcement and inspection",
        "Only drug marketing",
        "Only accounting",
        "Only packaging design",
      ],
      answer: 0,
      explanation:
        "Drug inspectors perform regulatory inspection and enforcement-related duties.",
    },
  ],
};

function QuizSystem() {
  const subjects = Object.keys(quizData);

  const [subject, setSubject] = useState(subjects[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = quizData[subject];
  const currentQuestion = questions[questionIndex];

  const changeSubject = (newSubject) => {
    setSubject(newSubject);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  };

  const selectAnswer = (index) => {
    if (answered) return;

    setSelectedAnswer(index);
    setAnswered(true);

    if (index === currentQuestion.answer) {
      setScore((oldScore) => oldScore + 1);
    }
  };

  const nextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((oldIndex) => oldIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  };

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  return (
    <section className="quiz-system">
      <div className="quiz-header">
        <div>
          <span className="quiz-label">PHARMACY ASSESSMENT</span>

          <h2>📝 MCQ Quiz System</h2>

          <p>
            Test your pharmacy knowledge with subject-wise multiple
            choice questions.
          </p>
        </div>

        <div className="quiz-badge">QUIZ</div>
      </div>

      {/* SUBJECT SELECT */}
      <div className="quiz-subject-bar">
        <div>
          <label>Choose Subject</label>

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
        </div>

        <div className="quiz-progress">
          {!finished
            ? `Question ${questionIndex + 1} / ${questions.length}`
            : "Quiz Completed"}
        </div>
      </div>

      {!finished && (
        <div className="quiz-card">
          <div className="quiz-question-number">
            QUESTION {questionIndex + 1}
          </div>

          <h3>{currentQuestion.question}</h3>

          <div className="quiz-options">
            {currentQuestion.options.map((option, index) => {
              let optionClass = "";

              if (answered) {
                if (index === currentQuestion.answer) {
                  optionClass = "correct";
                } else if (index === selectedAnswer) {
                  optionClass = "wrong";
                }
              }

              return (
                <button
                  key={index}
                  className={`quiz-option ${optionClass}`}
                  onClick={() => selectAnswer(index)}
                >
                  <span>
                    {String.fromCharCode(65 + index)}
                  </span>

                  {option}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={
                selectedAnswer === currentQuestion.answer
                  ? "quiz-feedback correct-feedback"
                  : "quiz-feedback wrong-feedback"
              }
            >
              <strong>
                {selectedAnswer === currentQuestion.answer
                  ? "✅ Correct!"
                  : "❌ Incorrect"}
              </strong>

              <p>{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="quiz-bottom">
            <div>
              Score: <strong>{score}</strong>
            </div>

            {answered && (
              <button
                className="next-question-btn"
                onClick={nextQuestion}
              >
                {questionIndex === questions.length - 1
                  ? "View Result"
                  : "Next Question →"}
              </button>
            )}
          </div>
        </div>
      )}

      {finished && (
        <div className="quiz-result">
          <div className="quiz-result-icon">
            {percentage >= 70
              ? "🏆"
              : percentage >= 40
              ? "👍"
              : "📚"}
          </div>

          <span>QUIZ COMPLETE</span>

          <h3>{percentage}%</h3>

          <p>
            You scored{" "}
            <strong>
              {score} / {questions.length}
            </strong>{" "}
            in {subject}.
          </p>

          <div className="quiz-result-message">
            {percentage >= 70
              ? "Excellent work! Keep revising to maintain your performance."
              : percentage >= 40
              ? "Good attempt. Review the explanations and try again."
              : "Keep studying. Review the topic and retake the quiz."}
          </div>

          <button
            className="restart-quiz-btn"
            onClick={restartQuiz}
          >
            🔄 Retake Quiz
          </button>
        </div>
      )}
    </section>
  );
}

export default QuizSystem;