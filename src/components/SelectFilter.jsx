import React from 'react'

function SelectFilter({ val, filters, selectType, setFilters }) {
    return (
        <div>
            <select value={val == "type" ? filters.type : filters.location} onChange={(e) => setFilters(prev => {
                return { ...prev, [val]: e.target.value }
            })} className='border-2  max-w-[200px]  rounded-md p-2 ' >
                <option value="">Filter by types</option>
                {
                    selectType?.map((val, index) => {
                        return <option key={index} value={val}>{val}</option>
                    })
                }
            </select>
        </div>
    )
}

export default SelectFilter
