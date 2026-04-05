import React, { useState } from "react";
import { registerUser } from "../services/authService";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    password: "",
  });

  const handleChange = ({ target: { name, value } }) =>
    setFormData({ ...formData, [name]: value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(formData);

    if (res.message) {
      alert("User registered successfully!");
      window.location.href = "/login";
    } else {
      alert(JSON.stringify(res));
    }
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Full Name" },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "phone", type: "text", placeholder: "Phone Number" },
    { name: "city", type: "text", placeholder: "City" },
    { name: "password", type: "password", placeholder: "Password" },
  ];

  return (
    <div className="register-page">
      <div className="register-card">
        <h2 className="register-title">Create Your Account</h2>

        <form onSubmit={handleSubmit} className="register-form">
          {fields.map((field) => (
            <input
              key={field.name}
              {...field}
              value={formData[field.name]}
              onChange={handleChange}
              required
            />
          ))}

          <button type="submit" className="register-btn">Register</button>
        </form>

        <p className="register-login-text">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
}

export default Register;