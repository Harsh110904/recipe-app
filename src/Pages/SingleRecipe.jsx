import { useContext } from "react"
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"
import { recipecontext } from "../context/RecipeContext"


const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext)
  const params = useParams()
  const recipe = data.find((recipe) => recipe.id === Number(params.id))
  console.log(recipe)
  const Navigate = useNavigate()

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: recipe.title,
      chef: recipe.chef,
      category: recipe.category,
      instructions: recipe.instructions,
      ingredients: recipe.ingredients,
      image: recipe.image
    }
  })
  const submitHandler = (recipe) => {
    const index = data.findIndex((recipe) => recipe.id === Number(params.id))
    const copydata = [...data]
    copydata[index] = { ...copydata[index], ...recipe }
    setdata(copydata)
    toast.success("Recipe Updated!")
  }
  const DeleteHandler = () => {
    const filterdata = data.filter((r) => r.id !== Number(params.id))
    setdata(filterdata)
    toast.success("Recipe Deleted")
  }
  const favourite= JSON.parse(localStorage.getItem("fav"));
  const FavHandler=()=>{

  }
  const UnfavHandler=()=>{

  }

  return recipe ? (

    <div className=" max-w-screen-xl h-full min-h-0 w-full mx-auto box-border px-3 sm:px-4 py-4 sm:py-5 grid gap-4 sm:gap-5 md:grid-cols-2 items-stretch overflow-y-auto md:overflow-hidden">
      <div className="left space-y-3 md:overflow-y-auto min-h-0 md:h-full pr-1 relative">
        {favourite.includes(recipe)?
         <i onClick={FavHandler}
        className="absolute top-0 right-0 text-2xl text-red-400 ri-heart-line cursor-pointer"></i>: <i onClick={UnfavHandler} 
        className="absolute top-0 right-0 text-2xl text-red-400 ri-heart-fill cursor-pointer hidden"></i>}
        <h1 className="text-xl font-bold">{recipe.title}</h1>
        <img className="w-full aspect-video max-h-48 sm:max-h-56 object-cover rounded-lg shadow" src={recipe.image} alt="" />
        <p className="text-gray-300 leading-relaxed text-sm break-words whitespace-pre-line">{recipe.instructions}</p>
      </div>
      <form className="right bg-gray-800 rounded-lg shadow p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-5 max-w-md w-full mx-auto min-h-0 md:h-full md:overflow-y-auto" onSubmit={handleSubmit(submitHandler)}>
        <input
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition' {...register("image")}
          type="url"
          placeholder='Enter image url'
        />
        <small
          className='text-red-400'>Upload image of the recipe
        </small>


        <textarea
          rows={5}
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition resize-y' {...register("instructions")}
          placeholder='Write instructions'
        ></textarea>

        <textarea
          rows={5}
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition resize-y' {...register("ingredients")}
          placeholder='Write ingredients (one per line)'
        ></textarea>

        <input
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition' {...register("title")}
          type="text"
          placeholder='Recipe Title'
        />
        <input
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition' {...register("chef")}
          type="text"
          placeholder='Chef Name'
        />

        <select
          className='w-full border border-gray-700 rounded-md bg-gray-900 text-white p-3 text-base outline-none focus:border-blue-500 transition' {...register("category")} >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
        </select>
        <div className="flex gap-4">
          <button className='mt-3 block bg-blue-900 px-4 py-2 rounded text-base'>Update Recipe</button>
          <button type="button" onClick={DeleteHandler} className='mt-3 block bg-red-900 px-4 py-2 rounded text-base'>Delete Recipe</button>
        </div>
      </form>
    </div>) : "Recipe not found"

}

export default SingleRecipe