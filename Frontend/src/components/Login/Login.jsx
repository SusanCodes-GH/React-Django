
import React, { useContext, useState } from "react";
import styles from "./Login.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from "../../AuthProvider";

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState('')
    const navigate = useNavigate()
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        const userData = {username, password}
        
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/token/', userData)
            localStorage.setItem('accessToken', response.data.access)
            localStorage.setItem('refreshToken', response.data.refresh)
            navigate('/dashboard')
            setIsLoggedIn(true)
        } 
        catch (error) {
            setErrors('Invalid Credentials!')
        } 
        finally {
            setLoading(false)
        }
    }

    return (
        <main className={styles.loginPage}>
            <div className={styles.loginBox}>
                <h1 className={styles.title}>
                    Login to our portal
                </h1>

                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label htmlFor="username">Username</label>

                        <input
                            type="text"
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="password">Password</label>

                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {errors && <small>Invalid Credentials !</small> }

                    </div>

                    <button type="submit" className={styles.loginBtn} disabled={loading} >
                        {loading ? (
                            <>
                                <FontAwesomeIcon icon={faSpinner} /> Signing in...
                            </>
                        ) : 'Sign-in' }
                    </button>
                </form>
            </div>
        </main>
    );
};

export default Login;
