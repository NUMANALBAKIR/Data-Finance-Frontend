import React, { useState } from 'react'
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai'

const Navbar = () => {

    const [nav, setNav] = useState(false);

    const handleNav = () => {
        setNav(!nav);
    };

    return (
        <div className='text-white h-24 max-w-[1240px] flex justify-between items-center mx-auto px-4'>

            <h1 className='text-[#00df9a] text-3xl font-bold w-full'>REACT.</h1>

            <ul className='hidden md:flex'>
                <li className='p-4'>Home</li>
                <li className='p-4'>Company</li>
                <li className='p-4'>Resources</li>
                <li className='p-4'>About</li>
                <li className='p-4'>Contact</li>
            </ul>

            <div onClick={handleNav} className='block md:hidden'>
                {!nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
            </div>

            <div className={!nav ?
                'fixed top-0 left-0 border-r border-r-gray-200 w-[30%] h-full bg-gray-900 ease-in-out duration-500'
                : 'ease-in-out duration-500 fixed left-[-100%] '
            }
            >
                <h1 className='text-[#00df9a] text-3xl font-bold m-4'>REACT,</h1>

                <ul className='p-4 uppercase'>
                    <li className='p-4 border-b'>Home</li>
                    <li className='p-4 border-b'>Company</li>
                    <li className='p-4 border-b'>Resources</li>
                    <li className='p-4 border-b'>About</li>
                    <li className='p-4 border-b'>Contact</li>
                </ul>
            </div>

        </div>
    )
}

export default Navbar

