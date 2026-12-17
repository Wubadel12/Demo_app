import './App.css'
import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Addemploye from './pages/Addemploye'

function App() {
return(
<div className="app">
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/add-employee" element={<Addemploye/>}/> 
</Routes>
</div>
)
}

export default App
