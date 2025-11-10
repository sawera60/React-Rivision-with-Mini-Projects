import React from "react";
import styles from "./Button.module.css";  // 👈 import module

function Button() {
  return (
    <button className={styles.button}>Click Me</button> //here we are using that class
  );
}

export default Button;
