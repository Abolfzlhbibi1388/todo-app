import { useContext, useState } from "react";
import { taskContext } from "./context";

const TaskItem = ()=>{
    const {taskItem , setTaskItem} = useContext(taskContext);

    const handleSetDoneTask = (id)=>{
        const index = taskItem.findIndex(t=> t.id === id);
        let newTaskItem = [...taskItem];
        newTaskItem[index].done = !newTaskItem[index].done;
        setTaskItem(newTaskItem);
        
    }

    const handleDeletUtem = (id)=>{
        let newTask = taskItem.filter((t)=> t.id !== id );
        setTaskItem(newTask)
    }
    if (taskItem.length) {
        return (
            <ul className="w-full mt-4">
            {
                taskItem.map(t=>
                    (
                        <li className={`w-full mb-2 flex items-center justify-between border-2 rounded-lg border-gray-300 p-2  ${t.done ?  'bg-green-200' : ""}`}>
                            {t.title}
                            <div className="flex gap-2">
                                <button onClick={()=> handleSetDoneTask(t.id)} className={` text-white p-2 rounded-xl ${t.done ? 'bg-gray-400' : 'bg-green-400'}`}>{t.done ? 'false' : 'true'}</button>
                                {/* <button onClick={()=> handleSetDoneTask(t.id)} className={`bg-gray-500 p-2 rounded-xl text-white ${t.done ? '' : "hidden"}`}>false</button> */}
                                <button onClick={()=> handleDeletUtem(t.id)} className="bg-red-400 text-white p-2 rounded-xl">delet</button>
                            </div>
                        </li>
                    )
                )
            }
                

            </ul>
        )
    }else{
        return(
            <h2 className="text-2xl font-bold text-red-500 m-4">هیچ کاری ثبت نشده ...</h2>
        )
    }
}

export default TaskItem;
