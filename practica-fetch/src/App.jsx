import { useState } from 'react'
import './App.css'
import {BrowserRouter as Router, Routes, Route} from "react-router";

import Home from "./pages/Home";
import Nav from "./components/Nav";
import DragonBall from "./pages/DragonBall";
import RickAndMorty from "./pages/RickAndMorty";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Router>
            <Nav />
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/dragon' element={<DragonBall />}/> 
                <Route path='/RickMorty' element={<RickAndMorty />}/> 
            </Routes>
        </Router>
    </>
  )
}

export default App;