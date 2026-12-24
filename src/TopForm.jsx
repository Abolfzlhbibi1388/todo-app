import React, { useContext, useState } from "react";
import "./index.css";
import { taskContext } from "./context";


const TopForm = ()=>{

    const [task , setTask] = useState('');
    const {taskItem , setTaskItem} = useContext(taskContext);

    const handleSetTask = (e)=>{
        setTask(e.target.value);

    }

    const handleAddTask = (e)=>{
        e.preventDefault();
        setTaskItem([...taskItem , {id : Math.random() , title : task , done : false}])
        setTask("");
    }

    return (
        <div className="flex flex-col w-full justify-center">
            <h4 className="text-center mb-6 text-shadow-sm text-shadow-cyan-500 text-cyan-500 text-2xl">به مینی پروژه من خوش آمدید</h4>
            <form onSubmit={handleAddTask}>
                <div className="w-full flex gap-4 items-center justify-between">
                    <input type="text" onChange={handleSetTask} className="border-2 border-gray-300 p-2 rounded-lg w-[70vw]"/>
                    <button className="bg-green-400 text-white p-2 px-4 rounded-lg">ثبت</button>   
                </div>
            </form>
        </div>
    )
}

export default TopForm;