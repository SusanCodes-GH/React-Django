import styles from "./Header.module.css";
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className={styles.header}>
      <Link className={`${styles.logo} lnk`} to="/" >Darwin</Link>

      <nav className={styles.nav}>
        <Link className={`${styles.loginBtn} lnk`} to='/login' >
          Login
        </Link>

        <Link className={`${styles.registerBtn} lnk`} to='/register' >
          Register
        </Link>
      </nav>
    </header>
  );
};

export default Header;
