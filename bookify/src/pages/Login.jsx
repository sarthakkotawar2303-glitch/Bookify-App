import React, { useState, useEffect } from 'react'
import { useFirebase } from '../context/firebase'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {
    const navigate = useNavigate()
    const Firebase = useFirebase()

    useEffect(() => {
        if (Firebase.isLogin) {
            navigate('/')
        }
    }, [Firebase, navigate])

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        const result = await Firebase.loginWithEmailAndPassword(email, password)
    }

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
            }}
        >
            <div className="bg-white p-5 rounded-4 shadow-lg" style={{ width: '100%', maxWidth: 400 }}>
                <h2 className="text-center fw-bold mb-4" style={{ letterSpacing: '0.5px' }}>
                    Login
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email address</label>
                        <input
                            type="email"
                            className="form-control shadow-sm border-1 rounded-3"
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ transition: '0.3s' }}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-semibold">Password</label>
                        <input
                            type="password"
                            className="form-control shadow-sm border-1 rounded-3"
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ transition: '0.3s' }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100 py-2 fw-semibold shadow-sm mb-3"
                        style={{ transition: '0.3s', letterSpacing: '0.5px' }}
                    >
                        Login
                    </button>
                </form>

                <div className="text-center fw-bold text-muted my-2">OR</div>

                <button
                    onClick={Firebase.signInWithGoogle}
                    className="btn btn-outline-primary w-100 py-2 fw-semibold shadow-sm"
                    style={{
                        transition: '0.3s',
                        letterSpacing: '0.5px',
                    }}
                >
                    Login with Google
                </button>
            </div>
        </div>
    )
}

export default LoginPage
