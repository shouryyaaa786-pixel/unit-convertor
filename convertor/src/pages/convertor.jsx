import{useParams} from "react-router-dom";
function Convertor(){
    const {category} = useParams();
    return(
        <>
        <h1>{category} convertor</h1>

        <input type="number" placeholder="Enter value"/>
        <br/>
        <select placeholder="from">
            <option>option1</option>
        </select>
        <br/>
        <select placeholder="to">
            <option>option1</option>
            </select>

            <h2>Result: </h2>

            <button>Convert</button>

        </>
    );
}

export default Convertor;