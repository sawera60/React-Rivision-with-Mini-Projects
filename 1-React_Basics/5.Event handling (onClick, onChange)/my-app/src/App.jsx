import React, { useState } from "react";

function FormExample() {
  const [name, setName] = useState("");

  const handleChange = (e) => setName(e.target.value);

  const handleSubmit = () => {
    alert(`Hello, ${name}! 🎉`);
  };

  return (
    <div>
      <input type="text" onChange={handleChange} placeholder="Enter your name" />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default FormExample;
