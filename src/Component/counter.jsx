import React, { useState } from "react"
import "../counter.css"

function Counter() {
    //state variables
    var [initialVal, setInitialVal] = useState(0)
    var [msg, setMessage] = useState("")

    //function increment
    function increment() {
        if (initialVal == 100) {
            setMessage("You reached maximum limit")
        }
        else {
            setInitialVal(initialVal + 1)
            setMessage("")
        }
    }

    //function decrement
    function decrement() {
        debugger
        if (initialVal == 0) {
            setMessage("Minimum limit reached")
        }
        else {
            setInitialVal(initialVal - 1)
            setMessage("")
        }
    }

    //function decrement
    function reset() {
        setMessage("")
        setInitialVal(0)
    }

    return (
        <div className="main__content">
            <h1>Smart Counter</h1>
            <h1 id="Input-value">{initialVal}</h1>
            {msg && (<p style={{ color: "red" }}>{msg}</p>)}
            <div className="main__cintainer__min-max-limit">
                <p>Min-Limit: 0</p>
                <p>|</p>
                <p>Max-Limit: 100</p>
            </div>
            <div className="button-container">
                <button onClick={increment}>Increment</button>
                <button onClick={decrement}>Decrement</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    )
}

export default Counter