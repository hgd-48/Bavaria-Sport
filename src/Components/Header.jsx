import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/',           label: 'من نحن' },
  { to: '/ball',       label: 'عالم الكرات' },
  { to: '/shirts',            label: 'التصميمات' },
  { to: '/equipments', label: 'المعدات' },
  { to: '/advanture',  label: 'عالم المغامرة' },
  { to: '/horse',      label: 'الفروسية' },
  { to: '/vip',        label: 'VIP', extra: 'ft' },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const closeMenu = () => setMenuOpen(false)

  const isActive = (to) => to === '' ? false : pathname === to

  return (
    <>
    
        <header className='px-15 py-3 max-[800px]:px-5 bg-[#0c0e0f] shadow-xs shadow-[#b0d500]  sticky left-0 top-0 z-40'>

          <div className='flex gap-5 justify-between items-center'>
            <div className="text-3xl bg-[#0c0e0f] text-[#caf300] font-bold ft max-[550px]:text-xl">BAVARIA SPORT</div>

            <nav className="text-white font-bold max-[1000px]:hidden">
                <ul className="flex gap-5">
                    {navLinks.map(({ to, label, extra }) => (
                      <li key={label} className={`cursor-pointer hli hover:text-[#caf300] duration-300 ${extra || ''} ${isActive(to) ? 'active text-[#caf300]' : ''}`}>
                        <Link to={to}>{label}</Link>
                        <div className={`h-0.5 mt-1 bg-[#caf300] duration-300 navdiv ${isActive(to) ? 'w-full' : 'w-0'}`}></div>
                      </li>
                    ))}
                </ul>
            </nav>

            <div className="text-[#caf300] flex justify-center items-center">

                <div className="p-3 rounded-[5px] bg-transparent cursor-pointer hover:bg-[#333536] duration-300"><svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M19.5 22C20.3284 22 21 21.3284 21 20.5C21 19.6716 20.3284 19 19.5 19C18.6716 19 18 19.6716 18 20.5C18 21.3284 18.6716 22 19.5 22Z" fill="#caf300" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M9.5 22C10.3284 22 11 21.3284 11 20.5C11 19.6716 10.3284 19 9.5 19C8.67157 19 8 19.6716 8 20.5C8 21.3284 8.67157 22 9.5 22Z" fill="#caf300" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.5 4H22L20 15H15.5M16.5 4L15.5 15M16.5 4H10.75M15.5 15H11.5M10.75 4H5L7 15H11.5M10.75 4L11.5 15" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5 4C4.83333 3.33333 4 2 2 2" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 15H7H5.23077C3.44646 15 2.5 15.7812 2.5 17C2.5 18.2188 3.44646 19 5.23077 19H19.5" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>
                <div className="p-3 rounded-[5px] bg-transparent cursor-pointer hover:bg-[#333536] duration-300"><svg width="24px" height="24px" stroke-width="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4.271 18.3457C4.271 18.3457 6.50002 15.5 12 15.5C17.5 15.5 19.7291 18.3457 19.7291 18.3457" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>
                
                <div className="flex flex-col gap-1 hovhead w-fit h-fit min-[1000px]:hidden cursor-pointer" onClick={() => setMenuOpen(true)}>
                    <div className="w-8 h-1 rounded-2xl bg-[#809905] hd duration-200"></div>
                    <div className="w-8 h-1 rounded-2xl bg-[#809905] hd duration-400"></div>
                    <div className="w-8 h-1 rounded-2xl bg-[#809905] hd duration-600"></div>
                </div>
           
            </div>
          </div>

          <nav className={`text-white font-bold ${menuOpen ? 'block' : 'hidden'}`}>
                <ul className="flex gap-5 items-center justify-center flex-col">
                    <li onClick={closeMenu} className='w-8 h-8 p-2 border hover:border-[#caf300] rounded-full hover:text-[#caf300] duration-300 flex justify-center items-center ft cursor-pointer'>x</li>
                    {navLinks.map(({ to, label, extra }) => (
                      <li key={label} onClick={closeMenu} className={`cursor-pointer hli hover:text-[#caf300] duration-300 ${extra || ''} ${isActive(to) ? 'active text-[#caf300]' : ''}`}>
                        <Link to={to}>{label}</Link>
                        <div className={`h-0.5 mt-1 bg-[#caf300] duration-300 navdiv ${isActive(to) ? 'w-full' : 'w-0'}`}></div>
                      </li>
                    ))}
                </ul>
            </nav>

        </header>

    </>
  )
}

export default Header