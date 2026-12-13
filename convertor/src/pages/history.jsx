import{Routes,Route}from "react-router-dom";


function History({history}){
    return(
        <>
        {history.map((item,index)=>(
            <p key={index}>
                <p>{item.value} {item.from} = {item.result} {item.to}</p>
            </p>
        ))}
        </>
    );}


    export default History;