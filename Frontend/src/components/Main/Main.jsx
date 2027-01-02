
import React from "react";
import styles from "./Main.module.css";
import { useNavigate } from "react-router-dom";

const Main = () => {

  const navigate = useNavigate()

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

        <button className={styles.button} onClick={() => navigate('/dashboard')}>
          Get Started
        </button>
      </div>
    </main>
  );
};

export default Main;
