import React from "react";

 function HandleInput() {
    function input(value: string|number) {
        if (typeof value === "string") {
            console.log("String value: " + value);
        } else {
            console.log("Number value: " + value);
            

        
    }}
    type Person={name:string,age:number};
    type Employee={employeeid:number,position:string};
    type Staff=Person & Employee;
    const staffMember:Staff={name:"Alice",age:30,employeeid:1234,position:"Developer"};
    console.log(staffMember);
        return (
        <div>
            <h2>Handle Input Example</h2>
            <button onClick={() => input("Hello")}>Input String</button>
            <button onClick={() => input(42)}>Input Number</button>
        </div>
    );
 }
 export default HandleInput;