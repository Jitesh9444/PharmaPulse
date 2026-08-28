import "./App.css";
import { useState } from "react";

import diseases from "./data/diseases";
import DiseaseDetail from "./components/DiseaseDetail";
import DrugExplorer from "./components/DrugExplorer";
import StandardsExplorer from "./components/StandardsExplorer";
import VirtualLab from "./components/VirtualLab";
import DilutionCalculator from "./components/DilutionCalculator";
import DoseCalculator from "./components/DoseCalculator";
import DrugInteractionChecker from "./components/DrugInteractionChecker";
import PrescriptionSimulator from "./components/PrescriptionSimulator";
import StudyMode from "./components/StudyMode";
import QuizSystem from "./components/QuizSystem";
import FlashcardSystem from "./components/FlashcardSystem";
import StudentProgress from "./components/StudentProgress";
import PharmacyAIAssistant from "./components/PharmacyAIAssistant";
import SmartDrugSearch from "./components/SmartDrugSearch";
import SmartStudyQA from "./components/SmartStudyQA";
import Navbar from "./components/Navbar";
import GlobalSearch from "./components/GlobalSearch";
import StudentProfile from "./components/StudentProfile";
import Favorites from "./components/Favorites";
import manikantaPhoto from "./assets/manikanta.jpg";



function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState(null);
const [aiOpen, setAiOpen] = useState(false);
const [aiQuestion, setAiQuestion] = useState("");
const [aiAnswer, setAiAnswer] = useState("");
const [studyMode, setStudyMode] = useState("easy");
const [selectedDrug, setSelectedDrug] = useState(null);

  return (
    
  
   <div className={darkMode ? "app dark-mode" : "app"}>
      <Navbar />
       <GlobalSearch />
      <div id="home"></div>

      {/* NAVBAR */}



      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">
          <p className="small-title">WELCOME TO THE FUTURE OF PHARMA</p>

          <h1>
            PHARMA<span>PULSE</span>
          </h1>

          <h2>AI Driven. Science Proven. Health Focused.</h2>

          <p className="hero-text">
            Explore diseases, discover medicines, understand drug standards,
            chemical structures and get intelligent pharmaceutical insights.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Diseases →
            </button>

            <button
  className="secondary-btn"
  onClick={() => setAiOpen(true)}
>
  Ask AI Assistant ✦
</button>
          </div>
        </div>


        {/* HUMAN BODY VISUAL */}
        <div className="human-body">

          <div className="body-glow"></div>

          <div className="body-figure">
            🧍
          </div>

          <div className="organ heart">
            ❤️
            <span>Heart</span>
          </div>

          <div className="organ brain">
            🧠
            <span>Brain</span>
          </div>

          <div className="organ lungs">
            🫁
            <span>Lungs</span>
          </div>

          <div className="organ stomach">
            🫃
            <span>Digestive System</span>
          </div>

        </div>

      </section>


      {/* STATISTICS */}
      <section className="stats">

        <div className="stat-card">
          <strong>1000+</strong>
          <span>Drugs</span>
        </div>

        <div className="stat-card">
          <strong>500+</strong>
          <span>Diseases</span>
        </div>

        <div className="stat-card">
          <strong>250+</strong>
          <span>Standards</span>
        </div>

        <div className="stat-card">
          <strong>AI</strong>
          <span>Smart Assistant</span>
        </div>

      </section>


      {/* DISEASES */}
      <section className="section">

        <div className="section-heading">
          <div>
            <p>EXPLORE MEDICAL KNOWLEDGE</p>
            <h2>Diseases Explorer</h2>
          </div>

          <button>View All →</button>
        </div>


        <div className="disease-grid">
          </div>
  

          <div className="disease-card addiction">

  <div className="disease-image">🧠</div>

  <h3>Addiction</h3>

  <p>
    Learn about addiction, symptoms, effects, risk factors and
    treatment approaches.
  </p>

  <button
    onClick={() =>
      setSelectedDisease(
        diseases.find(
          (disease) => disease.id === "addiction"
        )
      )
    }
  >
    Explore Disease →
  </button>

</div>


          <div className="disease-card diabetes">
            <div className="disease-image">🩸</div>
            <h3>Diabetes</h3>
            <p>
              Understand blood glucose, symptoms, complications and
              commonly used medicines.
            </p>
            <button onClick={() => setSelectedDisease(diseases.find(d => d.id === "diabetes"))}>
  Explore Disease
</button>
          </div>


         <div className="disease-card ringworm">
  <div className="disease-image">🍃</div>

  <h3>Ringworm</h3>

  <p>
    Explore fungal infection, symptoms, transmission and
    antifungal therapy.
  </p>

  <button
    onClick={() =>
      setSelectedDisease(
        diseases.find((disease) => disease.id === "ringworm")
      )
    }
  >
    Explore Disease →
  </button>
</div>


          <div className="disease-card cancer">
            <div className="disease-image">🧬</div>
            <h3>Cancer</h3>
            <p>
              Learn about abnormal cell growth, warning signs and
              major treatment categories.
            </p>
           <button
  onClick={() =>
    setSelectedDisease(
      diseases.find((disease) => disease.id === "cancer")
    )
  }
>
  Explore Disease →
</button>
</div>
      </section>
{/* DRUG EXPLORER */}

<DrugExplorer
  selectedDrug={selectedDrug}
  onDrugSelect={setSelectedDrug}
/>

<StandardsExplorer />
{/* PHARMACEUTICAL STANDARDS */}

<StandardsExplorer />

      {/* TOOLS */}
      <section className="section tools-section">

        <div className="section-heading">
          <div>
            <p>SMART PHARMACEUTICAL TOOLS</p>
            <h2>Powerful Tools & AI Features</h2>
          </div>
        </div>


        <div className="tools-grid">

          <div className="tool-card">
            <div className="tool-icon">💊</div>
            <h3>Drug Interaction</h3>
            <p>Explore possible interactions between medicines.</p>
          </div>

          <div className="tool-card">
            <div className="tool-icon">🧮</div>
            <h3>Dose Calculator</h3>
            <p>Educational dose calculations based on parameters.</p>
          </div>

          <div className="tool-card">
            <div className="tool-icon">⚗️</div>
            <h3>Chemical Explorer</h3>
            <p>Explore chemical formulas and molecular structures.</p>
          </div>

          <div className="tool-card">
            <div className="tool-icon">🧠</div>
            <h3>Disease Predictor</h3>
            <p>Educational symptom-based disease exploration.</p>
          </div>

          <div className="tool-card">
            <div className="tool-icon">🛡️</div>
            <h3>Treatment Advisor</h3>
            <p>Explore evidence-based treatment categories.</p>
          </div>

          <div
  className="tool-card ai-tool"
  onClick={() => setAiOpen(true)}
>
            <div className="tool-icon">🤖</div>
            <h3>AI Assistant</h3>
            <p>Ask questions related to drugs and pharmacy.</p>
          </div>

        </div>

      </section>


      {/* DRUG OF THE DAY */}
      <section className="drug-section">

        <div className="drug-info">

          <p>FEATURED MEDICINE</p>

          <h2>Drug of the Day</h2>

          <h1>Paracetamol</h1>

          <span className="badge">
            Analgesic • Antipyretic
          </span>

          <div className="formula">
            C₈H₉NO₂
          </div>

          <p>
            A commonly studied analgesic and antipyretic medicine.
            Detailed pharmaceutical information will be added in the
            Drug Explorer phase.
          </p>

          <button className="primary-btn">
            Explore Drug →
          </button>

        </div>


        <div className="chemical-visual">

          <div className="molecule">
            ⚗️
          </div>

          <div className="molecule-label">
            <strong>Paracetamol</strong>
            <span>Molecular Weight: 151.16 g/mol</span>
          </div>

        </div>

      </section>

<VirtualLab />
<DilutionCalculator />
<DoseCalculator />
<DrugInteractionChecker />
<PrescriptionSimulator />
<section id="study">
 <section id="study">
  <StudyMode />
</section>
</section>
<section id="quiz">
  <section id="quiz">
  <QuizSystem />
</section>
</section>
<FlashcardSystem />
<StudentProgress />
<StudentProfile />
<Favorites />
<section id="ai">
<section id="ai">
  <PharmacyAIAssistant />
</section>
</section>
<SmartDrugSearch />
<SmartStudyQA />
<Navbar />


      {/* LEADERS */}
      <section className="leaders-section">

        <div className="section-heading">
          <div>
            <p>PHARMAPULSE PROJECT TEAM</p>
            <h2>Our Leaders</h2>
          </div>
        </div>


       

      <div className="leader-card">
  <div className="leader-photo">
    <img
      src="/jitesh.jpg"
      alt="Jitesh Kr. Gupta"
    />
  </div>

  <span>LEADER</span>
  <h3>Jitesh Kr. Gupta</h3>
</div>

          <div className="leader-card">
            <div className="leader-photo">👤</div>
            <span>LEADER</span>
            <h3>Md. Sarfraj</h3>
          </div>

          <div className="leader-card">
  <div className="leader-photo">
    <img
      src={manikantaPhoto}
      alt="Manikanta Parsad"/>
  </div>

  <span>LEADER</span>

  <h3>Manikanta Parsad</h3>
</div>

      </section>


      {/* AI PREVIEW */}
      <section className="ai-preview">

        <div>
          <p>PHARMAPULSE AI</p>
          <h2>Your Pharmaceutical AI Assistant 🤖</h2>

          <p>
            Ask questions about medicines, drug classes, mechanisms,
            chemical structures, diseases and pharmaceutical standards.
          </p>
        </div>

      <button
  className="primary-btn"
  onClick={() => setAiOpen(true)}
>
  Open AI Assistant →
</button>

      </section>

{/* AI ASSISTANT POPUP */}
{aiOpen && (
  <div className="ai-modal-overlay">
    <div className="ai-modal">

      <button
        className="ai-modal-close"
        onClick={() => setAiOpen(false)}
      >
        ×
      </button>

      <div className="ai-modal-icon">
        🤖
      </div>

      <p className="ai-modal-label">PHARMAPULSE AI</p>

      <h2>AI Pharmaceutical Assistant</h2>

      <p className="ai-modal-description">
        Ask questions about medicines, diseases, drug classes,
        mechanisms, uses and pharmaceutical standards.
      </p>

      <textarea
        value={aiQuestion}
        onChange={(e) => setAiQuestion(e.target.value)}
        placeholder="Example: What is the mechanism of action of Metformin?"
        rows="4"
      />
<div className="study-mode-buttons">

  <button
    type="button"
    className={studyMode === "easy" ? "study-mode active" : "study-mode"}
    onClick={() => setStudyMode("easy")}
  >
    🟢 Easy
  </button>

  <button
    type="button"
    className={studyMode === "exam" ? "study-mode active" : "study-mode"}
    onClick={() => setStudyMode("exam")}
  >
    🟡 Exam
  </button>

  <button
    type="button"
    className={studyMode === "advanced" ? "study-mode active" : "study-mode"}
    onClick={() => setStudyMode("advanced")}
  >
    🔴 Advanced
  </button>

</div>
      <button
        className="ai-ask-btn"
        onClick={() => {
          if (!aiQuestion.trim()) {
            setAiAnswer("Please enter a question first.");
            return;
          }
const knowledgeBase = {
  metformin: {
    name: "Metformin",
    className: "Biguanide",
    formula: "C₄H₁₁N₅",
    mechanism:
      "Metformin mainly decreases hepatic glucose production and improves insulin sensitivity.",
    uses: "Type 2 diabetes mellitus and blood glucose control.",
    adverse:
      "Common adverse effects include nausea, diarrhoea and abdominal discomfort."
  },

  paracetamol: {
    name: "Paracetamol",
    className: "Analgesic & Antipyretic",
    formula: "C₈H₉NO₂",
    mechanism:
      "Paracetamol produces analgesic and antipyretic effects mainly through central mechanisms.",
    uses: "Relief of mild to moderate pain and reduction of fever.",
    adverse:
      "Usually well tolerated at recommended doses; overdose can cause serious liver toxicity."
  },

  amoxicillin: {
    name: "Amoxicillin",
    className: "Penicillin Antibiotic",
    formula: "C₁₆H₁₉N₃O₅S",
    mechanism:
      "Amoxicillin inhibits bacterial cell-wall synthesis.",
    uses:
      "Used for susceptible bacterial infections such as selected respiratory and other infections.",
    adverse:
      "Common adverse effects include nausea, diarrhoea and allergic reactions."
  }
};
const findDrug = Object.keys(knowledgeBase).find((drug) =>
  question.includes(drug)
);

if (findDrug) {
  const drug = knowledgeBase[findDrug];

  if (
    question.includes("mechanism") ||
    question.includes("action") ||
    question.includes("moa")
  ) {
    setAiAnswer(
      `${drug.name} — Mechanism of Action\n\n${drug.mechanism}`
    );
  } else if (
    question.includes("use") ||
    question.includes("uses") ||
    question.includes("indication")
  ) {
    setAiAnswer(
      `${drug.name} — Uses\n\n${drug.uses}`
    );
  } else if (
    question.includes("adverse") ||
    question.includes("side effect")
  ) {
    setAiAnswer(
      `${drug.name} — Adverse Effects\n\n${drug.adverse}`
    );
  } else if (
    question.includes("formula") ||
    question.includes("chemical formula")
  ) {
    setAiAnswer(
      `${drug.name} — Chemical Formula\n\n${drug.formula}`
    );
  } else if (
    question.includes("class") ||
    question.includes("classification")
  ) {
    setAiAnswer(
      `${drug.name} — Drug Class\n\n${drug.className}`
    );
  } else {
    setAiAnswer(
      `${drug.name}\n\n` +
      `Class: ${drug.className}\n\n` +
      `Chemical Formula: ${drug.formula}\n\n` +
      `Mechanism: ${drug.mechanism}\n\n` +
      `Uses: ${drug.uses}\n\n` +
      `Adverse Effects: ${drug.adverse}`
    );
  }

  return;
}
          const question = aiQuestion.toLowerCase();
          
    console.log("Study Mode:", studyMode);
console.log("Mode Instruction:", modeInstruction);      
let modeInstruction = "";

if (studyMode === "easy") {
  modeInstruction =
    "Explain in very easy language. Use simple words, short points, and an easy example.";
} else if (studyMode === "exam") {
  modeInstruction =
    "Give an exam-oriented answer with headings, definition, classification if relevant, mechanism, uses, adverse effects, and important exam points.";
} else if (studyMode === "advanced") {
  modeInstruction =
    "Give a detailed professional pharmacy explanation with mechanism, pharmacological effects, therapeutic uses, adverse effects, precautions, and important scientific details.";
}
         if (question.includes("metformin")) {
  if (
    question.includes("mechanism") ||
    question.includes("action") ||
    question.includes("moa")
  ) {
    setAiAnswer(
      "Metformin is a biguanide antidiabetic medicine. It mainly decreases hepatic glucose production and improves insulin sensitivity."
    );
  } else if (
    question.includes("use") ||
    question.includes("used")
  ) {
    setAiAnswer(
      "Metformin is mainly used to help control blood glucose levels in type 2 diabetes, along with appropriate diet and lifestyle measures."
    );
  } else if (
    question.includes("adverse") ||
    question.includes("side effect")
  ) {
    setAiAnswer(
      "Common adverse effects of Metformin include nausea, diarrhoea and abdominal discomfort. Gastrointestinal effects are among the most common."
    );
  } else {
    setAiAnswer(
      "Metformin is a biguanide antidiabetic medicine used mainly for type 2 diabetes. It reduces hepatic glucose production and improves insulin sensitivity."
    );
  }

} else if (question.includes("paracetamol")) {

  if (
    question.includes("mechanism") ||
    question.includes("action") ||
    question.includes("moa")
  ) {
    setAiAnswer(
      "Paracetamol is an analgesic and antipyretic medicine. Its exact mechanism is complex, but it mainly produces pain-relieving and fever-reducing effects through central mechanisms."
    );
  } else if (
    question.includes("use") ||
    question.includes("used")
  ) {
    setAiAnswer(
      "Paracetamol is commonly used to relieve mild to moderate pain and reduce fever."
    );
  } else if (
    question.includes("adverse") ||
    question.includes("side effect")
  ) {
    setAiAnswer(
      "Paracetamol is generally well tolerated at recommended doses. Excessive doses can cause serious liver injury."
    );
  } else {
    setAiAnswer(
      "Paracetamol is an analgesic and antipyretic medicine commonly used for pain relief and reduction of fever."
    );
  }

} else if (question.includes("amoxicillin")) {

  if (
    question.includes("mechanism") ||
    question.includes("action") ||
    question.includes("moa")
  ) {
    setAiAnswer(
      "Amoxicillin is a penicillin antibiotic. It works by interfering with bacterial cell-wall synthesis, which leads to bacterial cell damage."
    );
  } else if (
    question.includes("use") ||
    question.includes("used")
  ) {
    setAiAnswer(
      "Amoxicillin is used to treat certain bacterial infections when the bacteria are susceptible to the antibiotic."
    );
  } else if (
    question.includes("adverse") ||
    question.includes("side effect")
  ) {
    setAiAnswer(
      "Common adverse effects of Amoxicillin can include nausea, diarrhoea and skin reactions. Allergic reactions can occur in susceptible individuals."
    );
  } else {
    setAiAnswer(
      "Amoxicillin is a penicillin-class antibiotic used against susceptible bacterial infections."
    );
  }

} else if (
  question.includes("diabetes") ||
  question.includes("diabetic")
) {

  setAiAnswer(
    "Diabetes is a metabolic disorder characterized by abnormally high blood glucose levels. Management may include lifestyle modification, monitoring and appropriate medicines depending on the type of diabetes."
  );

} else if (
  question.includes("pharmacopoeia") ||
  question.includes("pharmacopoeia") ||
  question.includes("ip") ||
  question.includes("usp") ||
  question.includes("bp")
) {

  setAiAnswer(
    "A pharmacopoeia is an official collection of standards and specifications used to help assess the identity, purity, quality and strength of medicines and pharmaceutical substances."
  );

} else if (
  question.includes("analgesic") ||
  question.includes("antipyretic")
) {

  setAiAnswer(
    "An analgesic is a medicine used to relieve pain, while an antipyretic is used to reduce fever. Some medicines, such as paracetamol, have both analgesic and antipyretic properties."
  );

} else if (
  question.includes("drug interaction") ||
  question.includes("interaction")
) {

  setAiAnswer(
    "A drug interaction occurs when one medicine, food or substance changes the effect of another medicine. The clinical importance depends on the medicines involved and the individual patient."
  );

} else if (
  question.includes("adverse effect") ||
  question.includes("side effect")
) {

  setAiAnswer(
    "An adverse effect is an unwanted or harmful effect associated with the use of a medicine. The type and severity depend on the drug, dose and individual factors."
  );
  } else if (
  question.includes("2 marks") ||
  question.includes("2 mark")
) {
  setAiAnswer(
    "📚 2-MARK EXAM MODE\n\n" +
    "Answer in short and direct points.\n\n" +
    "• Give the definition.\n" +
    "• Mention one or two important examples.\n" +
    "• Write the key mechanism or main use.\n\n" +
    "💡 Exam Tip: Keep the answer short and use keywords."
  );

} else if (
  question.includes("5 marks") ||
  question.includes("5 mark")
) {
  setAiAnswer(
    "📚 5-MARK EXAM MODE\n\n" +
    "Answer Format:\n\n" +
    "1. Definition\n" +
    "2. Classification / Examples\n" +
    "3. Mechanism of Action\n" +
    "4. Therapeutic Uses\n" +
    "5. Important Adverse Effects\n\n" +
    "💡 Exam Tip: Use headings and bullet points for better presentation."
  );

} else if (
  question.includes("10 marks") ||
  question.includes("10 mark")
) {
  setAiAnswer(
    "📚 10-MARK EXAM MODE\n\n" +
    "Answer Format:\n\n" +
    "1. Introduction / Definition\n" +
    "2. Classification with suitable examples\n" +
    "3. Detailed Mechanism of Action\n" +
    "4. Pharmacological Effects\n" +
    "5. Therapeutic Uses\n" +
    "6. Adverse Effects\n" +
    "7. Contraindications / Precautions\n" +
    "8. Important Exam Points\n\n" +
    "💡 Exam Tip: Use clear headings, diagrams where appropriate and underline important keywords."
  );
} else if (
  question.includes("beta blocker") ||
  question.includes("beta blockers")
) {
  setAiAnswer(
    "BETA BLOCKERS FOR ANGINA\n\n" +
    "Definition: Beta blockers are medicines that reduce the effects of adrenaline on the heart.\n\n" +
    "Mechanism: They decrease heart rate and myocardial contractility, which reduces cardiac oxygen demand.\n\n" +
    "Examples: Propranolol, Metoprolol, Atenolol.\n\n" +
    "Uses: They are commonly used in the management of chronic stable angina and hypertension.\n\n" +
    "Adverse Effects: Bradycardia, hypotension, fatigue and bronchospasm may occur.\n\n" +
    "Exam Point: Beta blockers help in angina mainly by reducing myocardial oxygen demand."
  );

} else if (
  question.includes("classification") ||
  question.includes("classify")
) {
  setAiAnswer(
    "For an exam-oriented classification, mention the drug class first and then give suitable examples. " +
    "If you specify the topic, such as antihypertensive drugs, antibiotics or hypolipidemic agents, " +
    "I can provide a classification with examples."
  );

} else if (
  question.includes("mechanism of action") ||
  question.includes("mechanism")
) {
  setAiAnswer(
    "MECHANISM OF ACTION\n\n" +
    "The mechanism of action describes how a medicine produces its pharmacological effect. " +
    "For an exam answer, write the main target, the important physiological effect and the final therapeutic effect.\n\n" +
    "Ask me the drug name for a drug-specific mechanism of action."
  );

} else if (
  question.includes("pharmacology")
) {
  setAiAnswer(
    "PHARMACOLOGY ANSWER FORMAT\n\n" +
    "For an exam-oriented pharmacology answer, use this order:\n\n" +
    "1. Definition\n" +
    "2. Classification\n" +
    "3. Mechanism of action\n" +
    "4. Pharmacological effects\n" +
    "5. Therapeutic uses\n" +
    "6. Adverse effects\n" +
    "7. Important examples\n\n" +
    "This format makes the answer easier to revise and remember."
  );
} else {

  setAiAnswer(
    "I can provide educational information about medicines, diseases, drug classes, mechanisms of action, uses, adverse effects and pharmaceutical standards. Try asking about Metformin, Paracetamol, Amoxicillin, diabetes or pharmacopoeias."
  );


          }
        }}
      >
        Ask PharmaPulse AI →
      </button>

      {aiAnswer && (
        <div className="ai-answer-box">
          <span>🤖 AI RESPONSE</span>
          <p>{aiAnswer}</p>
        </div>
      )}

    </div>
  </div>
)}

{selectedDisease && (
  <DiseaseDetail
    disease={selectedDisease}
    onClose={() => setSelectedDisease(null)}
    onDrugSelect={setSelectedDrug}
  />
)}

      {/* FOOTER */}
      <footer>

        <div>
          <h2>PHARMA<span>PULSE</span></h2>
          <p>AI Powered Pharmaceutical Companion</p>
        </div>

        <p>
          © 2026 PharmaPulse • Built for Pharmaceutical Education
        </p>

      </footer>

    </div>
  );
}

export default App;
