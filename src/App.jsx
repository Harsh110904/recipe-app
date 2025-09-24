import React from 'react'
import Nav from './components/Nav'
import Mainroutes from './routes/Mainroutes'

const App = () => {
  return (
    <div className='py-10 px-[10%] w-screen h-screen bg-gray-800 text-white font-thin '>
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App