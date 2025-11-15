import { Route, Routes } from 'react-router-dom'
import About from '../Pages/About'
import Create from '../Pages/Create'
import Home from '../Pages/Home'
import Recipes from '../Pages/Recipes'
import SingleRecipe from '../Pages/SingleRecipe'
import PageNotFound from '../Pages/PageNotFound'

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/recipes" element={<Recipes />} />
       <Route path="/recipes/details/:id" element={<SingleRecipe />} />
      <Route path="/create-recipe" element={<Create />} />
      <Route path="*" element={<PageNotFound/>} />
    </Routes>
  )
}


export default Mainroutes