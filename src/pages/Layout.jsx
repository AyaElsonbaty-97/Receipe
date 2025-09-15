import React from 'react'
import { Outlet, useLocation } from 'react-router'
import Sidebar from '../components/Sidebar'

export default function Layout() {
  const location = useLocation();
  const isPageDetails = location.pathname.startsWith('/meal/');

  return <>
  <Sidebar/>

  <div className="sm:ml-64 p-4" style={isPageDetails ? { backgroundColor: 'rgb(244, 242, 238)' } : {}}>

<Outlet/>
  </div>

  </>
}
