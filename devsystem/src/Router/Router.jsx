import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Sobre from '../Pages/Sobre'
import Login from '../Pages/Login'
import NavBar from '../Components/NavBar'
import HomeLogado from '../Pages/HomeLogado'
import Pessoas from '../Pages/pessoas'

export default function Router() {
  const logado = sessionStorage.getItem("logado")
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            logado === "true"
              ? <Navigate to="/homeLogado" />
              : <Login />
          }
        />
        <Route path="/sobre" element={<Sobre />} />
        <Route
          path="/home-logado"
          element={
            logado === "true"
              ? <HomeLogado />
              : <Navigate to="/" />
          }
        />

        <Route 
        path="/pessoas"
        element={
          sessionStorage.getItem("logado")  === "true"
             ? <Pessoas />  
           : <Navigate to="/" replace/>
        } />

      </Routes>
    </BrowserRouter>
  )
}
