import React, { useContext } from 'react'
import { datacontext } from '../context/RecipeContext'

const Recipes = () => {
  const{data}= useContext(datacontext)
  return (
    <div>Recipes</div>
  )
}

export default Recipes