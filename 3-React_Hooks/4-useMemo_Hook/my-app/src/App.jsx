import { useMemo, useState } from "react";
import "./App.css";
import Child from "./Child";

function App() {
  const [add, setAdd] = useState(0);
  const [minus, setMinus] = useState(10);
  const heavyCal = useMemo(() => {
    console.log("heavy cal");
    let result = 0;
    for (let i = 0; i <= 100000; i++) {
      result += i;
    }
    return result + add;
  },[add]);  //here it means k useMemo func yeh keh rha ha k bhai jab sirf addition k andr changes ayengi srf tab hi mai heavy cal ko render krunga srf usi sorrat mai wrna usky ilawa bar bar re-render ni krunga
 
  return (
    <>
      <p>{heavyCal}</p>
      <button onClick={() => setAdd(add + 1)}>Addition {add}</button>
      <button onClick={() => setMinus(minus - 1)}>Subtraction {minus}</button>

      <Child heavyCal={heavyCal}/>
    </>
  );
}

export default App;
