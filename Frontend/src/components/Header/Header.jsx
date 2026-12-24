import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        Darwin
      </div>

      <nav className={styles.nav}>
        <button className={styles.loginBtn}>
          Login
        </button>

        <button className={styles.registerBtn}>
          Register
        </button>
      </nav>
    </header>
  );
};

export default Header;
