import React from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Topheader from './Components/Topheader/Topheader'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Classes from './Components/Classes/Classes'
import Teacherspage from './Components/Teachers/Teacherspage'

function App() {
  return (
    <>
    <BrowserRouter>
    <Topheader/>
    <Header/>
   
    <Routes>
      <Route path="/" element={ <Home/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/Classes" element={<Classes/>}></Route>
      <Route path="/teachers" element={<Teacherspage/>}></Route>
      <Route path="/gallery" element={<h1>Gallery page</h1>}></Route>
      <Route path="/blog" element={<h1>Blog page</h1>}></Route>
      <Route path="/shop" element={<h1>Shop page</h1>}></Route>
      <Route path="/contact" element={<h1>Contact page</h1>}></Route>
      <Route path="*" element={<h1>404 page not found</h1>}></Route>
    </Routes>

    </BrowserRouter>
    
    </>
  )
}

export default App