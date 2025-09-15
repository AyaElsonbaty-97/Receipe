import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router'

export default function PageDetails() {
 let {id}= useParams()

function getDetails() {
  return axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
}
 let {data, isLoading, isError, error} = useQuery({
     queryKey:['meal',id],
     queryFn:getDetails ,

   })

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (isError) {
    return <div>Error: {error.message}</div>
  }

  if (!data || !data.data || !data.data.meals || data.data.meals.length === 0) {
    return <div>No data found</div>
  }

  const meal = data.data.meals[0];

  return <>
  

  <h1 className='text-4xl pb-4  text-rose-800'>{meal.strMeal}</h1>
  <div className="flex flex-wrap mt-7">
  <div className="w-[40%] ml-7">
<img src={meal.strMealThumb} alt={meal.strMeal} />
  </div>
  
  
  <div className="w-[50%] flex flex-col justify-center items-center ml-9 text-center">
    <h3 className='text-4xl pb-4  text-rose-800'>Ingredients</h3>
    <div className="flex flex-col justify-center items-center border w-[60%] bg-white border-rose-800 rounded-4xl">
      <div className="flex w-full justify-between px-3 border-b-1 border-rose-800 gap-15 py-4 ">
        <span>{meal.strIngredient1}</span>
        <span>{meal.strMeasure1}</span>
      </div>
       <div className="flex w-full justify-between px-3 border-b-1 border-rose-800 gap-15 py-4  ">
        <span>{meal.strIngredient2}</span>
        <span>{meal.strMeasure2}</span>
      </div> <div className="flex w-full justify-between px-3 border-b-1 border-rose-800 gap-15 py-4">
        <span>{meal.strIngredient3}</span>
        <span>{meal.strMeasure3}</span>
      </div> <div className="flex  w-full justify-between px-3 gap-15 py-4">
        <span>{meal.strIngredient4}</span>
        <span>{meal.strMeasure4}</span>
      </div>
    </div>
  </div>
  <h1 className='text-4xl pb-4 mt-7 text-rose-800'>Instructions</h1>
<p className='w-[100%] px-5 mt-7'>{meal.strInstructions}</p>
  </div>
  </>
}
