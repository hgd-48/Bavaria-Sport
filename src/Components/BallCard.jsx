import React from 'react'

const BallCard = ({srce,sp,h,price,style,styl}) => {
  return (<div className='w-full sha bg-[#1e2021] rounded overflow-hidden fo duration-300 min-h-[120px] max-w-69'>

                <div className='w-full h-60 overflow-hidden fo duration-300'><img className={style} src={srce} alt=""/></div>

               <div className="p-5 fo duration-300">

                 <p className="text-white text-[12px] font-bold ft">{sp}</p>

                <h2 className="text-2xl text-white font-bold mb-5 mt-2">{h}</h2>

                <div className="flex justify-between items-center"><p className="text-[#caf300] text-xl font-bold">{price}</p><svg className='bg-white hover:bg-[#caf300] duration-300 rounded p-1 cursor-pointer' width="30px" height="30px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#000000"><path d="M3 6H22L19 16H6L3 6ZM3 6L2.25 3.5" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M9.99219 11H11.9922M13.9922 11H11.9922M11.9922 11V9M11.9922 11V13" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11 19.5C11 20.3284 10.3284 21 9.5 21C8.67157 21 8 20.3284 8 19.5" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M17 19.5C17 20.3284 16.3284 21 15.5 21C14.6716 21 14 20.3284 14 19.5" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>

               </div>
           </div>
  )
}

export default BallCard