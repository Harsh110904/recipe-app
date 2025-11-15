import { useContext } from 'react'
import RecipeCard from '../components/RecipeCard'
import { recipecontext } from '../context/RecipeContext'

const Recipes = () => {
  const { data = [] } = useContext(recipecontext)
  const renderrecipes = data.map((recipe => (
   <RecipeCard key={recipe.id} recipe={recipe}/>
  )))
  return (
    <div className='flex flex-wrap gap-5'>{data.length>0 ? renderrecipes : "No recipes found"}</div>
  )
}

export default Recipes