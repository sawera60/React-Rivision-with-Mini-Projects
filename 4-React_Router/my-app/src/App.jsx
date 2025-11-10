import "./App.css";
import Navbar from "./Components/Navbar";
import About from "./Components/About";
import Home from "./Components/Home";
import Login from "./Components/Login";
import User from "./Components/User";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Route --> Defines which component should load for a given URL.

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar /> <Home />
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <Navbar />
          <Login />
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          {" "}
          <Navbar /> <About />{" "}
        </>
      ),
    },
    //Dynamic Routing below
    {
      path: "/user/:username",
      element: (
        <>
          {" "}
          <Navbar /> <User />{" "}
        </>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
