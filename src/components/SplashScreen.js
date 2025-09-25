import React, { useEffect } from "react";
import './SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4000); // 4 seconds splash screen
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-screen">
      <div className="logo-container">
        <img src="/logo2.png" alt="AI Learning Logo" className="logo" />
        <h1 className="site-title">AI Learning Path Generator</h1>
      </div>
      <div className="loading-dots">
        <span>.</span><span>.</span><span>.</span>
      </div>
      <p className="welcome-text">“Empower your mind with AI knowledge.”</p>
<h2 className="tagline">Your AI Learning Journey Starts Here!</h2>

      <div className="loading-bar">
        <div className="loading-progress"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
