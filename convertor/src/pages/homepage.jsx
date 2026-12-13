import {Link} from "react-router-dom";
function Homepage(){
    return(
        <>
        <h1>unit conversion</h1>
        <button><Link to="/convertor/length">Length</Link></button>
        <button><Link to="/convertor/weight">Weight</Link></button>
        <button><Link to="/convertor/time">Time</Link></button>
        <button><Link to="/convertor/Data">Data</Link></button>
        <button><Link to="/convertor/speed">Speed</Link></button>
        <button><Link to="/convertor/temperature">Temperature</Link></button>

        <Link to="/history">view History</Link>
        </>
    );
}


export default Homepage;