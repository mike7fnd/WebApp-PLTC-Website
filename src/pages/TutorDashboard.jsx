import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TutorDashboard() {
  const [dashboardData, setDashboardData] = useState({
    upcomingSessions: 0,
    completedSessions: 0,
    totalStudents: 0,
    monthlyEarnings: 0,
    rating: 0,
    responseRate: 0
  })

  const [upcomingSessions, setUpcomingSessions] = useState([])
  const [recentStudents, setRecentStudents] = useState([])
  const [performanceStats, setPerformanceStats] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedSession, setSelectedSession] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Icons from Heroicons
  const icons = {
    // Navigation
    overview: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar-square.svg',
    schedule: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/calendar.svg',
    students: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user-group.svg',
    earnings: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/currency-dollar.svg',

    // Stats
    sessions: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    completed: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/check-badge.svg',
    studentsIcon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg',
    earningsIcon: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/banknotes.svg',
    rating: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/star.svg',
    response: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/bolt.svg',

    // Session Management
    video: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/video-camera.svg',
    message: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chat-bubble-left-right.svg',
    reschedule: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/arrow-path.svg',
    cancel: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/x-circle.svg',
    join: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/play-circle.svg',

    // Student Management
    profile: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user.svg',
    progress: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar.svg',
    contact: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/envelope.svg',
    notes: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/document-text.svg',

    // UI
    chevronRight: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chevron-right.svg',
    clock: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    tutor: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg',
    plus: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/plus-circle.svg',
    calendar: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/calendar-days.svg'
  }

  // Mock data initialization
  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        upcomingSessions: 8,
        completedSessions: 142,
        totalStudents: 24,
        monthlyEarnings: 3240,
        rating: 4.9,
        responseRate: 98
      })

      setUpcomingSessions([
        {
          id: 1,
          student: 'Maria Santos',
          subject: 'Calculus',
          date: 'Today',
          time: '2:00 PM - 3:30 PM',
          duration: '1h 30m',
          status: 'confirmed',
          type: 'online'
        },
        {
          id: 2,
          student: 'Robert Chen',
          subject: 'Physics',
          date: 'Tomorrow',
          time: '10:00 AM - 11:00 AM',
          duration: '1h',
          status: 'confirmed',
          type: 'in-person'
        },
        {
          id: 3,
          student: 'Sarah Johnson',
          subject: 'Algebra',
          date: 'Jan 18',
          time: '4:00 PM - 5:00 PM',
          duration: '1h',
          status: 'pending',
          type: 'online'
        },
        {
          id: 4,
          student: 'James Wilson',
          subject: 'Trigonometry',
          date: 'Jan 19',
          time: '3:00 PM - 4:30 PM',
          duration: '1h 30m',
          status: 'confirmed',
          type: 'online'
        }
      ])

      setRecentStudents([
        {
          id: 1,
          name: 'Maria Santos',
          subject: 'Calculus',
          sessions: 12,
          progress: 85,
          lastSession: '2 days ago'
        },
        {
          id: 2,
          name: 'Robert Chen',
          subject: 'Physics',
          sessions: 8,
          progress: 72,
          lastSession: '1 week ago'
        },
        {
          id: 3,
          name: 'Sarah Johnson',
          subject: 'Algebra',
          sessions: 5,
          progress: 65,
          lastSession: '3 days ago'
        },
        {
          id: 4,
          name: 'James Wilson',
          subject: 'Trigonometry',
          sessions: 3,
          progress: 45,
          lastSession: '2 weeks ago'
        }
      ])

      setPerformanceStats([
        { period: 'This Week', sessions: 12, earnings: 480, rating: 4.9 },
        { period: 'Last Week', sessions: 10, earnings: 420, rating: 4.8 },
        { period: 'This Month', sessions: 42, earnings: 1680, rating: 4.9 }
      ])

      setIsLoading(false)
    }, 1200)
  }, [])

  const handleJoinSession = (sessionId) => {
    console.log('Joining session:', sessionId)
    // Session join logic here
  }

  const handleReschedule = (sessionId) => {
    console.log('Rescheduling session:', sessionId)
    // Reschedule logic here
  }

  const handleMessageStudent = (studentId) => {
    console.log('Messaging student:', studentId)
    // Message logic here
  }

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 30 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -30 }
  }

  const pageTransition = {
    type: "spring",
    stiffness: 100,
    damping: 20
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        type: "spring",
        stiffness: 120,
        damping: 15
      }
    }),
    hover: {
      scale: 1.03,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 15
      }
    },
    tap: {
      scale: 0.97,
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
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.08,
        type: "spring",
        stiffness: 150
      }
    }),
    exit: {
      opacity: 0,
      x: 30,
      transition: {
        duration: 0.2
      }
    }
  }

  const progressVariants = {
    initial: { width: 0 },
    animate: (width) => ({
      width: `${width}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    })
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: icons.overview },
    { id: 'schedule', label: 'Schedule', icon: icons.schedule },
    { id: 'students', label: 'Students', icon: icons.students },
    { id: 'earnings', label: 'Earnings', icon: icons.earnings }
  ]

  const statCards = [
    {
      label: 'Upcoming Sessions',
      value: dashboardData.upcomingSessions,
      icon: icons.sessions,
      color: 'var(--brand-500)',
      change: '+2 this week'
    },
    {
      label: 'Completed Sessions',
      value: dashboardData.completedSessions,
      icon: icons.completed,
      color: 'var(--accent-500)',
      change: 'All time'
    },
    {
      label: 'Total Students',
      value: dashboardData.totalStudents,
      icon: icons.studentsIcon,
      color: 'var(--brand-700)',
      change: '+3 this month'
    },
    {
      label: 'Monthly Earnings',
      value: `$${dashboardData.monthlyEarnings}`,
      icon: icons.earningsIcon,
      color: 'var(--accent-600)',
      change: '+12% from last month'
    },
    {
      label: 'Rating',
      value: dashboardData.rating,
      icon: icons.rating,
      color: 'var(--brand-500)',
      change: 'Based on 89 reviews'
    },
    {
      label: 'Response Rate',
      value: `${dashboardData.responseRate}%`,
      icon: icons.response,
      color: 'var(--accent-500)',
      change: 'Within 2 hours'
    }
  ]

  const quickActions = [
    { label: 'Schedule Session', icon: icons.plus, action: () => console.log('Schedule session') },
    { label: 'Update Availability', icon: icons.calendar, action: () => console.log('Update availability') },
    { label: 'View Messages', icon: icons.message, action: () => console.log('View messages') },
    { label: 'Add Teaching Notes', icon: icons.notes, action: () => console.log('Add notes') }
  ]

  const getStatusColor = (status) => {
    return status === 'confirmed' ? 'text-[var(--accent-500)]' : 'text-[var(--brand-500)]'
  }

  const getStatusBg = (status) => {
    return status === 'confirmed' ? 'bg-[var(--accent-500)] bg-opacity-10' : 'bg-[var(--brand-500)] bg-opacity-10'
  }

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
                  Tutor Dashboard
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[var(--muted)] mt-2"
                >
                  Manage your tutoring sessions, students, and schedule
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="flex items-center gap-4"
              >
                <div className="text-right">
                  <div className="text-sm text-[var(--muted)]">Welcome back</div>
                  <div className="font-semibold text-[var(--text-default)]">Dr. Alex Tutor</div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-[var(--brand-500)] rounded-full flex items-center justify-center text-white"
                >
                  <img src={icons.tutor} alt="Tutor" className="w-6 h-6 filter invert" />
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
              className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-[var(--muted)] text-sm font-medium">{stat.label}</p>
                  <motion.p
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.8, type: "spring" }}
                    className="text-2xl font-bold text-[var(--text-default)] mt-2"
                  >
                    {stat.value}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 1.0 }}
                    className="text-[var(--muted)] text-xs mt-1"
                  >
                    {stat.change}
                  </motion.p>
                </div>
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  className="w-12 h-12 bg-[var(--neutral-200)] rounded-lg flex items-center justify-center"
                >
                  <img src={stat.icon} alt={stat.label} className="w-6 h-6" style={{ color: stat.color }} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Sessions */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Upcoming Sessions</h2>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-[var(--brand-500)] text-sm font-semibold hover:text-[var(--brand-700)] transition-colors"
                >
                  View Calendar
                  <img src={icons.chevronRight} alt="" className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {upcomingSessions.map((session, index) => (
                    <motion.div
                      key={session.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="p-4 rounded-lg border border-[var(--neutral-200)] hover:bg-[var(--neutral-200)] transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-10 h-10 bg-[var(--brand-50)] rounded-lg flex items-center justify-center"
                          >
                            <img src={icons.profile} alt="Student" className="w-5 h-5 text-[var(--brand-500)]" />
                          </motion.div>
                          <div>
                            <h3 className="font-semibold text-[var(--text-default)]">{session.student}</h3>
                            <p className="text-[var(--muted)] text-sm">{session.subject} • {session.duration}</p>
                          </div>
                        </div>
                        <motion.span
                          whileHover={{ scale: 1.1 }}
                          className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusBg(session.status)} ${getStatusColor(session.status)}`}
                        >
                          {session.status.toUpperCase()}
                        </motion.span>
                      </div>

                      <div className="flex items-center justify-between text-sm text-[var(--muted)] mb-4">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <img src={icons.calendar} alt="Date" className="w-4 h-4" />
                            {session.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <img src={icons.clock} alt="Time" className="w-4 h-4" />
                            {session.time}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs ${session.type === 'online' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'}`}>
                            {session.type}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {session.status === 'confirmed' && session.type === 'online' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleJoinSession(session.id)}
                            className="flex items-center gap-2 bg-[var(--brand-500)] hover:bg-[var(--brand-600)] text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                          >
                            <img src={icons.video} alt="Join" className="w-4 h-4 filter invert" />
                            Join Session
                          </motion.button>
                        )}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleReschedule(session.id)}
                          className="flex items-center gap-2 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                        >
                          <img src={icons.reschedule} alt="Reschedule" className="w-4 h-4" />
                          Reschedule
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleMessageStudent(session.id)}
                          className="flex items-center gap-2 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                        >
                          <img src={icons.message} alt="Message" className="w-4 h-4" />
                          Message
                        </motion.button>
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
            {/* Recent Students */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Recent Students</h2>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-[var(--brand-500)] text-white text-xs font-bold px-2 py-1 rounded-full"
                >
                  {recentStudents.length}
                </motion.span>
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {recentStudents.map((student, index) => (
                    <motion.div
                      key={student.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="p-4 rounded-lg border border-[var(--neutral-200)] hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[var(--brand-50)] rounded-lg flex items-center justify-center">
                            <img src={icons.profile} alt="Student" className="w-5 h-5 text-[var(--brand-500)]" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-[var(--text-default)]">{student.name}</h3>
                            <p className="text-[var(--muted)] text-sm">{student.subject}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-[var(--muted)]">
                          <span>Progress</span>
                          <span>{student.progress}%</span>
                        </div>
                        <div className="w-full bg-[var(--neutral-200)] rounded-full h-2">
                          <motion.div
                            variants={progressVariants}
                            initial="initial"
                            animate="animate"
                            custom={student.progress}
                            className="h-2 rounded-full bg-[var(--brand-500)]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--muted)] mt-3">
                        <span>{student.sessions} sessions</span>
                        <span>Last: {student.lastSession}</span>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleMessageStudent(student.id)}
                          className="flex-1 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-3 rounded text-sm font-medium transition-colors"
                        >
                          Contact
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 bg-[var(--brand-500)] hover:bg-[var(--brand-600)] text-white py-2 px-3 rounded text-sm font-medium transition-colors"
                        >
                          Progress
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

            {/* Performance Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6"
            >
              <h3 className="font-bold text-lg mb-4 text-[var(--text-default)]">Performance</h3>
              <div className="space-y-4">
                {performanceStats.map((stat, index) => (
                  <motion.div
                    key={stat.period}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-[var(--neutral-200)]"
                  >
                    <div>
                      <div className="font-semibold text-[var(--text-default)] text-sm">{stat.period}</div>
                      <div className="text-[var(--muted)] text-xs">{stat.sessions} sessions</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[var(--text-default)]">${stat.earnings}</div>
                      <div className="text-[var(--muted)] text-xs flex items-center gap-1">
                        <img src={icons.rating} alt="Rating" className="w-3 h-3" />
                        {stat.rating}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
