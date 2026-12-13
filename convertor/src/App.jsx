// import Category from "./category.jsx";
// import {useState}from "react";
import{Routes,Route}from  "react-router-dom";
import{useEffect, useState}from "react";
import History from "./pages/history.jsx";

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
  const[history,setHistory]=useState(()=>{
    return JSON.parse(localStorage.getItem("history"))||[]
  });

  useEffect(()=>{
    localStorage.setItem("history",JSON.stringify(history));
  },[history]);
  
  return(
   
    <>
  <Routes>
    <Route path="/" element={<Homepage />} />
    {/* <Route path="/convertor/:category" element={<Convertor  setHistory={setHistory}/>} /> */}
  {/* </Routes> */}

  <Route
  path="/convertor/:category"
  element={<Convertor setHistory={setHistory} />}
/>

  <Route path="/history"
   element={<History history={history} />}
    />

    
  <Route path="/history" element={<History history={history} setHistory={setHistory}/>}/>
  </Routes>


</>
  );
  }


export default App;