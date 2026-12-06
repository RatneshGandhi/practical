import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ onAddUser }) {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const navigate = useNavigate();

  // const handleSubmit = (event) => {
  //   event.preventDefault();
  //   if (!name.trim() || !email.trim()) {
  //     return;
  //   }

  //   onAddUser({ name: name.trim(), email: email.trim() });
  //   setName("");
  //   setEmail("");
  //   // Redirect to the Registered Users page after successful registration
  //   navigate("/users");
  // };

  return (
    <div>
      <h1>Register</h1>
      {/* <h2>Register Page</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Full Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email Address:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <button type="submit">Register User</button>
      </form> */}
    </div>
  );
}

export default Register;


