import { useReducer } from "react";
import "./App.css";

function App() {
  const initialState = {
    count: 0,
  };
  const reducerFn = (state, action) => {
    console.log(state, "state");
    console.log(action, "action");
  };

  const [state, dispatch] = useReducer(reducerFn, initialState);
  return (
    <>
      <div>
        {/* yahn py hum action dispatch kr rhy hain which is increment */}
        <button onClick={() => dispatch({ type: "Increment" })}>
          Increment
        </button>
        <button onClick={() => dispatch({ type: "Decrement" })}>
          Increment
        </button>
        <button onClick={() => dispatch({ type: "Decrement" })}>Reset</button>{" "}
        <br />
        {state.count}
      </div>
    </>
  );
}

export default App;
