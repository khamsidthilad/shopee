import { FacebookFilled, InstagramFilled, TwitterCircleFilled } from '@ant-design/icons';
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer: React.FC = () => {
    const navigate = useNavigate(); // Fixed: Added parentheses to invoke the hook
    
    return (
        <div className='bg-gray-800 px-4 md:px-16 lg:px-28'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 py-8'>
                <div>
                    <h2 className='text-lg font-bold text-white mb-4'>About us</h2>
                    <p className='text-gray-300'>ຮ້ານ Miler Shoes ໄດ້ສ້າງຕັ້ງຂຶ້ນໃນວັນທີ 9 ເດືອນ ກັນຍາ ປີ 2022 ໂດຍທ່ານ ວິໄຊ ສີວົງພານິດ ຕັ້ງຢູ່ບ້ານ ພະຂາວ ເມືອງໄຊທານີ ນະຄອນຫຼວງວຽງຈັນ</p>
                </div>
                <div>
                    <h2 className='text-lg font-bold text-white mb-4'>Quick Links</h2>
                    <div className='mt-2 mb-3'>
                        <p onClick={() => navigate('/')} className='cursor-pointer hover:underline text-gray-300 py-1.5'>Home</p> 
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/service')}>Service</p>
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/contact')}>Contact</p> 
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/about')}>About</p>
                    </div>
                </div>
                <div>
                    <h2 className='text-lg text-white font-bold mb-4'>Follow us</h2> 
                    <div className='flex space-x-4'>
                        <p className='text-blue-600 hover:underline cursor-pointer flex items-center'> 
                            <FacebookFilled className='mr-2' />Facebook 
                        </p>
                        <p className='text-sky-500 hover:underline cursor-pointer flex items-center'> 
                            <TwitterCircleFilled className='mr-2' />Twitter
                        </p>
                        <p className='text-pink-500 hover:underline cursor-pointer flex items-center'> 
                            <InstagramFilled className='mr-2' />Instagram 
                        </p>
                    </div>
                </div>
            </div>
            <div className='border-t border-gray-600 text-white text-center mt-5 py-8'> 
                <p>&copy; 2025 Code with Devmiler. All Rights Reserved.</p> 
            </div>
        </div>
    )
}

export default Footer