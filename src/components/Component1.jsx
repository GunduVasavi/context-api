import React from "react";
import Component1 from'./Component1'
const Component1 = ()  => {

const values = {
    a: "apple",
    b: "Batman",
    c: "cat",
    d: "dog",
    e: "elephant",
    f: "fish",
}

    return(
        <div>
            <Component2 values= {values}/>
        </div>
    )
}
export default  Component1;