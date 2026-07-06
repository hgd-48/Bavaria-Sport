import React from 'react'

const Card = ({srce,hh,p}) => {
  return (<div>

        <div className='relative border border-[#caf300] overflow-hidden ho'><img src={srce} alt="" className='hoi duration-500'/><div className="absolute top-0 left-0 w-full h-full bg-black opacity-30 hov duration-300"></div></div>

        <h3 className="text-[#caf300] text-3xl my-3">{hh}</h3>

        <p className="text-white text-[18px]">{p}</p>

  </div>
  )
}



export default Card