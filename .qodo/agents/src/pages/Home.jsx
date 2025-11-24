import React from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'

const tutorCard = (i) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -2 }}
    className="card"
    key={i}
  >
    <div className="flex items-start gap-4">
      <div className="w-16 h-16 bg-gradient-to-br from-[var(--brand-500)] to-[var(--brand-700)] rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-md">

      </div>
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-[var(--text-default)] text-lg">Alex Tutor</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-1 bg-[var(--brand-50)] text-[var(--brand-700)] text-xs font-medium rounded-full">Math</span>
              <span className="px-2 py-1 bg-[var(--neutral-200)] text-[var(--text-default)] text-xs font-medium rounded-full">Physics</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            <Icon name="star" size={16} />
            <span className="font-semibold text-sm">4.9</span>
          </div>
        </div>

        <p className="mt-3 text-[var(--muted)] text-sm leading-relaxed">
          Experienced educator with 10+ years teaching high school mathematics and physics.
          Passionate about problem solving and exams prep.
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm">
            <div className="flex items-center gap-1 text-[var(--text-default)]">
              <Icon name="clock" size={14} />
              <span>$30/hr</span>
            </div>
            <div className="flex items-center gap-1 text-[var(--accent-500)]">
              <Icon name="check-circle" size={14} />
              <span>Available</span>
            </div>
          </div>
          <button className="btn btn-primary">
            Contact
          </button>
        </div>
      </div>
    </div>
  </motion.div>
)

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--neutral-100)] to-[var(--neutral-200)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="hero rounded-2xl relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <h1 className="text-4xl font-bold mb-4">
                Find the Perfect Tutor for Your Learning Journey
              </h1>
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                Personalized lessons, flexible scheduling, and verified tutors across multiple subjects.
                Start your path to academic excellence today.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-white text-[var(--brand-500)] hover:bg-[var(--brand-50)] px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl">
                  Get Started Today
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-6 py-3 rounded-xl font-semibold transition-all duration-200 backdrop-blur-sm">
                  Browse All Tutors
                </button>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/10 to-transparent" />
          </div>
        </motion.section>

        {/* Main Content */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-8"
        >
          {/* Tutors Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[var(--text-default)]">Available Tutors</h2>
              <div className="flex items-center gap-3">
                <select className="bg-white border border-[var(--neutral-200)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-500)] focus:border-transparent">
                  <option>All Subjects</option>
                  <option>Mathematics</option>
                  <option>Physics</option>
                  <option>English</option>
                </select>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search tutors..."
                    className="bg-white border border-[var(--neutral-200)] rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-500)] focus:border-transparent w-64"
                  />
                  <Icon name="search" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--neutral-400)]" size={16} />
                </div>
              </div>
            </div>

            <div className="list-grid">
              {Array.from({ length: 6 }).map((_, i) => tutorCard(i))}
            </div>

            {/* Load More */}
            <div className="flex justify-center mt-8">
              <button className="btn btn-ghost">
                Load More Tutors
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Popular Subjects */}
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[var(--brand-50)] rounded-lg flex items-center justify-center">
                  <Icon name="book" className="text-[var(--brand-500)]" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-default)]">Popular Subjects</h3>
                  <p className="text-sm text-[var(--muted)]">Most requested topics</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Mathematics', 'English', 'Programming', 'Science', 'Physics', 'Chemistry'].map((subject) => (
                  <span
                    key={subject}
                    className="pill hover:bg-[var(--brand-50)] hover:text-[var(--brand-700)] transition-all duration-200 cursor-pointer"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="card">
              <h3 className="font-semibold text-[var(--text-default)] mb-4">How It Works</h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: "Search Tutors", desc: "Find by subject, level, or availability" },
                  { step: 2, title: "View Profiles", desc: "Check ratings, experience, and reviews" },
                  { step: 3, title: "Book Sessions", desc: "Schedule lessons that fit your calendar" }
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[var(--brand-500)] text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <div className="font-medium text-[var(--text-default)] text-sm">{item.title}</div>
                      <div className="text-[var(--muted)] text-xs mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-[var(--brand-500)] to-[var(--brand-700)] rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-4">Learning Success</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Active Tutors</span>
                  <span className="font-semibold">48+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Students Helped</span>
                  <span className="font-semibold">1.2k+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/80">Success Rate</span>
                  <span className="font-semibold">98%</span>
                </div>
              </div>
            </div>
          </aside>
        </motion.section>
      </div>
    </div>
  )
}
