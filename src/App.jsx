import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='min-h-screen bg-yellow-300 flex flex-col'>
      <Navbar/>

    </div>
   
  )
}

export default App
