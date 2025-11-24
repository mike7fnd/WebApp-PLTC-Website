import React from 'react'

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <p className="text-sm text-gray-600">Manage tutors, users, and site content from this control panel.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded">
            <div className="font-semibold">Pending tutor approvals</div>
            <div className="text-gray-500 text-sm mt-2">3 tutors awaiting verification</div>
          </div>
          <div className="p-4 border rounded">
            <div className="font-semibold">Active users</div>
            <div className="text-gray-500 text-sm mt-2">1,234 students</div>
          </div>
          <div className="p-4 border rounded">
            <div className="font-semibold">Reports</div>
            <div className="text-gray-500 text-sm mt-2">2 reports to review</div>
          </div>
        </div>
      </div>
    </div>
  )
}
