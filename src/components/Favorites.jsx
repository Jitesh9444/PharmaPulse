import { useState } from "react";

const favoriteItems = [
  {
    id: 1,
    name: "Paracetamol",
    type: "Drug",
    category: "Analgesic & Antipyretic",
    icon: "💊",
  },
  {
    id: 2,
    name: "Beta Blockers",
    type: "Study Topic",
    category: "Pharmacology",
    icon: "📚",
  },
  {
    id: 3,
    name: "Tablet Formulation",
    type: "Study Topic",
    category: "Pharmaceutics",
    icon: "🧪",
  },
];

function Favorites() {
  const [favorites, setFavorites] = useState(favoriteItems);

  const removeFavorite = (id) => {
    setFavorites((oldFavorites) =>
      oldFavorites.filter((item) => item.id !== id)
    );
  };

  return (
    <section className="favorites-section">

      <div className="favorites-header">
        <div>
          <span>PERSONALIZED LEARNING</span>

          <h2>⭐ My Favorites</h2>

          <p>
            Keep your important drugs and study topics in one
            quick-access list.
          </p>
        </div>

        <div className="favorites-count">
          {favorites.length}
          <small>Saved</small>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <div>⭐</div>

          <h3>No favorites yet</h3>

          <p>
            Your saved drugs and study topics will appear here.
          </p>
        </div>
      ) : (
        <div className="favorites-grid">

          {favorites.map((item) => (
            <div
              className="favorite-card"
              key={item.id}
            >

              <div className="favorite-card-top">

                <div className="favorite-icon">
                  {item.icon}
                </div>

                <button
                  className="favorite-remove"
                  onClick={() =>
                    removeFavorite(item.id)
                  }
                  title="Remove favorite"
                >
                  ★
                </button>

              </div>

              <span className="favorite-type">
                {item.type}
              </span>

              <h3>{item.name}</h3>

              <p>{item.category}</p>

              <button
                className="favorite-open"
                onClick={() =>
                  window.alert(
                    `${item.name} selected`
                  )
                }
              >
                Open →
              </button>

            </div>
          ))}

        </div>
      )}

      <div className="favorites-tip">
        💡 <strong>Study Tip:</strong>{" "}
        Save the topics you revise frequently so you can find
        them quickly before an exam.
      </div>

    </section>
  );
}

export default Favorites;