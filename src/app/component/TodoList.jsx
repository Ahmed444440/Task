"use client";
import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState("");
  useEffect(() => {
      const fetchTodos = async () => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/todos`);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
    setLoading(false);
  };
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    try {
      const response = await axios.post(`https://jsonplaceholder.typicode.com/todos`, { title: newTodo });
      setTodos([...todos, response.data]);
      setNewTodo("");
    } catch (error) {
      console.error("Error add todo:", error);
    }
  };
  const deleteTodo = async (id) => {
    try {
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
        setTodos(todos.filter(todo => todo.id !== id));
        }
    catch (error) {
        console.error("Error delete todo:", error);
    }
    }
    const upDateTodo = async (id, updatedTitle) => {
    try {
      const response = await axios.put(`https://jsonplaceholder.typicode.com/todos/${id}`, { title: updatedTitle });
      setTodos(todos.map(todo => (todo.id === id ? response.data : todo)));
    } catch (error) {
      console.error("Error update todo:", error);
    }
    }
  return (
    <div className=" mx-auto p-4 w-full mt-4 rounded shadow">
      <h1 className="text-center text-2xl">Todo List</h1>
     <div className="w-full m-auto flex justify-center mt-8 items-center">
         <input
        type="text"
        value={newTodo}
        className="border-2 text-center border-gray-400 p-2 rounded"
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a new todo"
      />
      <button className="p-2 rounded-md border-2 border-gray-400 ms-10" onClick={addTodo}>Add Todo</button>
     </div>
{
    loading ? (
      <p className="text-center">Loading...</p>
    ) : (
               <table className="w-full border-2 mb-2 border-gray-500 mt-5">
                
                    <tr className="flex border-b-2 ">
                        <td className="p-4 min-w-3/4 font-bold text-xl border-r-2">Title</td>
                        <td className="p-4 flex justify-center  items-center  w-full font-bold text-xl">Actions</td>
                    </tr>
                
        {todos.map((todo , id) => (
         
            <tr key={todo.id} className="flex border-b-2 justify-between  items-center">
              <td className="p-4 min-w-3/4 font-medium border-r-2">{todo.title}</td>
              <td className="flex justify-end  items-center ">
                <button className=" bg-red-500 me-5 border-red-500 text-white rounded-md p-2 border-2" onClick={() => deleteTodo(todo.id)}>Delete</button>
              </td>
                <td className="flex justify-end  items-center ">
                    <button className=" bg-blue-500 me-5 border-blue-500 text-white rounded-md p-2 border-2" onClick={() => upDateTodo(todo.id, prompt("Update todo title:", todo.title))}>Update</button>  
                </td>
            </tr>
         
        ))}
         </table>
    )
}
    </div>
  );
}
export default TodoList;