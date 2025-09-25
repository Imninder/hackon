import React from "react";

function Dashboard({ learningPath }) {
  if (!learningPath) return <div className="dashboard">No path generated yet.</div>;

  return (
    <div className="dashboard">
      <h2>{learningPath.title}</h2>
      <p>Time per day: {learningPath.timePerDay}</p>
      <div className="steps-cards">
        {learningPath.steps.map((step, i) => (
          <div className="step-card" key={i}>
            <span>{i + 1}.</span> {step}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
