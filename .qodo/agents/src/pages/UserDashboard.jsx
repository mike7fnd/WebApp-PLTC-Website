import React from 'react'

export default function UserDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold">Student Dashboard</h2>
        <p className="text-sm text-gray-600">View your bookings, messages, and recommended tutors.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded">
            <div className="font-semibold">Upcoming lessons</div>
            <div className="text-gray-600 text-sm mt-2">No upcoming lessons — browse tutors to schedule.</div>
          </div>
          <div className="p-4 border rounded">
            <div className="font-semibold">Messages</div>
            <div className="text-gray-600 text-sm mt-2">You have 1 new message.</div>
          </div>
          <div className="p-4 border rounded">
            <div className="font-semibold">Saved tutors</div>
            <div className="text-gray-600 text-sm mt-2">2 tutors saved</div>
          </div>
        </div>
      </div>
    </div>
  )
}
