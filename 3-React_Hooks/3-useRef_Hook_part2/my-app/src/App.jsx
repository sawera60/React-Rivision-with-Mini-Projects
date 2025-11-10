//useRef Example of interacting with DOM
import { useRef, useState } from "react";
import "./App.css";
import Example2 from "./Example2";

function App() {
  const inputRef = useRef();
  console.log(inputRef);
  const [name, setName] = useState("sawera");
  function handleChange(e) {
    setName(e.target.value);
  }
  function handleReset() {
    setName("");
    inputRef.current.focus(); //mera focus wapis ajayega as we inputRef aik object ha jisky andr current ha or usky andr focus() ha
  }
  function handleColor() {
    inputRef.current.style.color = "red";
  }

  return (
    <>
      <input
        ref={inputRef}
        type="text"
        placeholder="type something here "
        value={name}
        onChange={handleChange}
      />
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleColor}>Change Color</button>

    {/* useRef Example of Storing Previous Value */}
       <Example2/>
    </>
  );

 
}

export default App;
