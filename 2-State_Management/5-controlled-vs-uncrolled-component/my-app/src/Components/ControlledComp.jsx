import React from 'react'
import { useState } from 'react';

function ControlledComp() {
    const [name, setName] = useState("");
  return (
     <div>
      <h2>Controlled Input</h2>
      <input
        type="text"
        value={name} // React controls the value
        onChange={(e) => setName(e.target.value)} // updates state
      />
      <p>Value in state: {name}</p>
    </div>
  )
}

export default ControlledComp
