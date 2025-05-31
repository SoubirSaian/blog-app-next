"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';
import Link from 'next/link';


const Header = () => {
  const [email,setEmail] = useState('');

  const handleEmailSubscription = async (evt) => {
    evt.preventDefault();

    const formData = new FormData();
    formData.append('email',email);

    try {
      const res = await axios.post('/api/email',formData);

      if(res.data.success){
        toast.success(res.data.msg);
      }
    } catch (error) {
        console.log(error);
        toast.error(error.msg);
        
    } finally{
        setEmail('');
    }
  }

  return (
    <div className='px-5 py-5 md:px-12 lg:px-28'>
      <div className='flex items-center justify-between'>
        <Image src={assets.logo} width={160} alt='logo' className='w-[130px] sm:w-auto' />

        <Link href='/admin' className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000] cursor-pointer'>
            Admin Panel
            <Image src={assets.arrow} alt='arrow' className='w-3'/>
        </Link>
      </div>

      <div className='text-center my-8'>
        <h1 className='text-3xl sm:text-5xl font-medium'>Latest Blogs</h1>
        <p className='text-xs sm:text-base max-w-[700px] m-auto mt-4'>You will get all the latest tech related blog here. get up to date.</p>

        <form onSubmit={handleEmailSubscription} className='mt-7 flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto border border-black shadow-[-7px_7px_0px_#000000]'>
            <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder='Enter your mail' className='pl-4 outline-none' />
            
            <button type='submit' className='border-1 border-black px-3 py-3 sm:px-8 active:bg-gray-600 active:text-white cursor-pointer' >Subscribe</button>
        </form>
      </div>
    </div>
  )
}

export default Header
