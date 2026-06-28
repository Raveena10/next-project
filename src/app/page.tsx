'use client'

import { useState } from "react";

export default function HomePage() {

  const [count,setCount] = useState(0)
  const [text,setText] = useState("")
  const [show,setShow] = useState(false)

  const handleButton = () =>{
    setCount(count+1)
  }

  return (
    <div className="container">
      <h1>Welcome</h1>
      <p>This is the Home page built with Next.js and TypeScript.</p>
      <button onClick={handleButton}>Increase Value</button>
      <p>Count : {count}</p>

      <textarea value={text} 
      onChange={(e)=>setText(e.target.value)}/>
      <p>Char count : {text.length}</p>
      
      <input type={show ? 'text' : 'password'} 
      value={"Hello"}/>
      <button onClick={()=>setShow(!show)}>
        {show ? 'hide' : 'show'}</button>
    </div>
  );
}
//Create a input box and we need to calculate
//char count and display it in p tag

//input (type = text/password) and on button click we need to show and 
// hide text