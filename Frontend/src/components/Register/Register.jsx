
import React, { useState } from "react";
import styles from "./Register.module.css";
import axios from 'axios'
import toast from "react-hot-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'

const Register = () => {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const handleRegistration = async (e) => {
        e.preventDefault()
        setLoading(true)

        const userData = {
            username, email, password
        }

        try{
            const response = await axios.post("http://127.0.0.1:8000/api/register/", userData)
            console.log('Response from server : ', response.data)
            console.log('Registration Successful')
            toast.success('Registration Successful')
            setErrors({})
        }
        catch(error){
            setErrors(error.response?.data)
            console.log('Registration error: ', error.response.data)
        }
        finally{
            setLoading(false)
        }
    }

    return (
        <main className={styles.registerPage}>
            <div className={styles.registerBox}>
                <h1 className={styles.title}>Create an account</h1>

                <form onSubmit={handleRegistration} className={styles.form}>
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
                        {errors.username && <small>{errors.username}</small>}
                    </div>

                    <div className={styles.inputGroup}>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        {errors.email && <small>{errors.email}</small>}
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
                        //   minLength={6}
                        />
                        {errors.password && <small>{errors.password}</small>}
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={loading}>
                        {loading ? (
                            <>
                                <FontAwesomeIcon icon={faSpinner} spin /> Please wait...
                            </>
                        ) : 'Register'}
                    </button>
                </form>
            </div>
        </main>
    );
};

export default Register;
