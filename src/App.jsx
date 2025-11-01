import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { LoadingScreen } from './Components/LoadingScreen';
import { Navbar } from './Components/Sections/Navbar';
import { MobileMenu } from './Components/Sections/MobileMenu'
import { Home } from './Components/Sections/Home';
import { About } from './Components/Sections/About';
import { Projects } from './Components/Sections/Projects';
import { Contact } from './Components/Sections/Contacts';

import './index.css';
function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
    {!isLoaded && <LoadingScreen  onComplete = {()=> setIsLoaded(true) }/>}{" "}
      <div className={`min-h-screen transition-opacity duration-7000 
        ${isLoaded ? "opacity-100" : "opacity-0"} bg-black color-gray-100`}>
      </div>
      <Navbar menuOpen = {menuOpen} setMenuOpen={setMenuOpen}/>
      <MobileMenu menuOpen = {menuOpen} setMenuOpen={setMenuOpen}/>
      <Home />
      <About />
      <Projects />
      <Contact />


    </>
  )
}

export default App
