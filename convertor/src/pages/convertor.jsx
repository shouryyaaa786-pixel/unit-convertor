import{useParams} from "react-router-dom";
import{useState}from "react";
const units={
    length:["meter","kilometer","centimeter","millimeter","micrometer","nanometer","mile","yard","foot","inch"],
    weight:["kilogram","gram","milligram","microgram","tonne","pound","ounces"],
    temperature:["celcius","fahrenheit","kelvin"],
    volume:["liter","millimeter","cubicmeter","cubiccentimeter",
        "cubic-foot","gallon","quart","pint","cup"
    ],
    data:["bit","byte","kilobyte","megabyte","gigabyte","terrabyte"]
}

const Factors={
    length:{
        meter:1,kilometer:1000,centimeter:0.01,millimeter:0.001,micrometer:0.000001,nanometer:0.000000001,mile:1609.34,yard:0.9144,foot:0.3048,inch:0.0254
    },
    weight:{ gram:1,kilogram:1000,milligram:0.001,microgram:0.000001,tonne:1000000,pound:453.592,ounces:28.3495},

    volume:{liter:1,millimeter:0.001,cubicmeter:1000,cubiccentimeter:0.001,cubicfoot:28.3168,gallon:3.78541,quart:0.946353,pint:0.473176,cup:0.24},

    data:{bit:1,byte:8,kilobyte:8000,megabyte:8000000,gigabyte:8000000000,terrabyte:8000000000000},

    temperature:{celcius:1,fahrenheit:1,kelvin:1}

    }


    

function Convertor(){
    const [result,setResult]=useState(0);
    const[value,setValue]=useState(0);
    const[from,setFrom]=useState("meter");
    const[to,setTo]=useState("kilometer");           
    const {category} = useParams();
    const currentUnits = units[category.toLowerCase()] || [];

    function Calculation(from,to,value){
        if(!from||!to||!value)return;
        const result=(value*from)/to;
        setResult(result);
    }


    return(
        <>
        <h1>{category} convertor</h1>

        <input type="number" placeholder="Enter value"
          value={value} onChange={(e)=>setValue(e.target.value)}/>
          
        <br/>

        {/* {console.log(value)} */}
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

            <h2>Result:{result} {to} </h2>

            <button onClick={() => Calculation(Factors[category.toLowerCase()][from], Factors[category.toLowerCase()][to], value)}>Convert</button>
            <p>from :{from}, To:{to}</p>

        </>
    );
}

export default Convertor;