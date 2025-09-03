import React from 'react'
import { Link } from 'react-router-dom'

function EventCard({ id, title, date, location }) {
  return (
    <div className='w-[300px] max-w-[300px] px-2 rounded-md flex flex-col gap-2 border-2 min-h-[200px] justify-center'>
      <span className='font-bold text-xl text-orange-600'>{title}</span>
      <span className='font-semibold italic'>When : {date}</span>
      <span className='font-bold text-green-800'>Location : {location}</span>

      <Link to={`/details/${id}`} className='px-3 py-1 bg-green-600 text-white hover:text-gray-800' >See Details</Link>

    </div>
  )
}

export default EventCard
