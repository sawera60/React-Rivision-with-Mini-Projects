import React, { useState } from "react";

function Login() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsActive(true); // ✅ mark active only when logging in
  };
  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsActive(false); // ❌active removed when logged out
  };

  return (
    <div>
      <h1>Welcome to the Portal</h1>
      {/* ternary operator used here so if isloggedIn true then run hello user if not then please login */}
      {isLoggedIn ? (
        <>
          <p>Hello, user! 🎉 </p>
          <p>{setIsActive}</p>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <p>Please log in to continue.</p>
          <button onClick={handleLogin}>Login</button>
        </>
      )}

      {/* && and operator is used and Render this only if logged in AND active */}
      {isActive && <p>You are active 🎉</p>}
    </div>
  );
}

export default Login;
