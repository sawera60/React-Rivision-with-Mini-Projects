import React from "react";

function Child({ heavyCal }) {
  console.log("child component rendered");
  return <div>{heavyCal}</div>;
}

export default React.memo(Child);
