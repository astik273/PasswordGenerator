import { useCallback, useState } from "react";

export default function Password() {
  const [length, setLength] = useState(8);
  const [numberAllowed,setNumberAllowed]=useState(false)
  const [specialCharacterAllowed,setSpecialCharacterAllowed]=useState(false)

  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numberAllowed) chars+="0123456789"
    if(specialCharacterAllowed) chars+="!@#$%^&*()"
    let newPassword = "";
    for (let i = 0; i < length; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(newPassword);
  },[length,numberAllowed,specialCharacterAllowed,setPassword]);

  return (
    <div
  style={{
    padding: "2rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
    width: "300px",
    margin: "2rem auto",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9"
  }}
>
  <label style={{ display: "block", marginBottom: "1rem" }}>
    <strong>Length: {length}</strong>
    <input
      type="range"
      value={length}
      onChange={(e) => setLength(e.target.value)}
      min="6"
      max="32"
      style={{ width: "100%" }}
    />
  </label>

  <label style={{ display: "block", marginBottom: "1rem" }}>
    <input
      type="checkbox"
      defaultChecked={numberAllowed}
      onChange={() => setNumberAllowed((prev) => !prev)}
    />
    Number Allowed
  </label>

  <label style={{ display: "block", marginBottom: "1rem" }}>
    <input
      type="checkbox"
      defaultChecked={specialCharacterAllowed}
      onChange={() => setSpecialCharacterAllowed((prev) => !prev)}
    />
    Special Characters Allowed
  </label>

  <button
    onClick={generatePassword}
    style={{
      padding: "0.5rem 1rem",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      marginBottom: "1rem"
    }}
  >
    Generate
  </button>

  <p><strong>Password:</strong> {password}</p>
</div>

  );
}
