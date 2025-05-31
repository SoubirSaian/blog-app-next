"use client"
import React, { useEffect, useState } from 'react';
import { assets, blog_data } from '@/assets/assets';
import { useParams } from 'next/navigation';
// import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/Footer';


const BlogId = () => {
    const params = useParams();
    const [data,setData] = useState(null);

    const fetchOneBookData = async () => {
        
        // const response = await axios.get(`/api/blog`,{
        //     params:{
        //         id: params.id
        //     }
        // });

        // setData(response.data.blog);

        for(let i = 0; i < blog_data.length; i++){
            if(Number(params.id) === blog_data[i].id){
                setData(blog_data[i]);
                break;
            }
        }
        
    }

    useEffect(() => {
        fetchOneBookData();
    },[]);
    // console.log(data);
    
    return (
        <div className='bg-gray-200 px-5 pt-5 md:px-12 lg:px-24'>
            
            <div className='flex justify-between items-center px-12'>
                <Link href='/'>
                    <Image src={assets.logo} alt='logo' className='w-[130px] sm:w-auto' />
                </Link>
            
                <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000] cursor-pointer'>
                    Admin Panel <Image src={assets.arrow} alt='icon'  /> 
                </button>
            </div>
            {
                data && (
                    <div className='text-center mt-12 mb-18'>
                        <h1 className='text-2xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>

                        <Image src={data.author_img} width={60} height={60} alt='author_Img' className='mx-auto mt-6 border border-white rounded-full' />
                        
                        <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>

                        

                            <Image src={data.image} alt='image' width={500} height={400} className='mx-auto'/>
                        

                        <h1 className='my-8 text-[26px] font-semibold'>Introduction</h1>

                        {/* this is something interesting */}
                        <div className='blog-content' dangerouslySetInnerHTML={{__html:data.description}} >

                        </div>

                        <div className='my-24'>
                            <p className='text-black font-semibold my-4'>Share this blog on your social media app: </p>

                            <div className='flex items-center justify-center'>
                                <Image src={assets.facebook_icon} alt='media-icon' width={50} />
                                <Image src={assets.twitter_icon} alt='media-icon' width={50} />
                                <Image src={assets.googleplus_icon} alt='media-icon' width={50} />
                            </div>
                        </div>
                    </div>
                    
                )
            }

            <Footer/>
        </div>
    );
};

export default BlogId;