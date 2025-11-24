import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    pendingTutors: 0,
    activeUsers: 0,
    pendingReports: 0,
    totalRevenue: 0,
    sessionBookings: 0,
    systemHealth: 0
  })

  const [recentActivities, setRecentActivities] = useState([])
  const [pendingApprovals, setPendingApprovals] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedCard, setSelectedCard] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Icons from Heroicons
  const icons = {
    // Navigation
    overview: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar-square.svg',
    users: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/users.svg',
    tutors: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg',
    finance: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/currency-dollar.svg',

    // Stats
    pending: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    userGroup: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user-group.svg',
    reports: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/exclamation-triangle.svg',
    revenue: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/banknotes.svg',
    sessions: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/calendar.svg',
    system: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/cpu-chip.svg',

    // Activities
    userAdd: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user-plus.svg',
    document: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/document-text.svg',
    payment: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/credit-card.svg',
    check: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/check-badge.svg',
    flag: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/flag.svg',

    // Actions
    approve: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/check-circle.svg',
    review: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/eye.svg',
    broadcast: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/megaphone.svg',
    settings: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/cog-6-tooth.svg',
    analytics: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar.svg',
    tutorAdd: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/plus-circle.svg',

    // UI
    chevronRight: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chevron-right.svg',
    clock: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    admin: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/shield-check.svg'
  }

  // Mock data initialization
  useEffect(() => {
    setTimeout(() => {
      setStats({
        pendingTutors: 8,
        activeUsers: 1247,
        pendingReports: 5,
        totalRevenue: 28450,
        sessionBookings: 89,
        systemHealth: 98
      })

      setRecentActivities([
        { id: 1, type: 'user_signup', user: 'Maria Santos', time: '2 mins ago', status: 'completed' },
        { id: 2, type: 'tutor_application', user: 'Dr. James Wilson', time: '15 mins ago', status: 'pending' },
        { id: 3, type: 'payment_received', user: 'Robert Chen', time: '1 hour ago', amount: 450, status: 'completed' },
        { id: 4, type: 'session_completed', user: 'Sarah Johnson', tutor: 'Alex Tutor', time: '2 hours ago', status: 'completed' },
        { id: 5, type: 'report_submitted', user: 'Parent User', time: '3 hours ago', status: 'pending' }
      ])

      setPendingApprovals([
        { id: 1, name: 'Dr. James Wilson', subject: 'Physics & Calculus', experience: '8 years', submitted: '2024-01-15', documents: 3 },
        { id: 2, name: 'Ms. Lisa Garcia', subject: 'English Literature', experience: '5 years', submitted: '2024-01-14', documents: 2 },
        { id: 3, name: 'Prof. Michael Brown', subject: 'Computer Science', experience: '12 years', submitted: '2024-01-13', documents: 4 },
        { id: 4, name: 'Mrs. Anna Kumar', subject: 'Mathematics', experience: '6 years', submitted: '2024-01-12', documents: 3 }
      ])

      setIsLoading(false)
    }, 1500)
  }, [])

  const handleApprove = (id) => {
    setPendingApprovals(prev => prev.filter(approval => approval.id !== id))
    setStats(prev => ({ ...prev, pendingTutors: prev.pendingTutors - 1 }))
  }

  const handleReject = (id) => {
    setPendingApprovals(prev => prev.filter(approval => approval.id !== id))
    setStats(prev => ({ ...prev, pendingTutors: prev.pendingTutors - 1 }))
  }

  const getActivityIcon = (type) => {
    const iconMap = {
      user_signup: icons.userAdd,
      tutor_application: icons.document,
      payment_received: icons.payment,
      session_completed: icons.check,
      report_submitted: icons.flag
    }
    return iconMap[type] || icons.document
  }

  const getActivityTitle = (activity) => {
    const titles = {
      user_signup: 'New User Registration',
      tutor_application: 'Tutor Application Submitted',
      payment_received: 'Payment Processed',
      session_completed: 'Session Completed',
      report_submitted: 'Report Submitted'
    }
    return titles[activity.type] || 'Activity'
  }

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }),
    hover: {
      scale: 1.02,
      y: -4,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.98,
      y: 0
    }
  }

  const tabVariants = {
    inactive: {
      scale: 1,
      backgroundColor: "var(--neutral-100)"
    },
    active: {
      scale: 1.02,
      backgroundColor: "var(--brand-500)",
      color: "white"
    },
    hover: {
      scale: 1.05,
      backgroundColor: "var(--brand-50)"
    }
  }

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 120
      }
    }),
    exit: {
      opacity: 0,
      x: 20,
      transition: {
        duration: 0.2
      }
    }
  }

  const statsVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    })
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: icons.overview },
    { id: 'users', label: 'Users', icon: icons.users },
    { id: 'tutors', label: 'Tutors', icon: icons.tutors },
    { id: 'finance', label: 'Finance', icon: icons.finance }
  ]

  const statCards = [
    { label: 'Pending Tutor Approvals', value: stats.pendingTutors, icon: icons.pending, color: 'var(--brand-500)' },
    { label: 'Active Users', value: stats.activeUsers.toLocaleString(), icon: icons.userGroup, color: 'var(--accent-500)' },
    { label: 'Pending Reports', value: stats.pendingReports, icon: icons.reports, color: 'var(--brand-700)' },
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: icons.revenue, color: 'var(--accent-600)' },
    { label: "Today's Sessions", value: stats.sessionBookings, icon: icons.sessions, color: 'var(--brand-500)' },
    { label: 'System Health', value: `${stats.systemHealth}%`, icon: icons.system, color: 'var(--accent-500)' }
  ]

  const quickActions = [
    { label: 'Add New Tutor', icon: icons.tutorAdd, action: () => console.log('Add tutor') },
    { label: 'Send Broadcast', icon: icons.broadcast, action: () => console.log('Send broadcast') },
    { label: 'System Settings', icon: icons.settings, action: () => console.log('Open settings') },
    { label: 'Generate Reports', icon: icons.analytics, action: () => console.log('Generate reports') }
  ]

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen bg-[var(--neutral-100)] p-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl shadow-sm border border-[var(--neutral-200)] p-8">
            <div className="flex items-center justify-between">
              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-bold text-[var(--text-default)]"
                >
                  Admin Dashboard
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[var(--muted)] mt-2"
                >
                  Manage tutors, users, and site content from this control panel
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="flex items-center gap-4"
              >
                <div className="text-right">
                  <div className="text-sm text-[var(--muted)]">Last login</div>
                  <div className="font-semibold text-[var(--text-default)]">Today, 09:42 AM</div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-[var(--brand-500)] rounded-full flex items-center justify-center text-white"
                >
                  <img src={icons.admin} alt="Admin" className="w-6 h-6 filter invert" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <div className="flex space-x-1 bg-white rounded-xl p-1 shadow-sm border border-[var(--neutral-200)]">
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.id}
                variants={tabVariants}
                initial="inactive"
                animate={activeTab === tab.id ? "active" : "inactive"}
                whileHover="hover"
                whileTap="tap"
                onClick={() => setActiveTab(tab.id)}
                custom={index}
                className="flex items-center gap-2 flex-1 py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200"
              >
                <img src={tab.icon} alt={tab.label} className="w-4 h-4" />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              custom={index}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setSelectedCard(selectedCard === index ? null : index)}
              className={`bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6 cursor-pointer ${
                selectedCard === index ? 'ring-2 ring-[var(--brand-500)]' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[var(--muted)] text-sm font-medium">{stat.label}</p>
                  <motion.p
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.8, type: "spring" }}
                    className="text-2xl font-bold text-[var(--text-default)] mt-2"
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-12 h-12 bg-[var(--neutral-200)] rounded-lg flex items-center justify-center"
                >
                  <img src={stat.icon} alt={stat.label} className="w-6 h-6" style={{ color: stat.color }} />
                </motion.div>
              </div>
              <AnimatePresence>
                {selectedCard === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-[var(--neutral-200)]"
                  >
                    <p className="text-[var(--muted)] text-sm">View detailed analytics for this metric</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Recent Activities</h2>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-[var(--brand-500)] text-sm font-semibold hover:text-[var(--brand-700)] transition-colors"
                >
                  View All
                  <img src={icons.chevronRight} alt="" className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {recentActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="flex items-center gap-4 p-4 rounded-lg border border-[var(--neutral-200)] hover:bg-[var(--neutral-200)] transition-colors group"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-10 h-10 bg-[var(--brand-50)] rounded-lg flex items-center justify-center"
                      >
                        <img src={getActivityIcon(activity.type)} alt={activity.type} className="w-5 h-5 text-[var(--brand-500)]" />
                      </motion.div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold text-[var(--text-default)]">
                              {getActivityTitle(activity)}
                            </div>
                            <div className="text-[var(--muted)] text-sm mt-1">
                              {activity.user}
                              {activity.tutor && ` • ${activity.tutor}`}
                              {activity.amount && ` • $${activity.amount}`}
                            </div>
                          </div>
                          <motion.span
                            whileHover={{ scale: 1.1 }}
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              activity.status === 'completed'
                                ? 'bg-[var(--accent-500)] bg-opacity-10 text-[var(--accent-500)]'
                                : 'bg-[var(--brand-500)] bg-opacity-10 text-[var(--brand-500)]'
                            }`}
                          >
                            {activity.status.toUpperCase()}
                          </motion.span>
                        </div>
                        <div className="text-[var(--muted)] text-xs mt-2 flex items-center gap-1">
                          <img src={icons.clock} alt="Time" className="w-3 h-3" />
                          {activity.time}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="space-y-6"
          >
            {/* Pending Approvals */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Pending Approvals</h2>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-[var(--brand-500)] text-white text-xs font-bold px-2 py-1 rounded-full"
                >
                  {pendingApprovals.length}
                </motion.span>
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {pendingApprovals.map((approval, index) => (
                    <motion.div
                      key={approval.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="p-4 rounded-lg border border-[var(--neutral-200)] hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[var(--brand-50)] rounded-lg flex items-center justify-center">
                            <img src={icons.tutors} alt="Tutor" className="w-5 h-5 text-[var(--brand-500)]" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-[var(--text-default)]">{approval.name}</h3>
                            <p className="text-[var(--muted)] text-sm">{approval.subject}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[var(--muted)] mb-3">
                        <span>Submitted: {approval.submitted}</span>
                        <span>{approval.documents} documents</span>
                      </div>
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleApprove(approval.id)}
                          className="flex items-center justify-center gap-2 flex-1 bg-[var(--accent-500)] hover:bg-[var(--accent-600)] text-white py-2 px-3 rounded-lg text-sm font-semibold transition-colors"
                        >
                          <img src={icons.approve} alt="Approve" className="w-4 h-4 filter invert" />
                          Approve
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReject(approval.id)}
                          className="flex items-center justify-center gap-2 flex-1 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-3 rounded-lg text-sm font-semibold transition-colors"
                        >
                          <img src={icons.review} alt="Review" className="w-4 h-4" />
                          Review
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6"
            >
              <h3 className="font-bold text-lg mb-4 text-[var(--text-default)]">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={action.label}
                    variants={cardVariants}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    whileHover="hover"
                    whileTap="tap"
                    onClick={action.action}
                    className="w-full bg-[var(--neutral-200)] hover:bg-[var(--brand-50)] rounded-lg p-3 text-left transition-all duration-200 flex items-center gap-3 group"
                  >
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:bg-[var(--brand-500)] transition-colors"
                    >
                      <img src={action.icon} alt={action.label} className="w-4 h-4 group-hover:filter group-hover:invert transition-all" />
                    </motion.div>
                    <span className="font-semibold text-sm text-[var(--text-default)] group-hover:text-[var(--brand-500)] transition-colors">
                      {action.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
