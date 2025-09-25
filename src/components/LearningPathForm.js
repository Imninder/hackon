import React, { useState } from "react";

function LearningPathForm({ setLearningPath }) {
  const [formData, setFormData] = useState({
    name: "",
    Qualification: "",
    level: "",
    yearOfStudy: "",
    skills: "",
    preferredJobDomain: "",
    workPreference: "",
    timeperday: ""
  });

  //const handleSubmit = async (e) => {
    //e.preventDefault();
    //try {
      //const res = await fetch("http://localhost:5000/generate", {
        //method: "POST",
//        headers: { "Content-Type": "application/json" },
  //      body: JSON.stringify(formData),
    //  });
      //const data = await res.json();
//      setLearningPath(data.path);
  //  } catch (err) {
    //  console.error(err);
      //setLearningPath({ title: "Error", steps: ["Server not responding"] });
//    }
  //};

//  return (
  //  <form onSubmit={handleSubmit} className="form-container">
    //  <input type="text" placeholder="Your Name" value={formData.name}
      //  onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
    //  <input type="text" placeholder="Topics (comma separated)" value={formData.topics}
      //  onChange={(e) => setFormData({ ...formData, topics: e.target.value })} required />
    //  <input type="text" placeholder="Level (Beginner/Intermediate)" value={formData.level}
      //  onChange={(e) => setFormData({ ...formData, level: e.target.value })} required />
//      <input type="text" placeholder="Time per day (e.g., 1 hour)" value={formData.time}
  //      onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
    //  <button type="submit">Generate Path</button>
    //<form>
  //);
//}

//export default LearningPathForm;
const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLearningPath(formData);
  };

  return (
    
    
      <form onSubmit={handleSubmit} className="form-container">
        {/* Existing fields */}
        <input 
          type="text" 
          name="level" 
          placeholder="Level (Beginner/Intermediate/Advanced)" 
          value={formData.level} 
          onChange={handleChange} 
        />
        <input 
          type="text" 
          name="timePerDay" 
          placeholder="Time per day (in hours)" 
          value={formData.timePerDay} 
          onChange={handleChange} 
        />

        {/* New fields */}
        <input
          type="text"
          name="qualification"
          placeholder="Qualification (12/B.Tech/Diploma)"
          value={formData.qualification}
          onChange={handleChange}
        />
        <input
          type="text"
          name="yearOfStudy"
          placeholder="Year of Study"
          value={formData.yearOfStudy}
          onChange={handleChange}
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills (e.g., Python, JavaScript)"
          value={formData.skills}
          onChange={handleChange}
        />
        <input
          type="text"
          name="preferredJobDomain"
          placeholder="Preferred Job Domain (AI/ML/Web Dev)"
          value={formData.preferredJobDomain}
          onChange={handleChange}
        />
        <input
          type="text"
          name="workPreference"
          placeholder="Work Preference (Remote/On-site/Hybrid)"
          value={formData.workPreference}
          onChange={handleChange}
        />

        <button type="submit">Generate Path</button>
      </form>
    
  );
};

export default LearningPathForm;