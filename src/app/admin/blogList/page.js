"use client"
import { assets, blog_data } from '@/assets/assets';
import Image from 'next/image';
// import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const BlogListPage = () => {
    const [allBlog,setAllBlog] = useState([]);

    //fetch all book function
    const fetchBlogList = async () => {
        const res = await axios.get('/api/book');
        setAllBlog(res.data.allBlog);
    }

    //delete a blog item from the list
    // const deleteBlog = async (Id)  => {
    //     try {
            
    //         const res = await axios.delete('/api/blog',{
    //             params:{
    //                 id: Id
    //             }
    //         });

    //         if(res.data.success){
    //             toast.success(res.data.msg);
    //             //call fetchBookList() function to update ui
    //             fetchBookList();
    //         }
    //     } catch (error) {
    //         console.log(error);
            
    //         toast.error(error.msg);
    //     }
    // }

    useEffect(() => {
        fetchBlogList();
    },[]);

    return (
        <div className='flex-1 pt-5 px-5 sm:pt-12 sm:px-12'>
            <h1 className='text-center text-2xl font-bold'>All Blog</h1>

            <div className='m-6 '>

                <table className="table-auto">
                    <thead>
                        <tr>
                            <th>Author</th>
                            <th>Blog Title</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        
                        {
                            blog_data.map((item,index) => (

                                <div key={index}>
                                    <tr>

                                        <td className='flex space-2 items-center'>
                                            <Image src={assets.profile_icon} alt='icon' width={50} height={50}/>
                                            {item.author}
                                        </td>
                                        <td>{item.title}</td>
                                        <td>X</td>
                                    </tr>
                                    <hr />
                                </div>
                                
                            ))
                        }
                        
                    </tbody>
                </table>
            </div>
             
        </div>
    );
};

export default BlogListPage;