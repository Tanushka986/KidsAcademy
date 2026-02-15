import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Components/pages/Home'
import Result from './Components/pages/Result'
import Buycredit from './Components/pages/Buycredit'



const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
  
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path='/result' element={<Result/>}/>
       <Route path='/buycredit' element={<Buycredit/>}/>
       <Route path='*' element={<h1>404 not found</h1>}></Route>
    </Routes>
    <Footer/>
    
  
    </BrowserRouter>
    </>
  )
}

export default App
