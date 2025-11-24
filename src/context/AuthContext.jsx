import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const MOCK_USERS = [
  { email: 'admin@school.test', password: 'admin123', role: 'admin', name: 'Site Admin' },
  { email: 'tutor@school.test', password: 'tutor123', role: 'tutor', name: 'Alex Tutor' },
  { email: 'user@school.test', password: 'user123', role: 'user', name: 'Jamie Student' }
  
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    // hydrate from session storage for a smoother dev experience
    const raw = sessionStorage.getItem('mock_auth_user')
    if (raw) {
      setUser(JSON.parse(raw))
    }
  }, [])

  useEffect(() => {
    if (user) sessionStorage.setItem('mock_auth_user', JSON.stringify(user))
    else sessionStorage.removeItem('mock_auth_user')
  }, [user])

  function pushNotification(message, type = 'info') {
    const id = Date.now() + Math.random()
    setNotifications((s) => [{ id, message, type }, ...s])
    // auto-remove
    setTimeout(() => {
      setNotifications((s) => s.filter((n) => n.id !== id))
    }, 7000)
  }

  function login({ email, password }) {
    return new Promise((resolve, reject) => {
      // simulate network latency
      setTimeout(() => {
        const found = MOCK_USERS.find((u) => u.email === email && u.password === password)
        if (found) {
          setUser({ email: found.email, role: found.role, name: found.name })
          pushNotification(`Welcome back, ${found.name}!`, 'success')
          resolve(found)
        } else {
          pushNotification('Invalid email or password', 'error')
          reject(new Error('Invalid credentials'))
        }
      }, 700)
    })
  }

  function logout() {
    setUser(null)
    pushNotification('Signed out', 'info')
  }

  function signup({ name, email, password, role = 'user' }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // in mock world we accept anything unique
        const newUser = { email, password, role, name }
        MOCK_USERS.push(newUser)
        setUser({ email, role, name })
        pushNotification(`Welcome, ${name}! Your account was created.`, 'success')
        resolve(newUser)
      }, 900)
    })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, notifications, pushNotification }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export default AuthContext
