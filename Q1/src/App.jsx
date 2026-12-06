import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import RegisteredUsers from "./pages/RegisteredUsers.jsx";

function App() {
  // Store registered users in state so Register and RegisteredUsers share data
  const [users, setUsers] = useState([
    { id: 1, name: "Aarav Sharma", email: "aarav@example.com" },
    { id: 2, name: "Priya Patel", email: "priya@example.com" },
  ]);

  const handleAddUser = (newUser) => {
    setUsers((prevUsers) => [
      ...prevUsers,
      { id: Date.now(), ...newUser },
    ]);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <h1>React Router Navigation Demo</h1>

        {/* Navigation links between pages */}
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/users">Registered Users</NavLink>
        </nav>

        {/* Route definitions */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/register"
            element={<Register onAddUser={handleAddUser} />}
          />
          <Route
            path="/users"
            element={<RegisteredUsers users={users} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
