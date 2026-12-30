import { useContext } from "react";
import styles from "./Header.module.css";
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from "../../AuthProvider";

const Header = () => {

  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <header className={styles.header}>
      <Link className={`${styles.logo} lnk`} to="/" >Darwin</Link>

      {isLoggedIn ? (
        <button className={styles.logoutBtn} onClick={handleLogout}>Log-out</button>
      ) : (
        <nav className={styles.nav}>
          <Link className={`${styles.loginBtn} lnk`} to='/login' >
            Log-in
          </Link>

          <Link className={`${styles.registerBtn} lnk`} to='/register' >
            Register
          </Link>
        </nav>
      )}


    </header>
  );
};

export default Header;
