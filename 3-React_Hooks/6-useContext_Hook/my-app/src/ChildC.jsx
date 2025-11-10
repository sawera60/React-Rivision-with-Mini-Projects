// import React, { useContext } from 'react'
import { useContext } from "react";
import { DataContext } from "./App";
import { UserContext } from "./Context/userContext";

function ChildC() {
  //   const {user} = useContext(DataContext)

  const user = useContext(UserContext);
  return (
    <>
      <div>
        My name is {user.name} and city is {user.city}
      </div>
    </>
    // <div>My name is {user.name} and city is {user.city}</div>
  );
}

export default ChildC;
