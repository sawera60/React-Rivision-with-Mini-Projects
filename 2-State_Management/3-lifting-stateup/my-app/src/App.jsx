
 import Child from "./Child";
function App() {

  function getData(data){
    console.log(data)
  }
  // Lifting stateup means passing data from child to parent 
  return (
    <>
     <h1>Hi i am parent </h1>
     {/* below we are receiving data  from child */}
  <Child getData= {getData}/>
    </>
  )
}

export default App
