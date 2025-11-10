// import { createContext } from "react";
import "./App.css";
import ChildA from "./ChildA";
import ChildB from "./ChildB";
import ChildC from "./ChildC";
import { ThemeContext } from "./Context/ThemeContext";
import { UserContext } from "./Context/userContext";

// Context should start with Capital letter
// const DataContext = createContext();

function App() {
  // const name = "yoshita";
  // const city = "Pune";
  const user = {
    name: "sawera",
    city: "pune",
  };
  const theme = "dark";
  return (
    <>
      <UserContext value={user}>
        <ThemeContext value={theme}>
          <ChildA />
        </ThemeContext>
      </UserContext>

      <ChildB />

      {/* Only ChildC wrapped with Provider */}
      {/* <DataContext.Provider value={{ user }}>
        <ChildC />
      </DataContext.Provider> */}
    </>
  );
}

export default App;
// export { DataContext };
