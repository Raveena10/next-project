import Child from "../component/Child";

export default function Parent(){
    return (
        <>
            <h1>Parent</h1>
            <Child
            name={"Raveena"} age={25}/>
        </>
    )
}