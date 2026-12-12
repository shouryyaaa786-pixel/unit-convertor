import Category from "./category.jsx";
import {useState}from "react";
const Categories=[
  "Length",
  "Weight",
  "Temperature",
  "Volume",
  "Data",
  "Time"
]


function App(){
  const[select,setSelect]= useState(" ");
  return(
    <>
   {Categories.map((item)=>(
    <button key={item} onClick={()=>setSelect(item)}>
      {item}
    </button>
   ))}


   <h2>selected:{select}</h2>
    </>
  );
}


export default App;