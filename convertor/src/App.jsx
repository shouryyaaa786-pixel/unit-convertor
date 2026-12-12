// import Category from "./category.jsx";
// import {useState}from "react";
import{Routes,Route}from  "react-router-dom";

import Homepage from "./pages/homepage.jsx";
import Convertor from "./pages/convertor.jsx";
// const Categories=[
//   "Length",
//   "Weight",
//   "Temperature",
//   "Volume",
//   "Data",
//   "Time"
// ]


function App(){
  return(
    <>
  <Routes>
    <Route path="/" element={<Homepage />} />
    <Route path="/convertor/:category" element={<Convertor />} />
  </Routes>

</>
  )
  }


export default App;