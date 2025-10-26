import { useEffect, useRef, useState } from 'react'
import './App.css'
import Navbar from "./components/Navbar" 
function App() {
  const[number , setNum] = useState(2)
  const a = useRef(0)
    const [todos, setTodos] = useState([
    {
      title: "Hey",
      desc: "I am a good todo"
    },
    {
      title: "Hey Another todo",
      desc: "I am a good todo too"
    },
    {
      title: "Hey I am grocery todo",
      desc: "I am a good todo but I am grocery todo"
    },

  ])
  useEffect(() => {
    console.log(a.current=a.current+1)
  },)
  
  return (
    <>
    <Navbar brand="Square-Calculator" />
    <div className="div">The click is:{number}</div>
    <button onClick={()=>{setNum(number**2)}}>click me!!</button>
      {todos.map(todo => {
        // return <Todo key={todo.title} todo={todo}/>
        return <div key={todo.title} className="m-4 border border-1 border-purple-400">

          <div className="todo">{todo.title}</div>
          <div className="todo">{todo.desc}</div>
        </div>
      })}
    </>
  )
}

export default App
