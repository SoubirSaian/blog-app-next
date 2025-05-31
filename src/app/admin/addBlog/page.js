"use client"
import React, { useState } from 'react';
import { assets } from '@/assets/assets';
import Image from 'next/image';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddBlogPage = () => {
    const [img,setImg] = useState(null);
    const [data,setData] = useState({title:'',description:'',category:'',author:'',authorImg: '/Author_Img.png'});


    //handle add new book function
    const onchangeHandler = async (e) => {
        e.preventDefault();
        console.log(data,img);
        
        
        var formData = new FormData();
        formData.append("image", img);
        formData.append('title',data.title);
        formData.append('description',data.description);
        formData.append('category',data.category);
        formData.append('author',data.author);    
        formData.append('authorImg',data.authorImg);    
       
         
        try {
            
            const response = await axios.post('/api/blog',formData);

            if(response.data.success){
                toast.success(response.data.msg);
                setImg(false);
                setData({title:'',description:'',category:'',author:'Shakespiere',authorImg:'/author_img.png'});
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }   
    }

    return (
        <>
            <form onSubmit={onchangeHandler} className='px-10 pt-6'>

                {/* add image file */}
                <p className='text-xl'>Add Thumbnail</p>
                <label htmlFor="image">
                    <Image src={!img ? assets.upload_area : URL.createObjectURL(img)} width={180} height={90} alt='icon'/>    
                </label> 
                <input onChange={(e) => setImg(e.target.files[0])} type="file" id='image' hidden required />  

                <p className='text-xl mt-4'>Blog Name</p> 
                <input name='title' onChange={(e) => setData((prev) => ({...prev,title:e.target.value}))} value={data.title} type="text" className='w-full sm:w-[400px] mt-4 px-3 py-2 border' placeholder='Enter blog name' required />

                <p className='text-xl mt-4'>Author title</p> 
                <input name='author' onChange={(e) => setData((prev) => ({...prev,author:e.target.value}))} value={data.author} type="text" className='w-full sm:w-[400px] mt-4 px-3 py-2 border' placeholder='Enter author name' required />

                <p className='text-xl mt-4'>Blog description</p> 
                <textarea name='description' onChange={(e)=> setData((prev)=>({...prev,description:e.target.value}))} value={data.description} rows={3} type="text" className='w-full sm:w-[400px] mt-4 px-3 py-2 border' placeholder='Enter blog description' required />

                <p className='text-xl mt-4'>Select Category</p>
                <select name="category" onChange={(e) => setData((prev) => ({...prev,category:e.target.value}))} value={data.category} className='w-60 px-3 py-2 border text-gray-500'>
                    <option value="Startup">Startup</option>
                    <option value="Technology">Technology</option>
                    <option value="Lifestyle">Lifestyle</option>
                </select>
                <br />

                <button type='submit' className='mt-8 w-55 h-12 px-12  bg-black text-white'>Add</button>

            </form>  
        </>
    );
};

export default AddBlogPage;
