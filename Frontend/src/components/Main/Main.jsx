
import React from "react";
import styles from "./Main.module.css";

const Main = () => {
  return (
    <main className={styles.main}>
      <div className={styles.contentBox}>
        <h1 className={styles.title}>
          Welcome to Darwin
        </h1>

        <p className={styles.description}>
          Discover a better way to learn, grow, and achieve
          your goals. Get started with Darwin today.
        </p>

        <button className={styles.button}>
          Get Started
        </button>
      </div>
    </main>
  );
};

export default Main;
