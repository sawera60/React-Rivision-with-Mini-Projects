import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)   // passing number as initial value
  const [allValues, setAllValues]= useState({firstname:"sawera", lastname: "sajid"}) //passing array as initial value in usestate
  const handleClick=()=>{
  setAllValues({...allValues, lastname: "shoaib"})  //we make a copy using spread operator and we sayin purani value mny rkhni hai or sth hi lastname ki value update kr deni ha 
  }
 
  return (
    <>
      <h1>UseState Hook</h1>
      <div >
        {/* below is the direct update of usestate() */}
        {/* increment */}
        <button onClick={() => setCount((count) => count + 1)}> Increment </button>
       {/* Decrement */}
       <button onClick={()=>setCount(count-1)}>Decrement </button>
       <p>Current value is {count}</p>

       {/* using array */}
       <p>Hello my first name  is {allValues.firstname} and my second name is {allValues.lastname}</p>
       <button onclick={handleClick}>Update</button>
      </div>
     
    </>
  )
}

export default App
