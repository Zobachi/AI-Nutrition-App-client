import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AISystem from "./pages/AISystem";
import ProtectedRoute from "./components/ProtectedRoute";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Protected Route */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AISystem />
            </ProtectedRoute>
          }/>
      </Routes>
    </Router>
  );
}

export default App;












