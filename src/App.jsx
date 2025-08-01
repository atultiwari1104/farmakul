import { BrowserRouter as Router,Routes,Route } from "react-router-dom"

import Registration from './registration.jsx'
import Login from './login.jsx'
import Nav from "./nav"
import Home from "./home.jsx"
function App() {
  

  return (
    <>
      <Router>
    <Nav/>
    <Routes>
      <Route path="/registration" element={<Registration/>}></Route>
    <Route  path="/login" element={<Login/>}></Route>
     <Route  path="/home" element={<Home/>}></Route>
    </Routes>
   </Router>
    </>
  )
}

export default App
