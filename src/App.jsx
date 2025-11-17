import React from 'react'
import { useState } from 'react'

const App = () => {
  const [task,setTask]=useState("")
  const [tasks,setTasks]=useState([])

  const addTask=()=>{
    if(!task.trim()) return;
    setTasks([...tasks,task.trim()])
    setTask("")
  }
  const removeTask=(index)=>{
    setTasks(tasks.filter((_,i)=>i !==index))
  }
  return (
    <div className='min-h-screen bg-rose-400 flex items-center justify-center p-4'>
      <div 
      className='w-full max-w-md bg-white shadow-lg rounded-2xl p-6'
      >
        <h1
        className='text-2xl font-bold text-center mb-4'
        >Simple Todo App</h1>
        <div className='flex gap-2'>
          <input type="text" 
          value={task}
          onChange={(e)=>setTask(e.target.value)}
          placeholder='Enter your task'
          className='flex-1 border p-2 rounded-lg'
          />
          <button
          onClick={addTask}
          className='bg-indigo-400 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg'
          >Add</button>
        </div>
        <ul>
          {tasks.map((item,index)=>(
            
            <li key={index}
            className='flex justify-between items-center bg-gray-300 rounded-lg '
            >
              {item}
              <button
              onClick={()=>removeTask(index)}
              className='text-red-400 hover:text-red-600'
              >✖️</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
