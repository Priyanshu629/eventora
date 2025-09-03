import React from 'react'

function RSVP({ joinConfirm, setJoinConfirm }) {
    return (
        <div className={`transition-transform duration-200 ${joinConfirm ? "scale-100" : "scale-0"} opacity-90 px-2 bg-gray-800 fixed top-0 left-0 w-full h-full flex justify-center items-center`}>

            <div className='max-w-[500px] rounded-md border-2 bg-white  text-black p-2 font-bold flex justify-between gap-[20px]'>
                <span className='text-2xl my-3'>🌟 Congrats!! 😀 you have joined</span>
                <button onClick={() => setJoinConfirm(false)} className=' border-2 w-[60px] bg-gray-600 text-white rounded-sm text-xl'>x</button>
            </div>

        </div>
    )
}

export default RSVP
