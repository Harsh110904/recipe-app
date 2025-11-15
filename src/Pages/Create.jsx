import { nanoid } from 'nanoid'
import { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { recipecontext } from '../context/RecipeContext'

const Create = () => {
  const Navigate=useNavigate()
    const{data, setdata}= useContext(recipecontext)
    const{register, handleSubmit, reset} = useForm()
    const submitHandler=(recipe)=>{
        recipe.id= nanoid()
       console.log(recipe)
       setdata([...data, recipe])
       toast.success("New recipe created!")
       reset()
       Navigate("/recipes")
    }
  return (
  <form onSubmit={handleSubmit(submitHandler)}>
   <input
       className=' border-b outline-none p-1 block' {...register("image")} 
       type="url" 
       placeholder='Enter image url'
       /> 
     <small
       className='text-red-400'>Upload image of the recipe
       </small>
        

    <textarea 
       className='mb-5 border-b outline-none p-1 block' {...register("instructions")} 
       placeholder='Write instructions'
       ></textarea> 

<textarea 
       className='mb-5 border-b outline-none p-1 block' {...register("ingredients")} 
       placeholder='Write ingredients'
       ></textarea> 
      
      <input 
      className='mb-5 border-b outline-none p-1 block' {...register("title")}
       type="text"
       placeholder='Recipe Title'
       />
       <input
       className='mb-5 border-b outline-none p-1 block' {...register("chef")}
       type="text"
       placeholder='Chef Name'
       />

<select
       className=' border-b outline-none p-1 block' {...register("category")} >
        <option value="breakfast">Breakfast</option>
         <option value="lunch">Lunch</option>
        <option value="dinner">Dinner</option>
        </select>

      <button className='mt-5 block bg-gray-900 px-4 py-2 rounded '>Save Recipe</button>
     
   </form>
  )
}

export default Create