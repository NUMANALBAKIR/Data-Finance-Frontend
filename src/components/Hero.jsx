import React from 'react'

const Hero = () => {
    return (
        <div className='text-white'>
            <div className='h-screen max-w-[800px] mt-[-96pxx] flex flex-col text-center mx-auto'>
                <p className='uppercase text-[#00df9a] my-3 '>
                    Growing with data analytics
                </p>
                <h1 className='my-2 font-bold text-4xl sm:text-6xl md:text-7xl'>
                    Grow with data.
                </h1>

                <p className='my-2 font-bold text-xl sm:text-3xl md:text-4xl'>Fast, flexible financing with BTB</p>

                <p className='my-2 font-bold text-xl sm:text-xl md:text-xl text-gray-400'>Monitor your data analytics to increase revenue for BTB, BTC, & SASS platforms.</p>

                <button className='bg-[#00df9a] text-white rounded-md w-[200px] mx-auto font-bold p-3 my-5'>
                    GET STARTED
                </button>

            </div>
        </div>
    )
}

export default Hero

