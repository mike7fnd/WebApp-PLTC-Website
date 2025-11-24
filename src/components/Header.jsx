import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar-square.svg' },
    { label: 'Explore Tutors', path: '/explore', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/users.svg' },
    { label: 'Subjects', path: '/subjects', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/book-open.svg' },
    { label: 'Pricing', path: '/pricing', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/credit-card.svg' },
    { label: 'Messages', path: '/messages', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chat-bubble-left-right.svg' },
    { label: 'Settings', path: '/settings', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/cog-6-tooth.svg' },
  ]

  const authMenuItems = [
    { label: 'Log In', path: '/login', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/arrow-right-on-rectangle.svg' },
    { label: 'Sign Up', path: '/signup', icon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user-plus.svg' },
  ]

  // 3D Isomorphic icons from online sources
  const navIcons = {
    home: "https://nujddmdrhlvaqzszjnkt.supabase.co/storage/v1/object/public/emojis/61cc8b3e-3211-47b6-a848-b64ded8fd78f.png",
    services: "https://nujddmdrhlvaqzszjnkt.supabase.co/storage/v1/object/public/emojis/62ca5320-b4fd-46f3-b819-78e1bdf31aaf.png",
    about: "https://nujddmdrhlvaqzszjnkt.supabase.co/storage/v1/object/public/emojis/919b7328-83f3-4043-be1d-78ad9c0af989.png"
  }

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="site-header border-b"
    >
      <div className="header-container max-w-7xl mx-auto px-4 flex items-center justify-between h-20 relative">

        {/* LEFT: Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="">
            <img
              src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg"
              alt="PTLC"
              className="w-10 h-10"
            />
          </div>
          <div className="font-bold text-lg text-[var(--text-default)]">PTLC</div>
        </Link>

        {/* CENTER: Navigation Links with 3D Icons */}
        <nav className="hidden md:flex gap-8 items-center absolute left-1/2 -translate-x-1/2">
          <Link
            to="/"
            className="flex items-center gap-2 nav-link hover:text-[var(--brand-500)] transition-all duration-200 group"
          >
            <div className="w-15 h-15 transform group-hover:scale-110 transition-transform">
              <img
                src={navIcons.home}
                alt="Home"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-medium">Home</span>
          </Link>

          <Link
            to="/services"
            className="flex items-center gap-2 nav-link hover:text-[var(--brand-500)] transition-all duration-200 group"
          >
            <div className="w-15 h-15 transform group-hover:scale-110 transition-transform">
              <img
                src={navIcons.services}
                alt="Services"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-medium">Services</span>
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-2 nav-link hover:text-[var(--brand-500)] transition-all duration-200 group"
          >
            <div className="w-15 h-15 transform group-hover:scale-110 transition-transform">
              <img
                src={navIcons.about}
                alt="About"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-medium">About</span>
          </Link>
        </nav>

        {/* RIGHT: Profile + Hamburger Menu */}
        <div className="flex items-center gap-3">
          {/* Profile Icon - Always visible */}
          <div className="w-10 h-10 rounded-full bg-[var(--neutral-200)] flex items-center justify-center">
            <img
              src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user.svg"
              alt="Profile"
              className="w-5 h-5 text-[var(--text-default)]"
            />
          </div>

          {/* Hamburger Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-full border border-[var(--neutral-200)] flex items-center justify-center hover:bg-[var(--neutral-200)] transition-colors relative"
          >
            <img
              src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/bars-3.svg"
              alt="Menu"
              className="w-5 h-5"
            />
          </button>
        </div>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full right-4 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[var(--neutral-200)] py-2 z-50"
            >
              {/* User Info Section */}
              {user ? (
                <div className="px-4 py-3 border-b border-[var(--neutral-200)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--brand-500)] flex items-center justify-center text-white font-semibold text-sm">
                      <img
                        src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user.svg"
                        alt="User"
                        className="w-5 h-5 filter invert"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-default)] text-sm">
                        {user.name}
                      </div>
                      <div className="text-[var(--muted)] text-xs capitalize">
                        {user.role}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="px-4 py-3 border-b border-[var(--neutral-200)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--neutral-200)] flex items-center justify-center">
                      <img
                        src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg"
                        alt="PTLC"
                        className="w-5 h-5 text-[var(--text-default)]"
                      />
                    </div>
                    <div>
                      <div className="text-[var(--text-default)] font-semibold text-sm">
                        Welcome to PTLC
                      </div>
                      <div className="text-[var(--muted)] text-xs">
                        Sign in to access your account
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Menu Items */}
              <div className="py-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-[var(--text-default)] hover:bg-[var(--neutral-200)] transition-colors group"
                  >
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--brand-500)]"
                    />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                ))}
              </div>

              {/* Auth Section */}
              <div className="border-t border-[var(--neutral-200)] pt-2">
                {user ? (
                  <button
                    onClick={() => {
                      logout()
                      setIsMenuOpen(false)
                    }}
                    className="flex items-center gap-3 px-4 py-2 text-[var(--text-default)] hover:bg-[var(--neutral-200)] transition-colors w-full text-left group"
                  >
                    <img
                      src="https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/arrow-right-on-rectangle.svg"
                      alt="Sign out"
                      className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--brand-500)]"
                    />
                    <span className="text-sm">Sign Out</span>
                  </button>
                ) : (
                  authMenuItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 text-[var(--text-default)] hover:bg-[var(--neutral-200)] transition-colors group"
                    >
                      <img
                        src={item.icon}
                        alt={item.label}
                        className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--brand-500)]"
                      />
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay to close menu when clicking outside */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/10 z-40 md:bg-transparent"
            />
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
