import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
// import Navbar from "../components/Navabar"

function App(){
  return(
    <>
    <Routes>
      <Route path='/home' element={<Home/>} />
      <Route path='/nav' element={<Navbar/>} />
    </Routes>
    </>
  )
}

export default App