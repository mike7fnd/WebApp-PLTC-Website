import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function NotificationCenter() {
  const { notifications } = useAuth()

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col-reverse gap-3">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className={`max-w-sm w-full p-3 rounded shadow-lg text-white ${n.type === 'error' ? 'bg-red-500' : n.type === 'success' ? 'bg-green-500' : 'bg-indigo-600'}`}>
            {n.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
