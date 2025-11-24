import React from 'react'

export default function TutorDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold">Tutor Dashboard</h2>
        <p className="text-sm text-gray-600">Manage your lessons, availability, and student messages.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <div className="font-semibold">Upcoming lessons</div>
            <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
              <li>Calculus - Monday 10:00am</li>
              <li>Algebra - Wednesday 3:00pm</li>
            </ul>
          </div>
          <div className="p-4 border rounded">
            <div className="font-semibold">Earnings</div>
            <div className="text-gray-600 mt-2 text-lg font-bold">$1,540</div>
          </div>
        </div>
      </div>
    </div>
  )
}
