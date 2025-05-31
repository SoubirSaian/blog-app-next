"use client"
import React, { useEffect, useState } from 'react';
import BlogItem from './BlogItem.jsx';
// import axios from 'axios';
import { blog_data } from '@/assets/assets';

const BlogList = () => {
    const [menu,setMenu] = useState('All');
    // const [blogs,setblogs] = useState([]);

    // const fetchAllBlog = async () => {
    //     const response = await axios.get('/api/blog');
    //     // console.log(response.data.allBook);
        
    //     setblogs(response.data.allBook);
    // }

    // useEffect(() => {
    //     fetchAllBlog();
    // },[]);

    

    return (
        <div>
            <div className='flex justify-center gap-6 my-10'>
                <button onClick={() => setMenu('All')} className={menu === 'All' ? 'bg-black text-white py-1 px-4 rounded-sm cursor-pointer' : ''}>All</button>

                <button onClick={() => setMenu('Technology')} className={menu === 'Technology' ? 'bg-black text-white py-1 px-4 rounded-sm cursor-pointer' : ''}>Technology</button>

                <button onClick={() => setMenu('Startup')} className={menu === 'Startup' ? 'bg-black text-white py-1 px-4 rounded-sm cursor-pointer' : ''}>Startup</button>

                <button onClick={() => setMenu('Lifestyle')} className={menu === 'Lifestyle' ? 'bg-black text-white py-1 px-4 rounded-sm cursor-pointer' : ''}>Lifestyle</button>
            </div>

            <div className='mb-16 flex flex-wrap justify-around gap-1 gap-y-10 mx-12 md:mx-24 lg:mx-16 '>
                {
                    blog_data.filter((item) => (menu === 'All' ? true : (item.category === menu ) ) ).map((item,index) => {

                        return <BlogItem key={index} image={item.image} title={item.title} category={item.category} description={item.description} id={item.id} />
                    })
                }
            </div>
        </div>
    );
};

export default BlogList;