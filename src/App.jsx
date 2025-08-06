import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Dark from "./assets/night-mode.png";
import light from "./assets/dark-mode.png";
const App = () => {
  const [isDark, setIsDark] = useState(false);
  const todoRef = useRef();
  const btnRef = useRef();
  const defaultUrl = "https://jsonplaceholder.typicode.com/todos?_limit=10";
  const [DefaultTasks, setDefaulttasks] = useState([]);
  const baseUrl = "https://6821a748259dad2655b002e6.mockapi.io/tasks/tasklist";
  const [ownTasks, setOwnTasks] = useState([]);
  const [newTask, setNewTask] = useState("")

  // Default tasklar uchun
  useEffect(() => {
    axios
      .get(defaultUrl)
      .then((res) => {
        setDefaulttasks(res.data);
      })
      .catch((err) =>
        console.log(err, "Kechirasiz tasklarni yuklashda xatolik yuz berdi")
      );
  }, []);
  // Mock Api uchun
  const fetchOwnTasks = () => {
    axios
      .get(baseUrl)
      .then((res) => setOwnTasks(res.data))
      .catch((err) => console.log("Xatolik:", err));
  };
  
  useEffect(() => {
    fetchOwnTasks();
  }, []);

// Dark mode
  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
    document.body.classList.toggle("darkBody");
    todoRef.current.classList.toggle("darkTodo");
    btnRef.current.classList.toggle("darkBtn");
  };
// Task qo'shish
  const addDatsk = () => {
    if (!newTask.trim()) return; 

    const taskObj = {title: newTask , completed : false}

    axios.post(baseUrl,newTask).then
    
   
  };




  // Edit task
  const editTask =()=>{

  }
// Delete Task
const deleteTask = ()=>{

}


  return (
    <div className="w-full  h-[100vh]">
      <header ref={btnRef} className="shadow-2xl h-[50px] ">
        <div className="text-center items-center flex justify-between container m-auto">
          <h1>Basic to do</h1>

          <button
            ref={btnRef}
            onClick={toggleDarkMode}
            className="w-[40px] h-[25px] m-2 flex items-center mr-[100px] cursor-pointer"
          >
            <img
              className="w-[100%] h-[100%]"
              src={isDark ? Dark : light}
              alt=""
            />
            <p>{isDark ? "Light" : "Dark"}</p>
          </button>
        </div>
      </header>
      <div
        ref={todoRef}
        className="todo w-[600px] h-[650px] bg-white m-auto  mt-[30px] shadow-2xl rounded-2xl p-2.5"
      >
        <div className="inputTask w-[90%] m-auto h-[12%] flex items-center gap-3 p-2 mr-[50px]">
          <input
     value={newTask}
     onChange={e => setNewTask(e.target.value)}
            type="text"
            placeholder="Enter new task..."
            className="flex-1 px-3 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-gray-500 transition-all duration-200 placeholder-gray-400"
          />
          <button
          onClick={addDatsk}
          className="px-4 py-2 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-all duration-200 cursor-pointer">
            Add
          </button>
        </div>
        <div className="taskArea w-[95%] m-auto  h-[85%] overflow-y-auto ">
          {/* TODO */}
          {DefaultTasks.map((defTasks) => (
            <div
              key={defTasks.id}
              className="w-[95%] m-auto mb-3 p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <p className="text-gray-700 text-sm flex-1 pr-2">
                {defTasks.title}
              </p>
              <div className="flex items-center gap-2">
                <button className="bg-blue-600 text-white font-bold p-1 rounded-2xl w-[70px] cursor-pointer hover:bg-blue-700 ">
                  Edit
                </button>
                <button className="bg-red-600 text-white font-bold p-1 rounded-2xl w-[70px] cursor-pointer hover:bg-red-700 ">
                  Delete
                </button>
                <input
                  className="w-[30px] h-[30px]"
                  type="checkbox"
                  checked={defTasks.completed ? true : false}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
