import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getEvent } from '../utils/fetchEvents'
import RSVP from './RSVP'

function EventDetails() {
    const { id } = useParams()

    const [event, setEvent] = useState()
    const [joinConfirm, setJoinConfirm] = useState(false)
    const [isJoined, setIsJoined] = useState(false)



    useEffect(() => {

        const fetchEvent = async () => {
            let response = await getEvent(id)
            console.log(response)
            setEvent(response)
        }
        fetchEvent()
    }, [id])

    return (
        <div className='p-2 w-[90%] mx-auto my-4'>
            <h1 className='text-center text-2xl my-2'>Details About The Event</h1>
            <div className='border-4 border-amber-300 p-2 rounded-sm flex flex-col gap-[20px] '>
                <h2 className='text-xl'>Event Name : {event?.title}</h2>
                <span className='font-bold text-orange-500'>Host : {event?.host}</span>

                <p className='font-semibold italic my-2 '>About : {event?.description}</p>

                <span>When : {event?.date}</span>
                <span>Where : {event?.location}</span>

                <span>Type of Event : {event?.type}</span>

                <button disabled={isJoined == true} onClick={() => {
                    setJoinConfirm(true)
                    setIsJoined(true)
                }} className='px-4 disabled:opacity-50 disabled:cursor-not-allowed py-2 border-2 rounded-md bg-blue-950 text-white cursor-pointer hover:bg-blue-900 font-bold'>{isJoined ? "Joined" : "Join"}</button>

                <Link to={"/explore-events"} className='px-2 hover:text-blue-400'>Go Back 👈</Link>
            </div>
            <RSVP joinConfirm={joinConfirm} setJoinConfirm={setJoinConfirm} />
        </div>
    )
}

export default EventDetails
