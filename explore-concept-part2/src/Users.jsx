import { useEffect, useState } from "react"

export default function  Users(){
    const [users, setUsers]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res=>res.json())
        .then(data=>console.log(data))


    }, [])
    return (
        <div>
        </div>
    )
}


/* *
* 1. declare a state to hold the date
* useEffect with call back and dependency array
*/ 