import { useEffect, useState } from "react";

const defaultProgress = {
  topicsCompleted: 12,
  totalTopics: 20,
  quizAttempts: 5,
  bestScore: 80,
  flashcardsReviewed: 18,
  totalFlashcards: 25,
};

function StudentProgress() {
  const [progress, setProgress] = useState(defaultProgress);

  useEffect(() => {
    const savedProgress = localStorage.getItem(
      "pharmapulse_progress"
    );

    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch {
        setProgress(defaultProgress);
      }
    }
  }, []);

  const saveProgress = (updatedProgress) => {
    setProgress(updatedProgress);

    localStorage.setItem(
      "pharmapulse_progress",
      JSON.stringify(updatedProgress)
    );
  };

  const completeTopic = () => {
    const updated = {
      ...progress,
      topicsCompleted: Math.min(
        progress.topicsCompleted + 1,
        progress.totalTopics
      ),
    };

    saveProgress(updated);
  };

  const recordQuiz = () => {
    const demoScore = 80;

    const updated = {
      ...progress,
      quizAttempts: progress.quizAttempts + 1,
      bestScore: Math.max(progress.bestScore, demoScore),
    };

    saveProgress(updated);
  };

  const reviewFlashcard = () => {
    const updated = {
      ...progress,
      flashcardsReviewed: Math.min(
        progress.flashcardsReviewed + 1,
        progress.totalFlashcards
      ),
    };

    saveProgress(updated);
  };

  const resetProgress = () => {
    localStorage.removeItem("pharmapulse_progress");
    setProgress(defaultProgress);
  };

  const topicPercentage = Math.round(
    (progress.topicsCompleted / progress.totalTopics) * 100
  );

  const flashcardPercentage = Math.round(
    (progress.flashcardsReviewed /
      progress.totalFlashcards) *
      100
  );

  const overallPercentage = Math.round(
    (topicPercentage +
      progress.bestScore +
      flashcardPercentage) /
      3
  );

  const performance =
    overallPercentage >= 80
      ? "Excellent"
      : overallPercentage >= 60
      ? "Good Progress"
      : "Keep Learning";

  return (
    <section className="student-progress">
      {/* HEADER */}
      <div className="progress-header">
        <div>
          <span className="progress-label">
            STUDENT ANALYTICS
          </span>

          <h2>📊 Student Progress</h2>

          <p>
            Track your learning, quiz performance and revision
            progress in one place.
          </p>
        </div>

        <div className="progress-badge">
          {overallPercentage}%
        </div>
      </div>

      {/* MAIN SCORE */}
      <div className="overall-progress-card">
        <div className="overall-score">
          <div className="progress-circle">
            <span>{overallPercentage}%</span>
          </div>

          <div>
            <span>OVERALL PERFORMANCE</span>

            <h3>{performance}</h3>

            <p>
              Keep studying and revising regularly to improve
              your score.
            </p>
          </div>
        </div>

        <div className="overall-bar">
          <div
            style={{
              width: `${overallPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="progress-stats">

        <div className="progress-stat-card">
          <div className="stat-icon">📚</div>

          <span>Topics Completed</span>

          <strong>
            {progress.topicsCompleted}
            <small> / {progress.totalTopics}</small>
          </strong>

          <div className="mini-progress">
            <div
              style={{
                width: `${topicPercentage}%`,
              }}
            />
          </div>

          <p>{topicPercentage}% completed</p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon">📝</div>

          <span>Quiz Attempts</span>

          <strong>
            {progress.quizAttempts}
          </strong>

          <p>
            Best Score: {progress.bestScore}%
          </p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-icon">🧠</div>

          <span>Flashcards Reviewed</span>

          <strong>
            {progress.flashcardsReviewed}
            <small> / {progress.totalFlashcards}</small>
          </strong>

          <div className="mini-progress">
            <div
              style={{
                width: `${flashcardPercentage}%`,
              }}
            />
          </div>

          <p>{flashcardPercentage}% reviewed</p>
        </div>

      </div>

      {/* ACTIONS */}
      <div className="progress-actions">

        <button onClick={completeTopic}>
          ✅ Mark Topic Complete
        </button>

        <button onClick={recordQuiz}>
          📝 Record Quiz Attempt
        </button>

        <button onClick={reviewFlashcard}>
          🧠 Review Flashcard
        </button>

        <button
          className="progress-reset"
          onClick={resetProgress}
        >
          🔄 Reset Progress
        </button>

      </div>

      {/* ACHIEVEMENTS */}
      <div className="achievement-section">
        <h3>🏆 Learning Milestones</h3>

        <div className="achievement-grid">

          <div
            className={
              progress.topicsCompleted >= 10
                ? "achievement unlocked"
                : "achievement"
            }
          >
            <div>📚</div>

            <strong>First 10 Topics</strong>

            <span>
              Complete 10 study topics
            </span>
          </div>

          <div
            className={
              progress.quizAttempts >= 5
                ? "achievement unlocked"
                : "achievement"
            }
          >
            <div>🎯</div>

            <strong>Quiz Explorer</strong>

            <span>
              Attempt 5 quizzes
            </span>
          </div>

          <div
            className={
              progress.flashcardsReviewed >= 15
                ? "achievement unlocked"
                : "achievement"
            }
          >
            <div>🧠</div>

            <strong>Revision Master</strong>

            <span>
              Review 15 flashcards
            </span>
          </div>

          <div
            className={
              progress.bestScore >= 80
                ? "achievement unlocked"
                : "achievement"
            }
          >
            <div>🏆</div>

            <strong>80% Club</strong>

            <span>
              Achieve 80% or higher
            </span>
          </div>

        </div>
      </div>

      <div className="progress-note">
        💡 Your progress is stored locally in this browser.
      </div>
    </section>
  );
}

export default StudentProgress;