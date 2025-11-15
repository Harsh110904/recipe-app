import { Link } from "react-router-dom";

const RecipeCard = (props) => {
    const{id, image, instructions, ingredients, title, chef, category}= props.recipe;
  return (
    <Link
    to={`/recipes/details/${id}`}
     className="hover:scale-101 duration-150 block w-[20vw] rounded overflow-hidden">

{image ? (
  <img className="w-full h-40 object-cover object-fit rounded" src={image} alt={title} />
) : (
  <div className="w-full h-40 rounded border-2 border-dashed border-gray-500/60 bg-gray-900/30 flex items-center justify-center text-gray-400">
    No image
  </div>
)}
    <h1 className="px-2 mt-2 font-black ">{title}</h1>
    <small className="px-2 mt-2 text-red-300">{chef}</small>
    <p className="px-2 mt-2">{instructions.slice(0, 100)}... <small className="text-blue-400">more</small></p>
    </Link>
  )
}

export default RecipeCard