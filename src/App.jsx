import { useState } from 'react'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('rh_token') || null)

    function handleLogin(t) {
        localStorage.setItem('rh_token', t)
        setToken(t)
    }

    function handleLogout() {
        localStorage.removeItem('rh_token')
        setToken(null)
    }

    return token
        ? <Dashboard token={token} onLogout={handleLogout} />
        : <Login onLogin={handleLogin} />
}