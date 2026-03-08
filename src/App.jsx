import { useState } from 'react'
import './App.css'
import './Components/Navbar/Navheader.jsx'
import Banner from './Components/Banner/Banner.jsx'
import Program from './Components/Program/Program.jsx'
import About from './Components/About/About.jsx'
import Gallery from './Components/Gallery/Gallery.jsx'
import Testimonial from './Components/Testimonial/Testimonial.jsx'
import Contact from './Components/Contact/Contact.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Navheader from './Components/Navbar/Navheader.jsx'

function App() {

  return (
    <>
    <Navheader/>
    <Banner/>
    <Program/>
    <About/>
    <Gallery/>
    <Testimonial/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App
