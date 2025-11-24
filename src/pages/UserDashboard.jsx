import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ParentDashboard() {
  const [dashboardData, setDashboardData] = useState({
    activeStudents: 0,
    upcomingSessions: 0,
    monthlySpending: 0,
    completedSessions: 0,
    tutorRating: 0,
    attendanceRate: 0
  })

  const [children, setChildren] = useState([])
  const [upcomingSessions, setUpcomingSessions] = useState([])
  const [recentProgress, setRecentProgress] = useState([])
  const [tutorRecommendations, setTutorRecommendations] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedChild, setSelectedChild] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Icons from Heroicons
  const icons = {
    // Navigation
    overview: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar-square.svg',
    children: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user-group.svg',
    schedule: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/calendar.svg',
    progress: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg',

    // Stats
    students: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/users.svg',
    sessions: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    spending: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/currency-dollar.svg',
    completed: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/check-badge.svg',
    rating: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/star.svg',
    attendance: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clipboard-document-check.svg',

    // Children & Sessions
    child: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/user.svg',
    tutor: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/academic-cap.svg',
    video: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/video-camera.svg',
    message: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chat-bubble-left-right.svg',
    reschedule: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/arrow-path.svg',
    cancel: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/x-circle.svg',

    // Progress & Payments
    progressChart: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chart-bar.svg',
    payment: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/credit-card.svg',
    document: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/document-text.svg',
    download: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/arrow-down-tray.svg',

    // UI
    chevronRight: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/chevron-right.svg',
    clock: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/clock.svg',
    calendar: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/calendar-days.svg',
    plus: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/plus-circle.svg',
    home: 'https://cdn.jsdelivr.net/npm/heroicons@2.1.1/24/outline/home.svg'
  }

  // Mock data initialization
  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        activeStudents: 2,
        upcomingSessions: 5,
        monthlySpending: 680,
        completedSessions: 42,
        tutorRating: 4.8,
        attendanceRate: 95
      })

      setChildren([
        {
          id: 1,
          name: 'Emily Chen',
          grade: 'Grade 8',
          mainSubject: 'Mathematics',
          sessionsThisMonth: 8,
          progress: 78,
          nextSession: 'Tomorrow, 3:00 PM',
          tutor: 'Dr. Alex Wilson'
        },
        {
          id: 2,
          name: 'Daniel Chen',
          grade: 'Grade 10',
          mainSubject: 'Physics',
          sessionsThisMonth: 6,
          progress: 85,
          nextSession: 'Jan 18, 4:30 PM',
          tutor: 'Ms. Sarah Johnson'
        }
      ])

      setUpcomingSessions([
        {
          id: 1,
          child: 'Emily Chen',
          tutor: 'Dr. Alex Wilson',
          subject: 'Algebra',
          date: 'Today',
          time: '3:00 PM - 4:00 PM',
          status: 'confirmed',
          type: 'online'
        },
        {
          id: 2,
          child: 'Daniel Chen',
          tutor: 'Ms. Sarah Johnson',
          subject: 'Physics',
          date: 'Tomorrow',
          time: '4:30 PM - 5:30 PM',
          status: 'confirmed',
          type: 'in-person'
        },
        {
          id: 3,
          child: 'Emily Chen',
          tutor: 'Dr. Alex Wilson',
          subject: 'Geometry',
          date: 'Jan 17',
          time: '3:00 PM - 4:00 PM',
          status: 'scheduled',
          type: 'online'
        }
      ])

      setRecentProgress([
        {
          id: 1,
          child: 'Emily Chen',
          subject: 'Mathematics',
          improvement: '+15%',
          period: 'This month',
          details: 'Improved test scores from 75% to 90%'
        },
        {
          id: 2,
          child: 'Daniel Chen',
          subject: 'Physics',
          improvement: '+12%',
          period: 'Last 2 weeks',
          details: 'Better understanding of Newtonian mechanics'
        },
        {
          id: 3,
          child: 'Emily Chen',
          subject: 'Algebra',
          improvement: '+8%',
          period: 'This week',
          details: 'Mastered quadratic equations'
        }
      ])

      setTutorRecommendations([
        {
          id: 1,
          name: 'Mr. Robert Kim',
          subject: 'Chemistry',
          rating: 4.9,
          experience: '5 years',
          rate: '$45/hr',
          availability: 'Weekends'
        },
        {
          id: 2,
          name: 'Dr. Lisa Park',
          subject: 'Biology',
          rating: 4.8,
          experience: '8 years',
          rate: '$50/hr',
          availability: 'Weekdays'
        }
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

  const handleMessageTutor = (tutorId) => {
    console.log('Messaging tutor:', tutorId)
    // Message logic here
  }

  const handleViewProgress = (childId) => {
    setSelectedChild(selectedChild === childId ? null : childId)
  }

  const handleBookTutor = (tutorId) => {
    console.log('Booking tutor:', tutorId)
    // Booking logic here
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
    { id: 'children', label: 'My Children', icon: icons.children },
    { id: 'schedule', label: 'Schedule', icon: icons.schedule },
    { id: 'progress', label: 'Progress', icon: icons.progress }
  ]

  const statCards = [
    {
      label: 'Active Students',
      value: dashboardData.activeStudents,
      icon: icons.students,
      color: 'var(--brand-500)',
      description: 'Children enrolled'
    },
    {
      label: 'Upcoming Sessions',
      value: dashboardData.upcomingSessions,
      icon: icons.sessions,
      color: 'var(--accent-500)',
      description: 'This week'
    },
    {
      label: 'Monthly Spending',
      value: `$${dashboardData.monthlySpending}`,
      icon: icons.spending,
      color: 'var(--brand-700)',
      description: 'On tutoring'
    },
    {
      label: 'Completed Sessions',
      value: dashboardData.completedSessions,
      icon: icons.completed,
      color: 'var(--accent-600)',
      description: 'All time'
    },
    {
      label: 'Tutor Rating',
      value: dashboardData.tutorRating,
      icon: icons.rating,
      color: 'var(--brand-500)',
      description: 'Average rating'
    },
    {
      label: 'Attendance Rate',
      value: `${dashboardData.attendanceRate}%`,
      icon: icons.attendance,
      color: 'var(--accent-500)',
      description: 'Session attendance'
    }
  ]

  const quickActions = [
    { label: 'Book New Session', icon: icons.plus, action: () => console.log('Book session') },
    { label: 'View Progress Reports', icon: icons.progressChart, action: () => console.log('View reports') },
    { label: 'Make Payment', icon: icons.payment, action: () => console.log('Make payment') },
    { label: 'Contact Support', icon: icons.message, action: () => console.log('Contact support') }
  ]

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'text-[var(--accent-500)] bg-[var(--accent-500)] bg-opacity-10',
      scheduled: 'text-[var(--brand-500)] bg-[var(--brand-500)] bg-opacity-10',
      pending: 'text-yellow-600 bg-yellow-100'
    }
    return colors[status] || colors.scheduled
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
                  Parent Dashboard
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[var(--muted)] mt-2"
                >
                  Track your children's progress and manage tutoring sessions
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
                  <div className="font-semibold text-[var(--text-default)]">Mrs. Chen Family</div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-[var(--brand-500)] rounded-full flex items-center justify-center text-white"
                >
                  <img src={icons.home} alt="Parent" className="w-6 h-6 filter invert" />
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
                    {stat.description}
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
          {/* Left Column - Children & Sessions */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* My Children */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">My Children</h2>
                <motion.button
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-[var(--brand-500)] text-sm font-semibold hover:text-[var(--brand-700)] transition-colors"
                >
                  Add Child
                  <img src={icons.plus} alt="" className="w-4 h-4" />
                </motion.button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence mode="popLayout">
                  {children.map((child, index) => (
                    <motion.div
                      key={child.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      onClick={() => handleViewProgress(child.id)}
                      className="p-4 rounded-lg border border-[var(--neutral-200)] hover:bg-[var(--neutral-200)] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-12 h-12 bg-[var(--brand-50)] rounded-lg flex items-center justify-center"
                        >
                          <img src={icons.child} alt="Child" className="w-6 h-6 text-[var(--brand-500)]" />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-[var(--text-default)]">{child.name}</h3>
                          <p className="text-[var(--muted)] text-sm">{child.grade} • {child.mainSubject}</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-xs text-[var(--muted)]">
                          <span>Academic Progress</span>
                          <span>{child.progress}%</span>
                        </div>
                        <div className="w-full bg-[var(--neutral-200)] rounded-full h-2">
                          <motion.div
                            variants={progressVariants}
                            initial="initial"
                            animate="animate"
                            custom={child.progress}
                            className="h-2 rounded-full bg-[var(--brand-500)]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                        <div className="flex items-center gap-1">
                          <img src={icons.tutor} alt="Tutor" className="w-3 h-3" />
                          {child.tutor}
                        </div>
                        <div className="flex items-center gap-1">
                          <img src={icons.clock} alt="Next Session" className="w-3 h-3" />
                          {child.nextSession}
                        </div>
                      </div>

                      <AnimatePresence>
                        {selectedChild === child.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-[var(--neutral-200)]"
                          >
                            <div className="flex gap-2">
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-3 rounded text-sm font-medium transition-colors"
                              >
                                View Details
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 bg-[var(--brand-500)] hover:bg-[var(--brand-600)] text-white py-2 px-3 rounded text-sm font-medium transition-colors"
                              >
                                Progress Report
                              </motion.button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Upcoming Sessions</h2>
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
                            <img src={icons.child} alt="Child" className="w-5 h-5 text-[var(--brand-500)]" />
                          </motion.div>
                          <div>
                            <h3 className="font-semibold text-[var(--text-default)]">{session.child}</h3>
                            <p className="text-[var(--muted)] text-sm">with {session.tutor}</p>
                          </div>
                        </div>
                        <motion.span
                          whileHover={{ scale: 1.1 }}
                          className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(session.status)}`}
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
                          onClick={() => handleMessageTutor(session.id)}
                          className="flex items-center gap-2 bg-[var(--neutral-200)] hover:bg-[var(--neutral-300)] text-[var(--text-default)] py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                        >
                          <img src={icons.message} alt="Message" className="w-4 h-4" />
                          Message Tutor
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
            {/* Recent Progress */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[var(--text-default)]">Recent Progress</h2>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-[var(--brand-500)] text-white text-xs font-bold px-2 py-1 rounded-full"
                >
                  {recentProgress.length}
                </motion.span>
              </div>
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {recentProgress.map((progress, index) => (
                    <motion.div
                      key={progress.id}
                      variants={listItemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="p-4 rounded-lg border border-[var(--neutral-200)] hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-[var(--text-default)] text-sm">{progress.child}</h3>
                          <p className="text-[var(--muted)] text-xs">{progress.subject}</p>
                        </div>
                        <motion.span
                          whileHover={{ scale: 1.1 }}
                          className="text-[var(--accent-500)] font-bold text-sm"
                        >
                          {progress.improvement}
                        </motion.span>
                      </div>
                      <p className="text-[var(--muted)] text-xs mb-2">{progress.details}</p>
                      <div className="text-[var(--muted)] text-xs flex justify-between">
                        <span>{progress.period}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-[var(--brand-500)] hover:text-[var(--brand-700)] transition-colors"
                        >
                          View Report
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Tutor Recommendations */}
            <div className="bg-white rounded-xl shadow-sm border border-[var(--neutral-200)] p-6">
              <h3 className="font-bold text-lg mb-4 text-[var(--text-default)]">Tutor Recommendations</h3>
              <div className="space-y-4">
                <AnimatePresence>
                  {tutorRecommendations.map((tutor, index) => (
                    <motion.div
                      key={tutor.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1 + index * 0.1 }}
                      className="p-3 rounded-lg border border-[var(--neutral-200)] hover:bg-[var(--neutral-200)] transition-colors"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-[var(--brand-50)] rounded-lg flex items-center justify-center">
                          <img src={icons.tutor} alt="Tutor" className="w-4 h-4 text-[var(--brand-500)]" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[var(--text-default)] text-sm">{tutor.name}</h4>
                          <p className="text-[var(--muted)] text-xs">{tutor.subject}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-[var(--muted)] mb-3">
                        <span>{tutor.experience} exp</span>
                        <span className="flex items-center gap-1">
                          <img src={icons.rating} alt="Rating" className="w-3 h-3" />
                          {tutor.rating}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs mb-3">
                        <span className="font-semibold text-[var(--text-default)]">{tutor.rate}</span>
                        <span className="text-[var(--muted)]">{tutor.availability}</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleBookTutor(tutor.id)}
                        className="w-full bg-[var(--brand-500)] hover:bg-[var(--brand-600)] text-white py-2 rounded text-sm font-medium transition-colors"
                      >
                        Book Session
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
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
