import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(10);
  const [timer, setTimer]= useState(0);

  //useEffect for simple increment and dependency aray
  useEffect(() => {
    console.log("learning useeffect");
  }, [number]); //empty array means k useeffect sirf aik hi bar run hoga jab hmara page first time render/load hoga
  //number means k jb sirf 

//useeffect for cleanup Function as we know timer br br chlta ha that's why we need setinterval and setinteval is a side effect as we are interacting with outside world and for side effects we use useEffetc() hook
  useEffect(()=>{
   const interval= setInterval(() => {
      setTimer((prev)=>prev+1);  //functional update of setcount because counter is updating again and again and dependetent on previous value
    }, 1000);
    return ()=>{clearInterval(interval)}  //here we are using cleanUp function so that side effects do not stay active even when the component is gone or changes
  },[])
  return (
    <>
      <div>
        <button onClick={() => setCount(count + 1)}> Increment {count} </button>
        <button onClick={() => setNumber(number - 1)}> Decrement {number}</button>
        <p>Timer: {timer}</p>
      </div>
    </>
  );
}

export default App;
