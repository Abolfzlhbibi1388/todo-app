import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TopForm from './TopForm'
import TaskItem from './TaskItem'
import { taskContext } from './context'


const App = ()=>{
  const [taskItem , setTaskItem] = useState([
    {
      id : 1 ,
      title : 'کار 1',
      done : true
    },
    {
      id : 2 ,
      title : 'کار 2',
      done : false
    },
    {
      id : 3 ,
      title : 'کار 3',
      done : true
    }
  ])

  return (
    <div dir='rtl' className='flex flex-col items-center justify-start w-full h-[140vw] p-3 bg-green-400'>
      <div className='w-full'>
        <div className='mx-auto my-0 flex flex-col rounded-2xl w-[100wh] p-3 h-fit min-w-[60%] max-w-[70%] bg-white justify-center items-center'>
          <taskContext.Provider value={{
            taskItem , setTaskItem
          }}>
            <TopForm/>
            <TaskItem/>
          </taskContext.Provider>
        </div>
      </div>
    </div>
  )
}


createRoot(document.getElementById('root')).render(<App/>)

export default App; 
