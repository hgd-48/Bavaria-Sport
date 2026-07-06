import React from 'react'

const Sp = ({icon,p1,p2}) => {
  return (<div className='flex gap-3'>

        <div className="">{icon}</div>

        <div className="text-white">

            <p className="font-bold text-[20px]">{p1}</p>
            <p className="">{p2}</p>

        </div>

    </div>
  )
}

export default Sp;