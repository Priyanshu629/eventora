import React from 'react'
import EventCard from './EventCard'
import Pagination from './Pagination'
import SearchAndFilter from './SearchAndFilter'
import { useGlobal } from '../context/global'

function Events() {
    const { filteredEvents, start, end, events } = useGlobal()
    return (
        <div className='w-full p-2 '>
            {/* search and filter  */}
            <SearchAndFilter key={"search and filter"} />

            <p className='text-center italic font-bold my-2'>{filteredEvents?.length !== 0 ? `Showing ${filteredEvents?.length} of ${events?.length}` : "No Events Found"}</p>


            {/* list of events */}
            <section className='w-[90%] mx-auto p-2 flex items-center justify-center gap-[20px] flex-wrap'>
                {
                    filteredEvents?.slice(start, end)?.map((evnt) => {
                        return <EventCard key={evnt.id} {...evnt} />
                    })
                }
            </section>

            {/* pagination */}
            {filteredEvents?.length > 5 && <Pagination key={"pagination"} />}
        </div>
    )
}

export default Events
