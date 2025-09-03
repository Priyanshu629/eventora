import React from 'react'

import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className='w-[90%] mx-auto  mt-[50px]'>


            <main className=' w-full flex flex-col items-center justify-center gap-2'>
                <div className='w-[40%] max-sm:w-[80%]' >
                <img loading='lazy' src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZXZlbnR8ZW58MHx8MHx8fDA%3D" alt="image" />
                </div>
                <h1 className='font-bold text-xl'>Welcome to <span className='text-pink-800 text-2xl'>Eventora</span> , single place for every events</h1>
                <p className='italic'>Explore events from different categories of your choice and participate</p>
                <Link className='px-3 py-1 border-2 rounded-sm  border-green-600 hover:text-yellow-700 ' to={'/explore-events'} >Explore 👉</Link>
            </main>



        </div>
    )
}

export default Home
