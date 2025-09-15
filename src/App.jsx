
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import Layout from './pages/Layout'
import PageDetails from './pages/PageDetails/PageDetails'
import Home from './pages/Home/Home'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'


export default  function App() {
const router =  createBrowserRouter([
  {path:'' ,element:<Layout/>,children:[
    {index:true ,element:<Home/>},
    {path:'meal/:id',element:<PageDetails/>}
  ]}
])

const queryClient = new QueryClient()
  return <>
  <QueryClientProvider client={queryClient}>
     <RouterProvider router={router}></RouterProvider>
  </QueryClientProvider>
 
  </>
}


