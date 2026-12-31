import { useState } from "react";
import "./TelexToUnicode.css"
import data from "../data/t2u.json";

function Act({ dataact }) {
    const [linable, setLinable] = useState(false);
    const [left, setLeft] = useState('');
    const [right, setRight] = useState('');
    const [ans, setAns] = useState(null);
    return (
        <div className="act">
            <h3>Màn chơi {dataact.id}</h3>
            <div className="act-show">
                <div className="left">
                {
                    dataact.left.map((item) => <p className={item}>{item}</p>)
                }
            </div>
            <div className="linearea">

            </div>
            <div className="right">
                {
                    dataact.right.map((item) => <p className={item}>{item}</p>)
                }
            </div>
            </div>
        </div>
    )
}

function TelexToUnicode() {
    return (
        data.map((item) => (
            <Act dataact={item} />
        )
        )
    )
}
export default TelexToUnicode;