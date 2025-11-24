import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const { signup } = useAuth()
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    const u = await signup({ name, email, password, role })
    if (u.role === 'admin') nav('/admin')
    else if (u.role === 'tutor') nav('/tutor')
    else nav('/user')
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-2xl font-bold mb-2">Create an account</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="input" />
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="input" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="input" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="input">
          <option value="user">Student</option>
          <option value="tutor">Tutor</option>
        </select>
        <button type="submit" className="btn btn-primary w-full">Create account</button>
      </form>
    </div>
  )
}
