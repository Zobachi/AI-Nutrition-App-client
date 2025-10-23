import React, { useState } from "react";
import axios from "../utils/axiosInstance";
import VoiceToggle from "../components/VoiceToggle";
import ProtectedRoute from "../components/ProtectedRoute";
import "../styles/AISystem.css";

const AISystem = () => {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("");
  const [condition, setCondition] = useState("");
  const [allergy, setAllergy] = useState("");
  const [duration, setDuration] = useState("");
  const [location, setLocation] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [voiceOn, setVoiceOn] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);


  //  Utility function for speaking text
  const speakText = (text) => {
    const synth = window.speechSynthesis;
    if (voiceOn && synth) {
      const utterance = new SpeechSynthesisUtterance(text);
      synth.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Repeat voice if needed
  const repeatVoice = () => {
    if (recommendation && voiceOn) {
      speakText(recommendation);
    }
  };

  //  Stop speaking
  const handleStop = () => {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      setIsSpeaking(false);
    }
  };

  //  Generate recommendation
  const generateRecommendation = async (e) => {
    e.preventDefault();

    const question = `
      You are a certified virtual dietitian trained in nutritional science and global food diversity.
      Your job is to recommend affordable and locally available foods to a user based on:
      Age: ${age} years, Weight: ${weight} Kg, Allergies: ${allergy || "None"}, 
      Fitness goals: ${goal}, Health conditions: ${condition}, 
      Country of residence: ${location}, Duration: ${duration}.
      Use scientific dietary principles appropriate for each health condition.
      Only recommend foods commonly found in the user’s country.
      Avoid any food the user is allergic to.
      Make the list practical, affordable, and assume shopping is done in local markets.
      Each of the list must start on a new line
      Tailor recommendations to the fitness goal.
      Return a list of 7–10 suitable food items, including:
      - Local food name
      - Preparation method
      - Portion suggestion
      - Reason why it’s recommended
      Format output in a clear, beginner-friendly way.`;

    try {
      const res = await axios.post("/recommendation", { question });
      setRecommendation(res.data.recommendation);

      //  Speak immediately if voice is on
      if (voiceOn) {
        speakText(res.data.recommendation);
      }
    } catch (err) {
      console.error("Error fetching recommendation:", err);
      setRecommendation("Failed to get recommendation");
    }
  };

  return (
    <div className="ai-system-container">
      <h2>AI Nutrition Recommendation System</h2>
      <VoiceToggle voiceOn={voiceOn} setVoiceOn={setVoiceOn} />

      <form className="input-form" onSubmit={generateRecommendation}>
        <label>Age:</label>
        <input
          type="number"
          placeholder="10"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <label>Weight(Kg):</label>
        <input
          type="number"
          placeholder="20"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />

        <label>Health Goal:</label>
        <input
          type="text"
          placeholder="Being healthy"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          required
        />

        <label>Health Condition:</label>
        <input
          type="text"
          placeholder="Headache"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          required
        />

        <label>Allergy (if any):</label>
        <input
          type="text"
          placeholder="Milk"
          value={allergy}
          onChange={(e) => setAllergy(e.target.value)}
        />

        <label>Duration (e.g. 2 months):</label>
        <input
          type="text"
          placeholder="2"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />

        <label>Country:</label>
        <input
          type="text"
          placeholder="Country"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <div className="inputButtons">
          <button type="submit">Get Recommendation</button>
          <button type="button" className="stopVoice" onClick={handleStop}>
            Stop
          </button>
        </div>
      </form>

      {recommendation && (
        <div className="recommendation-box">
          <h3>Recommendation:</h3>
          <p>{recommendation}</p>

          {/* Optional repeat voice button */}
          {voiceOn && (
            <button type="button" onClick={repeatVoice}>
              Repeat Voice
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AISystem;





// import React, { useState } from "react";
// import axios from "../utils/axiosInstance";
// import VoiceToggle from "../components/VoiceToggle";
// import ProtectedRoute from "../components/ProtectedRoute";
// import "../styles/AISystem.css";

// const AISystem = () => {
//   const [age, setAge] = useState("");
//   const [weight, setWeight] = useState("");
//   const [goal, setGoal] = useState("");
//   const [condition, setCondition] = useState("");
//   const [allergy, setAllergy] = useState("");
//   const [duration, setDuration] = useState("");
//   const [location, setLocation] = useState("");
//   const [recommendation, setRecommendation] = useState("");
//   const [voiceOn, setVoiceOn] = useState(true);
//   const [isSpeaking, setIsSpeaking] = useState(false);



//   const handleStop = () => {
//          const synth = window.speechSynthesis; 
//          if (synth.speaking) {
//           window.speechSynthesis.cancel();
//            setIsSpeaking(false); // Update state to reflect that speech has stopped
        
//          }; 




//   const generateRecommendation = async (e) => {
//     e.preventDefault();
  
//      const question = `
//           You are a certified virtual dietitian trained in nutritional science and global food diversity.
//           Your job is to recommend affordable and locally available foods to a user based on:
//           Age: ${age} years, Weight: ${weight} Kg, Allergies: ${allergy || "None"}, 
//           Fitness goals: ${goal}, Health conditions: ${condition}, 
//           Country of residence: ${location}, Duration: ${duration}.
//           Use scientific dietary principles appropriate for each health condition.
//           Only recommend foods commonly found in the user’s country.
//           Avoid any food the user is allergic to.
//           Make the list practical, affordable, and assume shopping is done in local markets.
//          Each of the list must start on a new line
//           Tailor recommendations to the fitness goal.
//           Return a list of 7–10 suitable food items, including:
//           - Local food name
//           - Preparation method
//           - Portion suggestion
//           - Reason why it’s recommended
//           Format output in a clear, beginner-friendly way.`;
//           try {
//             const res = await axios.post("/recommendation", { question });
//             setRecommendation(res.data.recommendation);
//           } catch (err) {
//             console.error("Error fetching recommendation:", err);
//             setRecommendation("Failed to get recommendation");
//           }


//         const speakText = (text) => {
//           const synth = window.speechSynthesis;
//           if (voiceOn && synth) {
//             const utterance = new SpeechSynthesisUtterance(text);
//             synth.speak(utterance);
//           }
//         };

//         const repeatVoice = () => {
//           if (recommendation && voiceOn) {
//             speakText(recommendation);
//           }
//         };
 
//         const handleStop = () => {
//         const synth = window.speechSynthesis; 
//         if (synth.speaking) {
//           window.speechSynthesis.cancel();
//           setIsSpeaking(false); // Update state to reflect that speech has stopped
        
//         }; 

//       };
//     };

//   return (
//     <div className="ai-system-container">
//       <h2>AI Nutrition Recommendation System</h2>
//       <VoiceToggle voiceOn={voiceOn} setVoiceOn={setVoiceOn} />

//       <form className="input-form" onSubmit={generateRecommendation}>
//         <label>Age:</label>
//         <input type="number" placeholder="10" value={age} onChange={(e) => setAge(e.target.value)} required />
//          <label>Weight(Kg):</label>
//          <input type="number" placeholder="20 " value={weight} onChange={(e) => setWeight(e.target.value)} required />
//          <label>Health Goal:</label>
//          <input type="text" placeholder="Being healthy" value={goal} onChange={(e) => setGoal(e.target.value)} required />
//          <label>Health Condition:</label>
//          <input type="text" placeholder="Headache" value={condition} onChange={(e) => setCondition(e.target.value)} required />
//          <label>Allergy (if any):</label>
//          <input type="text" placeholder="Milk" value={allergy} onChange={(e) => setAllergy(e.target.value)} />
//          <label>Duration (e.g. 2 months):</label>
//          <input type="text" placeholder="2" value={duration} onChange={(e) => setDuration(e.target.value)} required />
//          <label>Country:</label>
//          <input type="text" placeholder="Country" value={location} onChange={(e) => setLocation(e.target.value)} required />
//          <div className="inputButtons">
//          <button type="submit">Get Recommendation</button>
//          <button className="stopVoice" onClick={handleStop}>Stop</button>
//          </div>
//       </form>

//       {recommendation && (
//         <div className="recommendation-box">
//           <h3>Recommendation:</h3>
//           <p>{recommendation}</p>
//         </div>
//       )}
//     </div>
//   );
// }
// export default AISystem;













// import React, { useState } from "react";
// import VoiceToggle from "../components/VoiceToggle";
// import "../styles/AISystem.css";
// import ProtectedRoute from "../components/ProtectedRoute";

// const AISystem = () => {
//   const [age, setAge] = useState('');
//   const [weight, setWeight] = useState('');
//   const [goal, setGoal] = useState('');
//   const [condition, setCondition] = useState('');
//   const [allergy, setAllergy] = useState('');
//   const [duration, setDuration] = useState('');
//   const [location, setLocation] = useState('');
//   const [question, setQuestion] = useState('');
//   const [isSpeaking, setIsSpeaking] = useState(false);

//   const [recommendation, setRecommendation] = useState("");
//   const [voiceOn, setVoiceOn] = useState(true);

//   const generateRecommendation = async (e) => {
//       e.preventDefault();
      
//     const question = `
//       You are a certified virtual dietitian trained in nutritional science and global food diversity.
//       Your job is to recommend affordable and locally available foods to a user based on:
//       Age: ${age} years, Weight: ${weight} Kg, Allergies: ${allergy || "None"}, 
//       Fitness goals: ${goal}, Health conditions: ${condition}, 
//       Country of residence: ${location}, Duration: ${duration}.
//       Use scientific dietary principles appropriate for each health condition.
//       Only recommend foods commonly found in the user’s country.
//       Avoid any food the user is allergic to.
//       Make the list practical, affordable, and assume shopping is done in local markets.
//       Tailor recommendations to the fitness goal.
//       Return a list of 7–10 suitable food items, including:
//       - Local food name
//       - Preparation method
//       - Portion suggestion
//       - Reason why it’s recommended
//       Format output in a clear, beginner-friendly way.
//     `;

//        try {
//       const response = await fetch("http://localhost:5000/api/recommendation", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ question }),
//       });
      
// const responseProtect= await fetch("http://localhost:5000/api/protectedRoute", {
//   credentials: "include"   // ✅ always include this
// });


//       const data = await response.json();
//       setRecommendation(data.recommendation);

//       // if (voiceOn && data.recommendation) {
//       //   speakText(data.recommendation);
//       // }
//     } catch (error) {
//       console.error("Error fetching recommendation:", error);
//       setRecommendation("There was an error generating your recommendation.");
//     }
//   };

//   const speakText = (text) => {
//     const synth = window.speechSynthesis;
//     if (voiceOn && synth) {
//       const utterance = new SpeechSynthesisUtterance(text);
//       synth.speak(utterance);
//     }
//   };

//   const repeatVoice = () => {
//     if (recommendation && voiceOn) {
//       speakText(recommendation);
//     }
//  };
 
//  const handleStop = () => {
//     const synth = window.speechSynthesis; 
//     if (synth.speaking) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false); // Update state to reflect that speech has stopped
     
//     }; 
//   }

//   return (
//     <div className="ai-system-container">
//       <h2>AI Nutrition Recommendation System</h2>
//       <VoiceToggle voiceOn={voiceOn} setVoiceOn={setVoiceOn} />

//       <form className="input-form" onSubmit={(e) => {
//         // e.preventDefault();
//         generateRecommendation(e);
//       }}>
//         <label>Age:</label>
//         <input type="number" placeholder="10" value={age} onChange={(e) => setAge(e.target.value)} required />
//         <label>Weight(Kg):</label>
//         <input type="number" placeholder="20 " value={weight} onChange={(e) => setWeight(e.target.value)} required />
//         <label>Health Goal:</label>
//         <input type="text" placeholder="Being healthy" value={goal} onChange={(e) => setGoal(e.target.value)} required />
//         <label>Health Condition:</label>
//         <input type="text" placeholder="Headache" value={condition} onChange={(e) => setCondition(e.target.value)} required />
//         <label>Allergy (if any):</label>
//         <input type="text" placeholder="Milk" value={allergy} onChange={(e) => setAllergy(e.target.value)} />
//         <label>Duration (e.g. 2 months):</label>
//         <input type="text" placeholder="2" value={duration} onChange={(e) => setDuration(e.target.value)} required />
//         <label>Country:</label>
//         <input type="text" placeholder="Country" value={location} onChange={(e) => setLocation(e.target.value)} required />
//         <button type="submit">Get Recommendation</button>
//       </form>

//       {recommendation && (
//         <div className="recommendation-box">
//           <h3>Recommendation:</h3>
//           <p>{recommendation}</p>
//           <button onClick={repeatVoice}>🔁 Repeat Voice</button>
//           <button
//           onClick={handleStop}
          
//           disabled={!isSpeaking}
//           className="bg-red-500 text-white px-4 py-2 rounded"
//         >
//           Stop Speech
//         </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AISystem;