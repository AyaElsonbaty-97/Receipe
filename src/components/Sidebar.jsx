import React from 'react'
import logo from "../assets/464-4648340_cooking-recipe-logo-removebg-preview.png";
import { Link } from 'react-router';
export default function Sidebar() {
  return <>
  
  
<div>
  <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
    <span className="sr-only">Open sidebar</span>
    <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path clipRule="evenodd" fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z" />
    </svg>
  </button>
  <aside id="default-sidebar" className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
    <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
      <ul className="space-y-2 font-medium">
        <div className="mt-15 mr-4 "> <img src={logo} className='w-full hover:scale-150 ' width={'300px'} alt="" /></div>
       
         <li className='text-center hover:scale-110 shadow-xl p-3 mt-9 border border-rose-800 rounded-3xl hover:bg-rose-800 group'>
            <Link to={'/'} className='text-center text-rose-800 group-hover:text-white'>All Meals</Link>
         </li>
       
      </ul>
    </div>
  </aside>
 
</div>

  </>
}
