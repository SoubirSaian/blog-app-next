"use client"
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const SubscribersPage = () => {
    const [allEmail,setAllEmail] = useState([]);

    const fetchAllEmail = async () => {
        try {
            const res = await axios.get('/api/email');
            setAllEmail(res.data.emails);
            
        } catch (error) {
            console.log(error);
            
        }
    }

    const deleteEmail = async (mongoId) => {
        try {
            const deletedEmail = await axios.delete('/api/email',{params:{id: mongoId}});

            if(deletedEmail.data.success){
                toast.success(deletedEmail.data.msg);
            }
        } catch (error) {
            console.log(error);
            toast.error('failed deletion');
        }
    }

    return (
        <div className='flex-1 pt-5 px-5 sm:pt-12 sm:px-5'>
            <h2 className='text-center' >All Subscribers</h2>

            <div className='relative max-w-[600px] mx-auto h-[70vh] overflow-x-auto mt-4 border border-grey-400'>
                <table className='w-full text-sm text-gray-500 '>
                    <thead className='bg-gray-50 text-gray-700 text-xs text-left uppercase'>
                        <tr>
                            <th scope='col' className='px-6 py-3'>
                                Email Subscription
                            </th>
                            <th scope='col' className='hidden sm:block px-6 py-3'>
                                Date
                            </th>
                            <th scope='col' className='px-6 py-3'>
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr className='border-b bg-white text-left'>
                            <th scope='row' className='px-6 py-4 font-medium text-gray-900 whitespace-nowrap'> 
                                {/* {email ? email : 'No email'} */}
                                soubir2018@gmail.com
                            </th>
                            <td className='px-6 py-4 hidden sm:block'>{"11 jan 2025"}</td>
                            <td className='px-6 py-4 cursor-pointer'>X</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SubscribersPage;