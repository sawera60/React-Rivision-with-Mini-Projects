            
            //useRef Example of Storing Previous Value

import React, { useEffect, useRef, useState } from "react";

function Example2() {
  const [count, setCount] = useState(0);
  const prevCount = useRef(); //using useref for storing prevCount

  //now we want k agr count ki value jo count ho rae hai 0 sy 1 but hum previous value ka record b dekhna chahty hain so for that we need useRef() and we need useEffect taky hum condition daal sken k bai jab jab count variable update ho rha ha tab tab mujy previous count ki tracking b dete rho sath sath and as we know for conditions we use useEffect() and uski dependency array mn hum dal dete hain wo chez
  useEffect(() => {
    prevCount.current = count; //means prevCount.cuurent k andr jo value ha jo k start mai 0 ha usky andr count ki jo b value ai ha update krdo
  }, [count]);
  return (
    <>
      <div>count : {count}</div>
      {/* as we know that prevCount is an object and we can't directly access prevCount */}
      <div>prevCount: {prevCount.current}</div>
      <button onClick={()=>setCount(count + 1)}>Increment Count</button>
    </>
  );
}

export default Example2;
