import { useRef } from "react";

function App() {
  const currentRef = useRef(0); //here currentRef is an object bcz useref gives us an object and it has value current
  console.log(currentRef, "currentRef"); // current:0

  function handleClick() {
    //handleclick py click krny sy currentRef k andr jo current value ha usko +1 kr do so initially 0 value ha
    currentRef.current = currentRef.current + 1;
    console.log(currentRef.current);
  }
  return (
    <> 
    
      {/* below we are storing a value without re-rendering it wont display on UI but will store in the backend */}
        {/* below we are accessing the current value from currentRef object and as we know we cant directly access object */}
      <div>count: {currentRef.current}</div>  
      <button onClick={handleClick}>Click</button>
    </>
  );
}

export default App;
