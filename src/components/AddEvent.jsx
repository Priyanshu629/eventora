import React from 'react'
import { addEvent } from '../utils/fetchEvents'
import { useGlobal } from '../context/global'

function AddEvent({ addFormDialog, setAddFormDialog }) {
    const { fetchAllEvents } = useGlobal
    ()

    const handleAddEvent = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const response = await addEvent(formData)
        if (response) {

            alert("Event Added Successfully")
            e.target.reset()

            await fetchAllEvents()

            setTimeout(() => {

                setAddFormDialog(false)
            }, 1000)
        }
    }

    return (
        <div className={`transition-transform duration-200 ${addFormDialog ? "scale-100" : "scale-0"} opacity-90 bg-gray-600 fixed top-0 left-0 w-full h-full flex justify-center items-center px-2`}>

            <div className='w-[600px] max-w-[600px] p-4 bg-black text-white border-2 rounded-md'>
                <div className='w-full p-2 flex justify-between'>
                    <h1 className='text-2xl font-bold'>Add New Event 🌟</h1>
                    <button onClick={() => setAddFormDialog(false)} className='text-xl px-4 border-2 text-white rounded-md hover:text-red-400'>x</button>
                </div>
                <form onSubmit={handleAddEvent} className=' flex flex-col gap-[10px]'>



                    {/* title */}
                    <div className='font-bold '>
                        <label htmlFor="title">Title</label>
                        <input name='title' id='title' className='w-full p-2 border-2 border-green-800' type="text" placeholder='Enter the title of your event' />
                    </div>

                    {/* description */}
                    <div className='font-bold '>
                        <label htmlFor="desc">Description</label>
                        <textarea name='description' id='desc' className='w-full p-2 border-2 border-green-800' placeholder='Enter the description of your event' />
                    </div>

                    {/* host name */}
                    <div className='font-bold '>
                        <label htmlFor="host">Host Name</label>
                        <input name='host' id='host' className='w-full p-2 border-2 border-green-800' type="text" placeholder='Enter the host name of your event' />
                    </div>

                    {/* location */}
                    <div className='font-bold '>
                        <label htmlFor="loc">Location </label>
                        <input name='location' id='loc' className='w-full p-2 border-2 border-green-800' type="text" placeholder='Enter the location of your event' />
                    </div>

                    {/* type */}
                    <div className='font-bold '>
                        <label htmlFor="type">Type </label>
                        <input name='type' id='type' className='w-full p-2 border-2 border-green-800' type="text" placeholder='Enter the type of your event' />
                    </div>

                    {/* date */}
                    <div className='font-bold '>
                        <label htmlFor="date">Date </label>
                        <input name='date' id='date' className='w-full p-2 border-2 bg-white text-black border-green-800' type="date" />
                    </div>


                    <button type='submit' className='bg-yellow-500 p-2 border-2 rounded-md hover:border-green-600'>Add + </button>
                </form>

            </div>
        </div>
    )
}

export default AddEvent
