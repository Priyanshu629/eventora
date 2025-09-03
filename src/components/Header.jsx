import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import AddEvent from './AddEvent'

function Header() {

    const [addFormDialog, setAddFormDialog] = useState(false)

    const location = useLocation()
    return (
        <header className='w-full p-2 bg-purple-400 flex flex-col items-center gap-[10px]'>
            <h1 className='text-2xl font-bold   text-white '>Eventora</h1>
            {location.pathname == "/explore-events" && <button onClick={() => setAddFormDialog(true)} className='border-2 rounded-md text-white p-2 bg-orange-600  hover:text-black'>Add New Event +</button>}

            <AddEvent addFormDialog={addFormDialog} setAddFormDialog={setAddFormDialog} />
        </header>
    )
}

export default Header
