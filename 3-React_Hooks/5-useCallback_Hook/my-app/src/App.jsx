import { useCallback, useState } from "react";
import "./App.css";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);
  const [minus, setMinus] = useState(100);
  //here we wrap the whole function with useCallback() taky react ko yeh na lgy k function re-create ho rha ha
  const handleClick = useCallback(() => {
    console.log("button clicked");
  }, [minus]);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increment {count}</button>
      <button onClick={() => setMinus(minus - 1)}>Decrement {minus}</button>
      {/* we are passing handleclick as a prop below */}
      <Child handleClick={handleClick} />
    </>
  );
}

export default App;
