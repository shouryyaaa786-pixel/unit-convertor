import { Link } from "react-router-dom";
import "./homepage.css";
import lengthImg from "./Resources/length.png";
function Homepage() {
    return (
        <div className="front_ui">
            <h1 className="heading" >Unit Conversion</h1>
            <Link to="/history" className="heading">view History</Link><br />
            <div className="whole">
                <div className="first">
                    <button>
                        <Link to="/convertor/length" className="btn1"></Link>
                    </button>
                    <button ><Link to="/convertor/weight" className="btn2"></Link></button>
                    <button ><Link to="/convertor/time" className="btn3"></Link></button>
                </div>


                <div className="second">

                    <button ><Link to="/convertor/Data" className="btn4"></Link></button>
                    <button ><Link to="/convertor/speed" className="btn5"></Link></button>
                    <button ><Link to="/convertor/temperature" className="btn6"></Link></button>
                     <button ><Link to="/convertor/baseconvertor" className="btn7">Base Convertor</Link></button>
                </div>
            </div>


        </div>
    );
}


export default Homepage;