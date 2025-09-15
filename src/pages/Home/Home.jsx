import React from "react";
import AllCategory from "../../components/AllCategory";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link, useSearchParams } from "react-router";


export default function Home() {
const [searchparams] = useSearchParams()

let category =searchparams.get('c')

console.log(category);

category=category? category : 'Beef'

function allMeals() {
  return axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
  
}


let {data ,isLoading} = useQuery({
    queryKey:['allmeals',category],
    queryFn:allMeals ,
    select: (data) => data.data.meals
  })

  console.log(data);
  
if (isLoading) {
  return (
      <>
        <h1 className="text-4xl text-rose-800  flex gap-4 text-center justify-center mt-7 ">
          <span>Loading</span>
          <svg className="size-10  text-rose-800"
            fill="#000000"
            viewBox="0 0 32 32"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <title>spinner</title>{" "}
              <path d="M0 16q0 0.832 0.576 1.44t1.44 0.576h4q0.8 0 1.408-0.576t0.576-1.44-0.576-1.408-1.408-0.576h-4q-0.832 0-1.44 0.576t-0.576 1.408zM4.096 25.888q0 0.832 0.608 1.44t1.408 0.576 1.408-0.576l2.816-2.816q0.608-0.608 0.608-1.408t-0.608-1.44-1.408-0.576-1.408 0.576l-2.816 2.848q-0.608 0.576-0.608 1.376zM4.096 6.112q0 0.832 0.608 1.408l2.816 2.848q0.576 0.576 1.408 0.576t1.408-0.576 0.608-1.44-0.608-1.408l-2.816-2.816q-0.576-0.608-1.408-0.608t-1.408 0.608-0.608 1.408zM14.016 30.016q0 0.832 0.576 1.408t1.408 0.576 1.408-0.576 0.608-1.408v-4q0-0.832-0.608-1.408t-1.408-0.608-1.408 0.608-0.576 1.408v4zM14.016 6.016q0 0.832 0.576 1.408t1.408 0.576 1.408-0.576 0.608-1.408v-4q0-0.832-0.608-1.408t-1.408-0.608-1.408 0.608-0.576 1.408v4zM21.056 23.104q0 0.8 0.608 1.408l2.816 2.816q0.576 0.576 1.408 0.576t1.44-0.576 0.576-1.44-0.576-1.376l-2.848-2.848q-0.576-0.576-1.408-0.576t-1.408 0.576-0.608 1.44zM21.056 8.928q0 0.832 0.608 1.44t1.408 0.576 1.408-0.576l2.848-2.848q0.576-0.576 0.576-1.408t-0.576-1.408-1.44-0.608-1.408 0.608l-2.816 2.816q-0.608 0.576-0.608 1.408zM24 16q0 0.832 0.576 1.44t1.44 0.576h4q0.8 0 1.408-0.576t0.576-1.44-0.576-1.408-1.408-0.576h-4q-0.832 0-1.44 0.576t-0.576 1.408z"></path>{" "}
            </g>
          </svg>
        </h1>
      </>
    );
}

if (data) {
  return (
    <>
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-800 to-rose-50">
        Learn, Cook, Eat Your Food
      </h1>
      <AllCategory/>

<div className="flex flex-wrap  justify-center">
{data.map((meal)=><div className=" mt-9 p-4  w-[25%]">
<div className="shadow-xl border py-5 border-rose-800 rounded-4xl flex justify-center flex-col  items-center ">
<div className="flex justify-center">
        <img src={meal.strMealThumb} className="w-[130px] rounded-full" alt="" />

</div>
        <h4 className="text-rose-800 text-center my-2">{meal.strMeal.split(' ' , 2).join(' ')}</h4>
        <div className="text-center hover:scale-120 w-[60%] p-3 mt-3 border border-rose-800 rounded-3xl hover:bg-rose-800 group">
          <Link  className='text-center text-rose-800 group-hover:text-white' to={`/meal/${meal.idMeal}`}>View details</Link>
        </div>
        

</div>
      </div>)} 
</div>
      
    </>
  );
}
  
}
