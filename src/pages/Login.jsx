import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login({ email, password })
      // redirect based on role
      if (user.role === 'admin') nav('/admin')
      else if (user.role === 'tutor') nav('/tutor')
      else nav('/user')
    } catch (err) {
      // error handled in context
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-2xl font-bold mb-2">Log in</h2>
      <p className="text-sm muted mb-4">Use mock emails: admin@school.test, tutor@school.test, user@school.test with passwords admin123, tutor123, user123</p>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.test" className="input" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="input" />
        <button type="submit" disabled={loading} className="btn btn-primary w-full">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
      <div className="mt-4 text-sm">
        New here? <Link to="/signup" className="muted">Create an account</Link>
      </div>
    </div>
  )
}
