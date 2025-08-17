
import { Outlet } from 'react-router-dom';
import Foter from './../compnants/Foter/Foter';
import Navbar from './../compnants/Navbar/Navbar';



export default function Layout() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Foter/>
    </>
  )
}