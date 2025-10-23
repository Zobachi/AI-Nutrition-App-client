import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../utils/axiosInstance";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/register", { fullName, email, password });
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      alert(error.response?.data?.error || "Signup failed. Try again.");
    }
  };

  return (
    <div className="auth-form">
      <h2>Signup</h2>
      <form onSubmit={HandleSubmit}>
        <label>Full Name:</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <label>Email:</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label>Password:</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Create Account</button>
        <Link to="/login" className="link">
          Login
        </Link>
      </form>
    </div>
  );
};

export default Signup;









// import React from "react";
// import{ useState } from "react";
// import '../styles/Signup.css'; // Assuming you have a CSS file for styling




// const Signup = () => {
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   const HandleSubmit=async(e)=>{
//      e.preventDefault();
//      const registerDetails={fullName, email, password};
//       console.log('registration details:',  registerDetails)
//     try{
//       const response = await fetch('http://localhost:5000/api/register', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(registerDetails),
//          credentials: "include", //  important for cookies storage in browser
               
//       });
      

//       if (response.ok) {
//         const data = await response.json();
//         console.log('Signup successful:', data);
//         // Redirect to login or home page
//         window.location.href = '/login';
//       } else {
//         const errorData = await response.json();
//         console.error('Signup failed:', errorData);
//         alert('Signup failed. Please try again.');
//       }

     
//     } catch (error) {
//     console.error('Error during signup:', error);
//     alert('An error occurred. Please try again later.');
//   }}

//   return (
//     <div className="auth-form">
//       <h2>Signup</h2>
//       <form className="input-form" onSubmit={(e) => {
       
//         // Handle signup logic here
//         HandleSubmit(e);
        
//       }}>
//         <label>Full Name:</label>
//         <input type="text" placeholder="Enter your full name" required value={fullName} onChange={(e) =>setFullName(e.target.value)} />
//         <label>Email:</label>
//         <input type="email" placeholder="Your email here" required value={email} onChange={(e) => setEmail(e.target.value)}/>
//         <label>Password:</label>
//         <input type="password" placeholder="Enter Password" required value={password} onChange={(e) => setPassword (e.target.value)} />
//         <button type="submit">Create Account</button>
//         < a href="/login" className="link">Login</a>
//       </form>
//     </div>
//   );
// };

// export default Signup;




