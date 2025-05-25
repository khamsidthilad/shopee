import { FacebookFilled, InstagramFilled, TwitterCircleFilled } from '@ant-design/icons';
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer: React.FC = () => {
    const navigate = useNavigate(); // Fixed: Added parentheses to invoke the hook
    
    return (
        <div className='bg-gray-800 px-4 md:px-16 lg:px-28'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 py-8'>
                <div>
                    <h2 className='text-lg font-bold text-white mb-4'>About us</h2> {/* Fixed: changed md-4 to mb-4 */}
                    <p className='text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia quisquam odio deserunt sapiente vel! Cumque earum a quidem nesciunt hic? Amet ad temporibus quam ullam unde. Similique necessitatibus nostrum fugit?</p>
                </div>
                <div>
                    <h2 className='text-lg font-bold text-white mb-4'>Quick Links</h2>
                    <div className='mt-2 mb-3'>
                        <p onClick={() => navigate('/')} className='cursor-pointer hover:underline text-gray-300 py-1.5'>Home</p> {/* Fixed: changed '/shop' to '/' for Home */}
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/service')}>Service</p> {/* Fixed: changed '/product' to '/service' */}
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/contact')}>Contact</p> {/* Fixed: changed '/' to '/contact' */}
                        <p className='cursor-pointer hover:underline text-gray-300 py-1.5' onClick={() => navigate('/about')}>About</p> {/* Fixed: changed '/' to '/about' */}
                    </div>
                </div>
                <div>
                    <h2 className='text-lg text-white font-bold mb-4'>Follow us</h2> {/* Fixed: changed md-4 to mb-4 */}
                    <div className='flex space-x-4'>
                        <p className='text-blue-600 hover:underline cursor-pointer flex items-center'> {/* Fixed: changed blue-900 to blue-600 and added flex items-center */}
                            <FacebookFilled className='mr-2' />Facebook {/* Fixed: changed px-2 to mr-2 */}
                        </p>
                        <p className='text-sky-500 hover:underline cursor-pointer flex items-center'> {/* Fixed: changed sky-900 to sky-500, added cursor-pointer and flex items-center, fixed "Twiiter" to "Twitter" */}
                            <TwitterCircleFilled className='mr-2' />Twitter
                        </p>
                        <p className='text-pink-500 hover:underline cursor-pointer flex items-center'> {/* Fixed: changed orange-500 to pink-500 and added flex items-center */}
                            <InstagramFilled className='mr-2' />Instagram {/* Fixed: changed px-2 to mr-2 */}
                        </p>
                    </div>
                </div>
            </div>
            <div className='border-t border-gray-600 text-white text-center mt-5 py-8'> {/* Added border color */}
                <p>&copy; 2025 Code with Devmiler. All Rights Reserved.</p> {/* Fixed: proper copyright symbol, capitalization, and grammar */}
            </div>
        </div>
    )
}

export default Footer