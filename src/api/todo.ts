import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, // Ensures cookies (JWT token if stored in cookies) are sent
});

// Fetch all todos
export const getTodos = async () => {
  return await API.get("/todos");
};

// Add a new todo
export const addTodo = async (title: string) => {
  return await API.post("/todos", { title });
};

// Update an existing todo
export const updateTodo = async (id: number, title: string, completed: boolean) => {
  return await API.put(`/todos/${id}`, { title, completed });
};

// Delete a todo
export const deleteTodo = async (id: number) => {
  return await API.delete(`/todos/${id}`);
};
