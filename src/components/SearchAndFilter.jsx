import React from 'react'
import SelectFilter from './SelectFilter'
import { useGlobal } from '../context/global'

function SearchAndFilter() {
    const { events, setFilters, clearFilter, filters, searchText, setSearchText } = useGlobal()


    let types = []
    let locations = []
    events?.forEach(evnt => {
        if (!types.includes(evnt.type)) {
            types.push(evnt.type);
        }
    });
    events?.forEach(evnt => {
        if (!locations.includes(evnt.location)) {
            locations.push(evnt.location);
        }
    });



    return (
        <div className='w-[100%] mx-auto p-2 flex gap-[20px] justify-center my-4 flex-wrap'>

            {/* search by title */}
            <input value={searchText} onChange={(e) => setSearchText(e.target.value)} className='border-2 px-2 py-1' type="text" placeholder='Search by Event name' />

            {/* filter by types */}
            <SelectFilter val="type" filters={filters} selectType={types} setFilters={setFilters} key={"types"} />

            {/* filter by location */}
            <SelectFilter val="location" filters={filters} selectType={locations} setFilters={setFilters} key={"location"} />

            {/* filter by date */}

            <input value={filters.date} onChange={(e) => setFilters(prev => {
                return { ...prev, date: e.target.value }
            })} type="date" className='border-2 p-1 rounded-md' />

            <button onClick={clearFilter} className='border-4 cursor-pointer hover:border-red-400 px-2 rounded-sm'>Clear Filters ✅</button>

        </div>
    )
}

export default SearchAndFilter
