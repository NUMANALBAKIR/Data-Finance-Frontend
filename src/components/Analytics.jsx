import React from 'react'
import laptop from '../assets/laptop.jpg'

const Analytics = () => {
    return (
        <div className='w-full bg-white py-16 px-4'>
            <div className='max-w-[1240px] mx-auto grid md:grid-cols-2'>
                <img className='w-[500px] mx-auto my-4' src={laptop} alt="/" />
                <div>
                    <p>DATA ANALYTICS DASHBOARD</p>

                    <h1>Manage Data Analytics Centrally</h1>

                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab sed asperiores dignissimos. Beatae voluptatibus ipsum, qui facere deleniti voluptatum? Dicta dignissimos id molestias, ullam vero natus fugiat odit sed enim.</p>
                </div>
            </div>
        </div>
    )
}

export default Analytics

