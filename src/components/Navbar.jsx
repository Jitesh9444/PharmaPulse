function Navbar() {
  return (
    <nav className="main-navbar">
      <div className="navbar-container">

        <div className="navbar-logo">
          <span className="navbar-logo-icon">⚕️</span>

          <div>
            <strong>PharmaPulse</strong>
            <small>Smart Pharmacy</small>
          </div>
        </div>

        <div className="navbar-links">
          <button>🏠 Home</button>
          <button>💊 Pharmacy Tools</button>
          <button>📚 Study</button>
          <button>📝 Quiz</button>
          <button>🤖 AI</button>
          <button>📊 Progress</button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;