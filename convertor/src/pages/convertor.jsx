import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import "./convertor.css";
const units = {
    length: ["meter", "kilometer", "centimeter", "millimeter", "micrometer", "nanometer", "mile", "yard", "foot", "inch"],
    weight: ["kilogram", "gram", "milligram", "microgram", "tonne", "pound", "ounces"],
    temperature: ["celcius", "fahrenheit", "kelvin"],
    volume: ["liter", "milliliter", "cubicmeter", "cubiccentimeter",
        "cubicfoot", "gallon", "quart", "pint", "cup"
    ],
    data: ["bit", "byte", "kilobyte", "megabyte", "gigabyte", "terrabyte"],
    speed: ["meterpersecond", "kilometerpersecond", "milesperhour", "knot", "footpersecond"],
    time: ["seconds", "minutes", "hours", "microsecond", "millisecond", "day", "week", "month", "year"],
    baseconvertor: ["decimal", "binary", "octal", "hex",]
}

const Factors = {
    length: {
        meter: 1, kilometer: 1000, centimeter: 0.01, millimeter: 0.001, micrometer: 0.000001, nanometer: 0.000000001, mile: 1609.34, yard: 0.9144, foot: 0.3048, inch: 0.0254
    },
    weight: { gram: 1, kilogram: 1000, milligram: 0.001, microgram: 0.000001, tonne: 1000000, pound: 453.592, ounces: 28.3495 },

    volume: { liter: 1, milliliter: 0.001, cubicmeter: 1000, cubiccentimeter: 0.001, cubicfoot: 28.3168, gallon: 3.78541, quart: 0.946353, pint: 0.473176, cup: 0.24 },

    data: { bit: 1, byte: 8, kilobyte: 8000, megabyte: 8000000, gigabyte: 8000000000, terrabyte: 8000000000000 },

    speed: { meterpersecond: 1, kilometerpersecond: 1000, milesperhour: 0.44704, knot: 0.514444, footpersecond: 0.3048 },

    temperature: { celcius: 1, fahrenheit: 1, kelvin: 1 },
    time: { seconds: 1, minutes: 60, hours: 3600, day: 86400, week: 604800, month: 259200, year: 31536000, millisecond: 0.001, microsecond: 0.000001 },
    baseconvertor: { binary: 1, octal: 1, hex: 1, decimal: 1 }

}




function Convertor({ setHistory }) {
    const [error, setError] = useState("");
    const [result, setResult] = useState(0);
    const [value, setValue] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");

    const { category } = useParams();
    const currentUnits = units[category.toLowerCase()] || [];

    useEffect(() => {
        setFrom(currentUnits[0] || "");
        setTo(currentUnits[1] || currentUnits[0] || "");
        setResult(0);
    }, [category]);


    function saveHistory(result) {
        setHistory(previous => [...previous, { id: Date.now(), category, value, from, to, result }]);
    }

    function swap() {
        let swapped = from;
        setFrom(to);
        setTo(swapped);
    }


    function temperature() {
        let answer;
        const v = Number(value);

        if (from === to) {
            answer = v
        }

        else if (from === "celcius" && to === "fahrenheit") {
            answer = (v * 9 / 5) + 32;
        }
        else if (from === "celcius" && to === "kelvin") {
            answer = v + 273.15;
        }
        else if (from === "fahrenheit" && to === "kelvin") {
            answer = ((v - 32) * 5 / 9) + 273.15;
        }
        else if (from === "fahrenheit" && to === "celcius") {
            answer = ((v - 32) * 5 / 9);
        }
        else if (from === "kelvin" && to === "celcius") {
            answer = v - 273.15;
        }
        else if (from === "kelvin" && to === "fahrenheit") {
            answer = ((v - 273.15) * 9 / 5) + 32;
        }

        setResult(answer);
        saveHistory(answer);
    }
    function binaryConvertor() {

        let answer;
        const v = Number(value);
        if (from === "decimal" && to === "binary") {
            answer = v.toString(2);

        }
        else if (from === "decimal" && to === "octal") {
            answer = v.toString(8);

        }

        else if (from === "decimal" && to === "hex") {
            answer = v.toString(16);

        }
        else if (from === "binary" && to === "decimal") {
            answer = parseInt(value, 2);

        }
        else if (from === "octal" && to === "decimal") {
            answer = parseInt(value, 8)

        }
        else if (from === "hex" && to === "decimal") {
            answer = parseInt(value, 16)

        }
        setResult(answer);
        saveHistory(answer);

    }

    function Calculation(from, to, value) {
        if (value === "") {
            setError("Please enter a value");
            return;
        }

        if (!from || !to) {
            setError("Please select both units");
            return;
        }

        if (!Factors[category.toLocaleLowerCase()]) {
            setError("Invalid category");
            return;
        }
        setError("");






        // if(!from||!to||value==="")return;

        if (category.toLowerCase() === "temperature") {
            temperature();
            return;
        }

        else if (category.toLowerCase() === "baseconvertor") {
            binaryConvertor();
            return;
        }
        else {


            const result = (value * from) / to;
            setResult(result);
            saveHistory(result);
        }
    }





    return (
        <div className="main-box">
            
            <h1 className="heading">{category} Convertor</h1>

            <input className="inp-box" type="number" placeholder="Enter value"
                value={value} onChange={(e) => setValue(e.target.value)} />

            <br />

            {/* {console.log(value)} */}
            <select className="from" placeholder="from" value={from} onChange={(e) => setFrom(e.target.value)}>

                {currentUnits.map((unit) => (
                    <option key={unit} value={unit}>
                        {unit}
                    </option>
                ))}
            </select>
            <br />
            <button className="swap" onClick={swap}>Swap Unit</button><br />
            {console.log("Category:", category)}
            {console.log("Current Units:", currentUnits)}
            <select className="to" placeholder="to" value={to} onChange={(e) => setTo(e.target.value)}>
                {currentUnits.map((unit) => (
                    <option key={unit} value={unit}>
                        {unit}
                    </option>
                ))}
            </select>

            <h2 className="result">Result:{Number(result).toFixed(8)} {to}</h2>

            <button className="btn" onClick={() => Calculation(Factors[category.toLowerCase()][from], Factors[category.toLowerCase()][to], value)}>Convert</button>
            {/* <p>from :{from}, To:{to}</p> */}

            {error && <p style={{ color: "Red" }}>{error}</p>}


        </div>
    );
}

export default Convertor;