import React, { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formValid, setFormValid] = useState(false);

  const validateEmail = (value) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setEmailError("Please enter a valid email address");
      setFormValid(false);
    } else {
      setEmailError("");
      setFormValid(password.length >= 6);
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.length < 6) setFormValid(false);
    else setFormValid(emailError === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="input-group">
        <label>Email:</label>
        <input type="email" value={email} onChange={handleEmailChange} />
        {emailError && <p className="error">{emailError}</p>}
      </div>

      <div className="input-group">
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
        />
        {password.length > 0 && password.length < 6 && (
          <p className="error">Password must be at least 6 characters long</p>
        )}
      </div>

      <button type="submit" disabled={!formValid}>
        Submit
      </button>
    </form>
  );
}

export default LoginForm;
