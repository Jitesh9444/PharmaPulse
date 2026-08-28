import { useState } from "react";

const flashcards = {
  Pharmacology: [
    {
      front: "What are Beta Blockers?",
      back: "Drugs that block beta-adrenergic receptors and generally reduce heart rate and cardiac workload.",
    },
    {
      front: "What are Hypolipidemic Agents?",
      back: "Drugs used to reduce abnormal blood lipid levels such as cholesterol and triglycerides.",
    },
    {
      front: "What is Metformin?",
      back: "A biguanide antidiabetic drug commonly used in type 2 diabetes.",
    },
    {
      front: "What are Fibrates mainly used for?",
      back: "They are particularly useful for lowering triglyceride levels.",
    },
  ],

  Pharmaceutics: [
    {
      front: "What is a Tablet?",
      back: "A tablet is a solid dosage form containing one or more active ingredients, usually prepared by compression.",
    },
    {
      front: "What is a Binder?",
      back: "A binder helps powder particles adhere together during tablet granulation and compression.",
    },
    {
      front: "What is a Disintegrant?",
      back: "A disintegrant helps a tablet break apart after administration.",
    },
    {
      front: "What is a Lubricant?",
      back: "A lubricant reduces friction during tablet manufacturing and helps prevent sticking.",
    },
  ],

  Pharmacognosy: [
    {
      front: "What is Senna?",
      back: "Senna is a herbal drug containing sennosides and is commonly used as a stimulant laxative.",
    },
    {
      front: "What does Digitalis contain?",
      back: "Digitalis contains important cardiac glycosides.",
    },
    {
      front: "What is the main use of Senna?",
      back: "It is commonly used as a stimulant laxative for constipation.",
    },
  ],

  "Pharmaceutical Chemistry": [
    {
      front: "What is the formula of Paracetamol?",
      back: "The molecular formula of paracetamol is C8H9NO2.",
    },
    {
      front: "What is Paracetamol?",
      back: "An analgesic and antipyretic drug commonly used for pain and fever.",
    },
    {
      front: "What class does Metformin belong to?",
      back: "Metformin belongs to the biguanide class of antidiabetic drugs.",
    },
  ],

  "Pharmaceutical Jurisprudence": [
    {
      front: "When was the Drugs and Cosmetics Act enacted?",
      back: "The Drugs and Cosmetics Act was enacted in India in 1940.",
    },
    {
      front: "What does the Drugs and Cosmetics Act regulate?",
      back: "It provides legal provisions concerning the import, manufacture, distribution and sale of drugs and cosmetics.",
    },
    {
      front: "Who performs drug inspection?",
      back: "Drug inspectors perform regulatory inspection and enforcement-related duties.",
    },
  ],
};

function FlashcardSystem() {
  const subjects = Object.keys(flashcards);

  const [subject, setSubject] = useState(subjects[0]);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = flashcards[subject];
  const currentCard = cards[cardIndex];

  const changeSubject = (value) => {
    setSubject(value);
    setCardIndex(0);
    setFlipped(false);
  };

  const nextCard = () => {
    setCardIndex((current) =>
      current === cards.length - 1 ? 0 : current + 1
    );
    setFlipped(false);
  };

  const previousCard = () => {
    setCardIndex((current) =>
      current === 0 ? cards.length - 1 : current - 1
    );
    setFlipped(false);
  };

  const shuffleCard = () => {
    const randomIndex = Math.floor(Math.random() * cards.length);

    setCardIndex(randomIndex);
    setFlipped(false);
  };

  return (
    <section className="flashcard-system">
      <div className="flashcard-header">
        <div>
          <span className="flashcard-label">
            QUICK REVISION
          </span>

          <h2>🧠 Flashcards</h2>

          <p>
            Revise important pharmacy concepts quickly using
            interactive question-and-answer cards.
          </p>
        </div>

        <div className="flashcard-badge">
          REVISION
        </div>
      </div>

      <div className="flashcard-controls">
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

        <div className="flashcard-counter">
          Card {cardIndex + 1} / {cards.length}
        </div>
      </div>

      <div className="flashcard-area">
        <button
          className="flashcard-nav"
          onClick={previousCard}
          aria-label="Previous card"
        >
          ←
        </button>

        <button
          className={`flashcard ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped((value) => !value)}
        >
          <div className="flashcard-inner">

            <div className="flashcard-front">
              <span>QUESTION</span>

              <h3>{currentCard.front}</h3>

              <p>
                Click the card to reveal the answer
              </p>
            </div>

            <div className="flashcard-back">
              <span>ANSWER</span>

              <h3>{currentCard.back}</h3>

              <p>
                Click to see the question again
              </p>
            </div>

          </div>
        </button>

        <button
          className="flashcard-nav"
          onClick={nextCard}
          aria-label="Next card"
        >
          →
        </button>
      </div>

      <div className="flashcard-actions">
        <button onClick={shuffleCard}>
          🔀 Shuffle
        </button>

        <button
          onClick={() => setFlipped((value) => !value)}
        >
          🔄 Flip Card
        </button>
      </div>

      <div className="flashcard-tip">
        💡 <strong>Revision Tip:</strong> Try answering the
        question yourself before flipping the card.
      </div>
    </section>
  );
}

export default FlashcardSystem;