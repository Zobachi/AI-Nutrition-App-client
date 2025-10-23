import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "../utils/axiosInstance";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const HandleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);
    setSuccessMessage("");

    try {
      const response = await axios.post("/login", { email, password });
      if (response.status === 200) {
        setSuccessMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/"), 1000); // redirect to protected route
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage(
        error.response?.data?.error || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      <form onSubmit={HandleLogin}>
        {errorMessage && <div className="error-message">{errorMessage}</div>}
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <Link to="/signup" className="link">
          Not yet registered? Signup
        </Link>
      </form>
      {successMessage && <div className="success-message">{successMessage}</div>}
    </div>
  );
};

export default Login;











// import React, { useState } from "react";
// import "../index.css";
// import AISystem from "./AISystem";
// import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";


// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [successMessage, setSuccessMessage] = useState("");

//   const HandleLogin = async (e) => {
//      const navigate = useNavigate();
//     e.preventDefault();
//     setErrorMessage("");
//     setLoading(true);
//     setSuccessMessage("");

//     try {
//       const response = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//         credentials: "include",
//       });

//       if (response.ok) {
//         // const data = await response.json();
//         setSuccessMessage("Login successful! Redirecting...");
//         // console.log("Login successful:", data);
//         // navigate("/AISystem");
//       } else {
//         let errorMsg = "Login failed. Please try again.";
//         try {
//           const errorData = await response.json();
//           errorMsg = errorData.error || errorMsg;
//         } catch (_) {}
//         setErrorMessage(errorMsg);
//       }
//     } catch (error) {
//       console.error("Error during login:", error);
//       setErrorMessage("An error occurred. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-form">
//       <h2>Login</h2>
//       <form onSubmit={HandleLogin}>
//         {errorMessage && <div className="error-message">{errorMessage}</div>}
//         <input
//           type="email"
//           placeholder="Email"
//           required
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           required
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit" disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>
//          < a href="/signup" className="link">Not yet registered?    Signup</a>
      
//       </form>
      
//       {successMessage && <div className="success-message">{successMessage}</div>}
    
//     </div>
    
//   );
// };

// export default Login;








// // import React from "react";
// // import { useState } from "react";


// // const Login = () => {

// //   const [email, setEmail] = useState("");
// // const [password, setPassword] = useState("");

// // const HandleLogin =async (e) => {
// //   e.preventDefault();
// //   const loginDetails = { email, password };
// //   console.log('login details:', loginDetails);
// //   try {
// //     const response = await fetch('http://localhost:5000/api/login', {
// //       method: 'POST',
// //       headers: {
// //         'Content-Type': 'application/json',
// //       },
// //       body: JSON.stringify(loginDetails),
// //       credentials: "include", // important for cookies storage in browser
// //     });

// //     if (response.ok) {
// //       const data = await response.json();
// //       console.log('Login successful:', data);
// //       // Redirect to home page or dashboard
// //       window.location.href = '/';
// //     } else {
// //       const errorData = await response.json();
// //       console.error('Login failed:', errorData);
// //       alert('Login failed. Please check your credentials and try again.');
// //     }
// //   } catch (error) {
// //     console.error('Error during login:', error);
// //     alert('An error occurred. Please try again later.');

    

// // }}


// //   return (
// //     <div className="auth-form">
// //       <h2>Login</h2>
// //       <form  onSubmit={(e) => {
       
// //         // Handle login logic here
// //         HandleLogin(e)
       
// //         // Add your login logic here, such as API calls

// //       }}>
// //         <div className="error-message"></div>
// //         <input type="email" placeholder="Email" required value = {email} onChange={(e) => setEmail(e.target.value)} />
// //         <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword (e.target.value)}/>
// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;
