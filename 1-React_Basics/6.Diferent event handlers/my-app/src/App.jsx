import "./App.css";
import { useState } from "react";
function App() {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    console.log("Input is focused");
  };

  const handleBlur = () => {
    setIsFocused(false);
    console.log("Input lost focus");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Cancelled the default behaviour of form");
  };
  const handleChange = (e) => {
    console.log(e.target.value);
  };
  const handleClick = () => {
    alert("button is clicked");
  };
  const mouseOver = () => {
    alert("i am over the para");
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleChange}></input>
        <button onClick={handleClick}>Click me</button>
        <p onMouseOver={mouseOver}>i am para</p>
        <input
          type="text"
          placeholder="Click here"
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={{
            border: isFocused ? "2px solid green" : "1px solid gray",
            outline: "none",
            padding: "8px",
          }}
        />

        {/* if isFocused is true then run the paragraph tag if not true then ignore everything after && snd render nothing */}
        {isFocused && <p></p>}
      </form>
    </>
  );
}

export default App;
