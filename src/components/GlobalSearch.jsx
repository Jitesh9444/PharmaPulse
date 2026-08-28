import { useState } from "react";

const searchData = [
  {
    name: "Paracetamol",
    type: "Drug",
    section: "Drug Explorer",
    target: "tools",
  },
  {
    name: "Metformin",
    type: "Drug",
    section: "Drug Explorer",
    target: "tools",
  },
  {
    name: "Beta Blockers",
    type: "Topic",
    section: "Study",
    target: "study",
  },
  {
    name: "Tablet Formulation",
    type: "Topic",
    section: "Study",
    target: "study",
  },
  {
    name: "MCQ Quiz",
    type: "Tool",
    section: "Quiz",
    target: "quiz",
  },
  {
    name: "Flashcards",
    type: "Tool",
    section: "Study",
    target: "study",
  },
  {
    name: "Pharmacy AI Assistant",
    type: "AI",
    section: "AI Assistant",
    target: "ai",
  },
];

function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const results = searchData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleResultClick = (item) => {
    const element = document.getElementById(item.target);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setShowResults(false);
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        padding: "18px 20px",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: "min(700px, 100%)",
          position: "relative",
        }}
      >
        {/* SEARCH BOX */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "#ffffff",
            border: "2px solid #e4dcff",
            borderRadius: "16px",
            padding: "4px 14px",
            boxShadow: "0 8px 25px rgba(80, 50, 180, 0.12)",
          }}
        >
          <span style={{ fontSize: "20px" }}>🔍</span>

          <input
            type="text"
            value={query}
            placeholder="Search drugs, topics, tools..."
            onFocus={() => setShowResults(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              padding: "13px 5px",
              fontSize: "14px",
              color: "#25265f",
            }}
          />

          {query && (
            <button
              onClick={() => {
                setQuery("");
                setShowResults(false);
              }}
              style={{
                border: "none",
                background: "#eee9ff",
                color: "#6335df",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          )}
        </div>

        {/* SEARCH RESULTS */}

        {showResults && query && (
          <div
            style={{
              position: "absolute",
              top: "62px",
              left: 0,
              right: 0,
              background: "#ffffff",
              borderRadius: "16px",
              padding: "8px",
              boxShadow: "0 18px 45px rgba(40, 25, 100, 0.2)",
              border: "1px solid #e4dcff",
            }}
          >
            {results.length > 0 ? (
              results.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleResultClick(item)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    marginBottom: "4px",
                    border: "none",
                    borderRadius: "12px",
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      fontSize: "20px",
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "#eee9ff",
                      borderRadius: "10px",
                    }}
                  >
                    {item.type === "Drug"
                      ? "💊"
                      : item.type === "AI"
                      ? "🤖"
                      : item.type === "Topic"
                      ? "📚"
                      : "📝"}
                  </span>

                  <span style={{ flex: 1 }}>
                    <strong
                      style={{
                        display: "block",
                        color: "#292d63",
                        fontSize: "14px",
                      }}
                    >
                      {item.name}
                    </strong>

                    <small
                      style={{
                        color: "#8589a5",
                        fontSize: "11px",
                      }}
                    >
                      {item.section}
                    </small>
                  </span>

                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      color: "#6335df",
                      background: "#eee9ff",
                      padding: "5px 8px",
                      borderRadius: "8px",
                    }}
                  >
                    {item.type}
                  </span>
                </button>
              ))
            ) : (
              <div
                style={{
                  padding: "25px",
                  textAlign: "center",
                  color: "#8589a5",
                }}
              >
                🔎 No result found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default GlobalSearch;