import { nanoid } from 'nanoid'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipecontext } from '../context/RecipeContext'

const Create = () => {
    const{data, setdata}= useContext(recipecontext)
    const{register, handleSubmit} = useForm()
    const submitHandler=(recipe)=>{
        recipe.id= nanoid()
       console.log(recipe)

       const copydata= [...data]
       copydata.push(recipe)
       setdata(copydata)
       reset()
    }
  return (
   <form onSubmit={handleSubmit(submitHandler)}>
    <textarea 
        className=' border-b outline-none p-1 block' {...register("image")} 
        type="url" 
        placeholder='Enter image url'
        ></textarea> 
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
      
      <textarea 
        className='mb-5 border-b outline-none p-1 block' {...register("title")}
         type="text"
         placeholder='Recipe Title'
         ></textarea>

<select
        className=' border-b outline-none p-1 block' {...register("category")} >
         <option value="cat-1">Category 1</option>
         <option value="cat-2">Category 2</option>
         <option value="cat-3">Category 3</option>
         </select>

      <button className='mt-5 block bg-gray-900 px-4 py-2 rounded '>Save Recipe</button>
     
   </form>
  )
}

export default Create