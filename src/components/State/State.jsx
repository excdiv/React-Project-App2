import React, { useState } from "react";


function State() {

    const [count, setCount] = React.useState(0)

    function add() {
        setCount(prevCount => prevCount + 1)
    }

    function subtract() {
        setCount(prevCount => prevCount - 1)
    }

    return (
        <div counter>
            <button className="counter--minus" onClick={add}>+</button>
            <div className="counter--count">
                <h1>{count}</h1>
            </div>
            <button className="counter--plus" onClick={subtract}>-</button>
        </div>
    )
}

export default State