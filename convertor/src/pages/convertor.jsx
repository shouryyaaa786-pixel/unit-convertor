import{useParams} from "react-router-dom";
import{useState}from "react";
const units={
    length:["meter","kilometer","centimeter","millimeter","micrometer","nanometer","mile","yard","foot","inch"],
    weight:["kilogram","gram","milligram","microgram","tonne","pound","ounces"],
    temperature:["celcius","fahrenheit","kelvin"],
    volume:["liter","millimeter","cubic meter","cubic centimeter",
        "cubic foot","gallon","quart","pint","cup"
    ],
    data:["bit","byte","kilobyte","megabyte","gigabyte","terrabyte"]
}


function Convertor(){
    const[from,setFrom]=useState("");
    const[to,setTo]=useState("");           
    const {category} = useParams();
    const currentUnits = units[category.toLowerCase()] || [];
    return(
        <>
        <h1>{category} convertor</h1>

        <input type="number" placeholder="Enter value"
        />
        <br/>
        <select placeholder="from" value={from} onChange={(e) => setFrom(e.target.value)}>
        
            {currentUnits.map((unit) => (
                <option key={unit} value={unit}>
                    {unit}
                </option>
            ))}
        </select>
        <br/>
        <select placeholder="to" value={to} onChange={(e) => setTo(e.target.value)}>
            {currentUnits.map((unit) => (
                <option key={unit} value={unit}>
                    {unit}
                </option>
            ))}
        </select>

            <h2>Result: </h2>

            <button>Convert</button>
            <p>from :{from}, To:{to}</p>

        </>
    );
}

export default Convertor;