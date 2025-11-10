import React, { useRef } from 'react';

function UnControlledComp() {
  const inputRef = useRef();

  const handleSubmit = () => {
    alert("Input value: " + inputRef.current.value); // directly read from DOM
  };

  return (
    <div>
      <h2>Uncontrolled Input</h2>
      <input type="text" ref={inputRef} />
      <button onClick={handleSubmit}>Show Value</button>
    </div>
  );
}

export default UnControlledComp;
