import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [todo,settodo]=useState([]);
  const SaveToDo=(event)=>{
    let fin=event.target.data.value.trim();
   if(!todo.includes(fin)){
    settodo([...todo,fin]);
    event.target.data.value="";
   }else{
    alert("Already present in TODO")
   }
    event.preventDefault();

  }
  let list=todo.map((value,index)=>{
    return(
    <ToDOL val={value} key={index} idx={index} todo={todo} settodo={settodo} />
    )
  })
  return (
    <div>
      <h1>TO DO LIST</h1>
      <form onSubmit={SaveToDo} >
      <input type='text' name='data'/>
      <button type="submit" >ADD</button>
      </form>
      <div className="outer">
      <ul>{list}</ul>
      </div>
    </div>
  )
}

export default App

function ToDOL({val,idx,todo,settodo}){
  const [status,setstatus]=useState(false);
  const del=()=>{
    let findat=todo.filter((v,i)=> i!==idx);
    settodo(findat);
  }
  let chstatus=()=>{
    setstatus(!status)
  }
  return(
    <li className={status?"completeTOdo":""}
    onClick={chstatus}>
      {idx+1}.{val}
    <span onClick={(e)=>{
      e.stopPropagation();
      del();
    }} >&times;</span>
    </li>
  )
}