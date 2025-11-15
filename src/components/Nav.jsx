import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex items-center justify-center gap-x-10 text-sm p-4 shrink-0'>
      <NavLink className={(e)=>e.isActive ? "text-red-300" : ""} to="/">
        Home
      </NavLink>
      <NavLink className={({isActive}) => isActive ? "text-red-300" : ""} to="/recipes">
        Recipes
      </NavLink>
      <NavLink className={({isActive}) => isActive ? "text-red-300" : ""} to="/about">
        About
      </NavLink>
      <NavLink className={({isActive}) => isActive ? "text-red-300" : ""} to="/fav">
        Favourites
      </NavLink>
      <NavLink className={({isActive}) => `px-4 py-2 bg-gray-900 rounded ${isActive ? 'text-red-300' : ''}`} to="/create-recipe">
        Create Recipe 
      </NavLink>

    </div>
  )
}

export default Nav