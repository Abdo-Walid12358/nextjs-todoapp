"use client";
import "./page.css";
import { Task } from "@/components/task/task";
import { Card } from "@/components/card/card";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function Home(){
  const [tasks, setTasks] = useState([]);
  const titleRef = useRef(null);
  const bodyeRef = useRef(null);

  useEffect(() => {
    setTasks(JSON.parse(localStorage.getItem("tasks")));
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    const title = titleRef.current.value;
    const body = bodyeRef.current.value;
    
    if(title === "" || body === "") {
      toast.error("Error");
      return;
    }

    setTasks([...tasks ,{ title, body }]);

    titleRef.current.value = "";
    bodyeRef.current.value = "";

    toast.success("Task was added")
  }

  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  }
  
  return (
    <>
      <Card>
        Tasks Page
      </Card>

      <form className="add-form">
        <label htmlFor="title">Title</label>
        <input ref={titleRef}  type="text" id="title" />
        <label htmlFor="body">Body</label>
        <textarea ref={bodyeRef} name="" id="body"></textarea>
        <button onClick={addTask}>Add Task</button>
      </form>

      <div className="tasks">
        {tasks.length === 0 ? "Not Found" :
        tasks.map((task, index) => {
          return <Task
              key={index}
              title={task.title}
              body={task.body}
              onDelete={() => deleteTask(index)}
            />;
        })}
      </div>
    </>
  );
};