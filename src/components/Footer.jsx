import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-600">
        <div>
          <div className="font-bold">Tutorbnb</div>
          <div>Connecting students and tutors worldwide • 2025</div>
        </div>
        <div className="flex gap-6">
          <div>
            <div className="font-semibold">Company</div>
            <div className="text-gray-500">About • Careers • Press</div>
          </div>
          <div>
            <div className="font-semibold">Support</div>
            <div className="text-gray-500">Help Center • Privacy • Terms</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
