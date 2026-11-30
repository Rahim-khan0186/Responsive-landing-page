import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Routes/Home'
import About from './Routes/About'
import Contact from './Routes/Contact'

function App() {
  return (
    <div className='min-h-screen bg-amber-400 font-semibold'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App
