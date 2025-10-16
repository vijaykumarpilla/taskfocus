
import Progresstracker from "./Components/Progresstracker"
import Taskform from "./Components/Taskform"
import Tasklist from "./Components/TaskList"
import progresstracker from "./Components/TaskList"
import { useEffect, useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  })

  const addTask = (task) => {
    setTasks([...tasks,task]);
  }
   return(
    <div>
      <h1>Task Focus</h1>
      <p>Our friendly TaskManager</p>
      <Taskform />
      <Tasklist />
      <Progresstracker />
       <button>Clear all tasks</button>
    </div>
  )
}
