import React from "react";

function Child({ handleClick }) {
  console.log("child Re-rendered");
  return (
    <>
      <button onClick={handleClick}>Click me</button>
    </>
  );
}

export default React.memo(Child);
