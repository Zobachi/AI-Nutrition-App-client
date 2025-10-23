import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "../utils/axiosInstance";

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get("/me"); // backend validates token from cookie
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  if (isAuthenticated === null) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;











// import React, { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";
// import Login from "../pages/Login";
// import { Link } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(null);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/me", {
//           method: "GET",
//           credentials: "include", // send cookies
//         });

//         if (res.ok) {
//           setIsAuthenticated(true);
//         } else {
//           setIsAuthenticated(false);
//         }
//       } catch (err) {
//         console.error("Auth check failed:", err);
//         setIsAuthenticated(false);
//       }
//     };

//     checkAuth();
//   }, []);

//   if (isAuthenticated === null) {
//     return <div>Login...</div>; // or a spinner
//   }

//   return isAuthenticated ? children : <Navigate to="/login" />;
// };

// export default ProtectedRoute;
