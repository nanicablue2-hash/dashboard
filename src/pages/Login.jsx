import { useState } from 'react'

const s = {
    wrap: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 60% 40%, #0d1a35 0%, #0a0c10 70%)',
    },
    card: {
        width: 420,
        background: '#111318',
        border: '1px solid #1e2229',
        borderRadius: 16,
        padding: '48px 40px',
        boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
    },
    badge: {
        display: 'inline-block',
        background: 'rgba(79,142,247,0.12)',
        color: '#4f8ef7',
        border: '1px solid rgba(79,142,247,0.25)',
        borderRadius: 6,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.1em',
        padding: '4px 10px',
        marginBottom: 24,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 32,
        fontFamily: 'Syne, sans-serif',
        fontWeight: 800,
        color: '#e8eaf0',
        marginBottom: 8,
        lineHeight: 1.2,
    },
    sub: {
        color: '#7a8099',
        marginBottom: 36,
        fontSize: 14,
    },
    label: {
        display: 'block',
        color: '#7a8099',
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    input: {
        width: '100%',
        background: '#0a0c10',
        border: '1px solid #1e2229',
        borderRadius: 10,
        color: '#e8eaf0',
        fontSize: 14,
        padding: '12px 16px',
        outline: 'none',
        marginBottom: 20,
        transition: 'border-color 0.2s',
        fontFamily: 'DM Sans, sans-serif',
    },
    btn: {
        width: '100%',
        background: '#4f8ef7',
        color: '#fff',
        border: 'none',
        borderRadius: 10,
        padding: '13px',
        fontSize: 14,
        fontWeight: 600,
        fontFamily: 'Syne, sans-serif',
        cursor: 'pointer',
        letterSpacing: '0.04em',
        transition: 'opacity 0.2s, transform 0.1s',
        marginTop: 4,
    },
    err: {
        background: 'rgba(247,105,79,0.1)',
        border: '1px solid rgba(247,105,79,0.3)',
        color: '#f7694f',
        borderRadius: 8,
        padding: '10px 14px',
        marginBottom: 16,
        fontSize: 13,
    }
}

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const res = await fetch('/v1/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.message || 'Erro ao fazer login')
            onLogin(data.token)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={s.wrap}>
            <div style={s.card}>
                <div style={s.badge}>RH · Cifal Comercial</div>
                <h1 style={s.title}>Dashboard<br />de Pessoal</h1>
                <p style={s.sub}>Acesse com seu e-mail para continuar.</p>

                {error && <div style={s.err}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <label style={s.label}>E-mail</label>
                    <input
                        style={s.input}
                        type="email"
                        placeholder="voce@empresa.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        onFocus={e => e.target.style.borderColor = '#4f8ef7'}
                        onBlur={e => e.target.style.borderColor = '#1e2229'}
                    />
                    <button
                        style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Entrando...' : 'Entrar →'}
                    </button>
                </form>
            </div>
        </div>
    )
}