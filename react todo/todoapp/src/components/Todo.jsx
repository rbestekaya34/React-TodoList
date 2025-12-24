import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import '../App.css'
import { FaCheck } from "react-icons/fa";



function Todo({todo,onRemoveTodo,onUpdateTodo}) {
    const {id,content}=todo;



    const [editable,setEditable]=useState(false);
    const [newTodo,setNewTodo]=useState(content);  //baslangıc degerini verdik.ne girildiyse alması ıcın
    const removeTodo=()=>{
        onRemoveTodo(id);
    }

    const updateTodo=()=>{
       const request={
         id:id,
         content:newTodo
       }
       onUpdateTodo(request)
       setEditable(false);
    }
  return (
    <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",border:"1px solid lightgray",padding:"10px",marginTop:"6px"}}>
        <div>
            {
                editable ? <input  value={newTodo} onChange={(e=>setNewTodo(e.target.value))} className="todo-input" type="text" style={{width:"380px"}} />:content
            }
        </div>
        <div>
            <IoIosRemoveCircle  className='todo-icons' onClick={removeTodo}/>
            {
                 editable ? <FaCheck  className='todo-icons' onClick={updateTodo}/> :  <FaEdit className='todo-icons' onClick={()=>setEditable(true)}/>
            }
          
           


        </div>
    </div>
  )
}

export default Todo