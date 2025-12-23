import React from "react";
import Component3 from'./Component3'
import{ AppContext } from '../context/App Context'
const Component2 = ()  =>{
    const{a, b} = useContext(AppContext)
    return(
        <div>
            <h4>This is a from Component2 :{a}</h4>
            <h4>This is b from Component2 :{a}</h4>
            <Component3/>
        </div>
    )
}
export default  Component2;