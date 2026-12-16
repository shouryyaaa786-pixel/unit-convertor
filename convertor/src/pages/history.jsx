//  


function History({history,setHistory}){
    return(
        <>

        <button onClick={()=>setHistory([])}>clear History</button>

        {history.length===0?(

            <p>No calculation yet</p>
        )
        
        :(
        history.map((item,index)=>(
            <p key={index}>
                {item.value} {item.from} = {item.result} {item.to}
            </p>
        ))
    )}
        </>
    );}


    export default History;


