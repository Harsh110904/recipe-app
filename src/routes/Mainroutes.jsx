import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from '../Pages/About'
import Create from '../Pages/Create'
import Home from '../Pages/Home'
import Recipes from '../Pages/Recipes'

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/create-recipe" element={<Create />} />
    </Routes>
  )
}


export default Mainroutes