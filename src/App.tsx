
import React, { useState } from "react";
import InputField from "./components/IntputField";

export default function App() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  return (

    <div className="p-6 max-w-lg mx-auto space-y-6 bg-gray-50">
      <InputField
        label="Name"
        placeholder="Type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        clearable
        helperText="Controlled input example"
      />

      <InputField
        label="Password"
        placeholder="Enter password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        passwordToggle
        invalid={password.length > 0 && password.length < 6}
        errorMessage="Password must be at least 6 characters"
      />

      <InputField
        label="Loading state"
        placeholder="Wait…"
        loading
        variant="filled"
      />

      <InputField
        label="Uncontrolled example"
        placeholder="I manage my own state"
        helperText="No value prop passed"
      />
    </div>
  );
}

