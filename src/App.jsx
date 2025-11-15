import React from 'react'
import Nav from './components/Nav'
import Mainroutes from './routes/Mainroutes'

const App = () => {
  return (
    <div className='w-screen h-dvh bg-black text-white font-thin overflow-hidden flex flex-col'>
      <Nav />
      <div className='flex-1 min-h-0 px-[10%] py-5'>
        <Mainroutes />
      </div>
    </div>
  )
}

export default App