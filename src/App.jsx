import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout';
import Home from './compnants/Home/Home';
import Portfolio from './compnants/Portfolio/Portfolio';
import About from './compnants/About/About';
import Contact from './compnants/Contact/Contact';

export default function App() {

  
	let Routes = createBrowserRouter([
    {path:"/", element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:"portfolio",element:<Portfolio/>},
      {path:"about",element:<About/>},
      {path:"contact",element:<Contact/>},

    ]}
])


  return (
    <RouterProvider router={Routes}/>
  )
}

