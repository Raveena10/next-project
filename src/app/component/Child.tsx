type ChildProps={
    name:string;
    age:number;
}
export default function Child({name,age}:ChildProps){
    return(
        <>
            <p>Name : {name}</p>
            <p>Age : {age}</p>
        </>
    )
}