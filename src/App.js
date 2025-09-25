import React, { useState } from "react";
import './App.css';
import SplashScreen from "./components/SplashScreen";
import LearningPathForm from "./components/LearningPathForm";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [learningPath, setLearningPath] = useState(null);

  // Show splash screen first
  if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

  return (
    <div className="App main-app">

      {/* Header */}
      <header className="App-header">
        <div className="header-center">
          <img src="/logo2.png" alt="AI Logo" className="top-logo" />
          <h1 className="fancy-title">JOURNEYGEN</h1>
        </div>

        {/* Top-right navigation */}
        <div className="top-nav">
          <a href="/home" className="nav-link">Home</a>
          <a href="/login" className="nav-link">Login</a>
          <a href="/signup" className="nav-link create-account">Create Account</a>
        </div>
      </header>

      {/* Main body */}
      <div className="app-body">
        {/* Subtitle below JOURNEYGEN */}
        <h2 className="subtitle">Create Your Learning Path</h2>

        {/* Form */}
        <LearningPathForm setLearningPath={setLearningPath} />

        {/* Display generated learning path */}
        {learningPath && (
          <div className="form-board" style={{ marginTop: "30px" }}>
            <h2 className="subtitle">Your Learning Path</h2>
            <ul style={{ color: "white", listStyle: "none", padding: 0, fontSize: "1.1rem" }}>
              {Object.entries(learningPath).map(([key, value]) => (
                <li key={key}><strong>{key}:</strong> {value}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
