import React from 'react'

const Checkdiv = ({title,qnt,t}) => {
  return (<div className='text-white flex justify-between items-center gap-8 p-2 hover:bg-[#282a2b] duration-300 rounded'>

        <div className="flex gap-3 items-center">
       
            <label className="custom-checkbox-label"><input type="checkbox" class="hidden-checkbox" /><span className="checkbox-custom"></span></label>

            <p className="font-bold">{title}</p>

         </div>

         <p className="text-gray-400 font-bold">{qnt}</p>
  
  </div>

  )
}

export default Checkdiv