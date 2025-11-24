import React from "react";



type Person = { name: string, age: number };
type Employee = { employeeid: number | string, position: string };
type Staff = Person & Employee; // Intersection Type

function StaffMember() {
    const [name, setName] = React.useState<string>("");
    const [age, setAge] = React.useState<number>(0);
    const [employeeid, setEmployeeId] = React.useState<number | "">("");
    const [position, setPosition] = React.useState<string>("");
    const [staff, setStaff] = React.useState<Staff[]>([]);


    // Function to handle form submission

    function addstaff(e: React.FormEvent) {
        e.preventDefault();

        const newStaff: Staff = { name, age, employeeid, position };
        setStaff([...staff, newStaff]);// Add new staff member to the list


        // Clear input fields
        setName("");
        setAge(0);
        setEmployeeId(0);
        setPosition("");

    }

    // Function to delete a staff member
    function deleteStaff(index: number) {
        const updatedStaff = [...staff];
        updatedStaff.splice(index, 1);
        setStaff(updatedStaff);
    }


    return (
        <div className="card" style={{ width: "25rem", display: "block", margin: "auto", marginTop: "50px", padding: "10px", background: "#efe5a2ff" }}>
            <h2 className="card-title">Staff Member Form</h2>
            <form onSubmit={addstaff}>
                <div className="row g-3 card-body">
                    Name:  <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
                    Age: <input type="number" placeholder="Age" value={age} onChange={e => setAge(Number(e.target.value))} required />
                    Employee ID  <input type="number" placeholder="Employee ID" value={employeeid} onChange={e => setEmployeeId(Number(e.target.value))} required />
                    Position: <input type="text" placeholder="Position" value={position} onChange={e => setPosition(e.target.value)} required />
                    <button type="submit" className="btn btn-primary">Add Staff Member</button>
                </div>
            </form>

            <ul>
                {staff.map((member, index) => (

                    <div key={index} >
                        <h3>Staff Members List</h3>
                        <p>  Name: {member.name}</p>
                        <p>   Age: {member.age} </p>
                        <p>  ID:{member.employeeid} </p>
                        <p>   Position:{member.position}</p>
                        <button onClick={() => deleteStaff(index)}>Delete</button>
                    </div>
                ))}
            </ul>
        </div>
    );

}
export default StaffMember;