import { Routes,Route } from "react-router-dom"
import Header from "./Components/Header"
import Home from "./Pages/Home"
import Ball from "./Pages/Ball"
import Eqp from "./Pages/Eqp"
import Adv from "./Pages/Adv"
import Horse from "./Pages/Horse"
import Vip from "./Pages/VIP"
import Error from "./Pages/Error"
import Shirt from "./Pages/Shirt"
import Footer from "./Components/Footer"

const App = () => {
  return (<>

    <Header/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/ball' element={<Ball/>}/>
      <Route path='/shirts' element={<Shirt/>}/>
      <Route path='/equipments' element={<Eqp/>}/>
      <Route path='/advanture' element={<Adv/>}/>
      <Route path='/horse' element={<Horse/>}/>
      <Route path='/vip' element={<Vip/>}/>
      <Route path='/*' element={<Error/>}/>
    </Routes>
  
    <Footer/>
  
    </>
    
  )
}

export default App