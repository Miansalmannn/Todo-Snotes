import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import ParticleBg from "@/components/particleBg";

interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

const Dashboard = () => {
  const [lastAction, setLastAction] = useState<{ type: string; todos: TodoItem[] } | null>(null);
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/todos", { withCredentials: true })
      .then((res) => {
        setUsername(res.data.username);
        const sortedTodos = res.data.todos.sort((a: TodoItem, b: TodoItem) => {
          if (!a.completed && b.completed) return -1;
          if (a.completed && !b.completed) return 1;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
        setTodos(sortedTodos);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/login");
        }
      });
  }, [navigate]);

  const handleDeleteAll = async () => {
    try {
   
      const deletedTodos = [...todos];

      await axios.delete("http://localhost:5000/api/todos", { withCredentials: true });
      setTodos([]);

      setLastAction({ type: "delete", todos: deletedTodos });

      toast.success("All notes have been deleted!");
    } catch (err) {
      toast.error("Failed to delete all notes.");
    }
  };

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    try {
      const res = await axios.post(
        "http://localhost:5000/api/todos",
        { title: newTodo, completed: false },
        { withCredentials: true }
      );
      setTodos((prev) => [res.data, ...prev]);
      setNewTodo("");
      toast.success("Note added!");
    } catch {
      toast.error("Could not add note.");
    }
  };

  const markAllComplete = async () => {
    try {
      const uncompleted = todos.filter((t) => !t.completed);

      await Promise.all(
        uncompleted.map((t) =>
          axios.put(
            `http://localhost:5000/api/todos/${t.id}`,
            { title: t.title, completed: true },
            { withCredentials: true }
          )
        )
      );

      setTodos((prev) =>
        prev.map((t) => (uncompleted.includes(t) ? { ...t, completed: true } : t))
      );

      toast.success("All todos marked complete!");
    } catch (error) {
      toast.error("Failed to update todos.");
    }
  };

const toggleTodo = async (id: number) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  try {
    await axios.put(
      `http://localhost:5000/api/todos/${id}`,
      { title: todo.title, completed: !todo.completed },
      { withCredentials: true }
    );
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    
    setLastAction({ type: "toggle", todos: [{ ...todo, completed: !todo.completed }] });
  } catch {
    toast.error("Could not toggle todo.");
  }
};

  const updateTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const newTitle = prompt("Edit todo title:", todo.title);
    if (!newTitle?.trim()) return;
    try {
      await axios.put(
        `http://localhost:5000/api/todos/${id}`,
        { title: newTitle, completed: todo.completed },
        { withCredentials: true }
      );
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
      toast.success("Todo updated!");
    } catch {
      toast.error("Failed to update todo.");
    }
  };

  const deleteTodo = async (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`, { withCredentials: true });
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setLastAction({ type: "delete", todos: [todo] });
      toast.success("Todo deleted.");
    } catch {
      toast.error("Failed to delete todo.");
    }
  };

  const undoLastAction = async () => {
    if (!lastAction) return;
    const { type, todos } = lastAction;
    if (type === "toggle") await toggleTodo(todos[0].id); 
    if (type === "delete") {
      try {
       
        const restoredTodos = await Promise.all(
          todos.map((todo) =>
            axios.post("http://localhost:5000/api/todos", { title: todo.title, completed: todo.completed }, { withCredentials: true })
          )
        );

        setTodos((prev) => [...restoredTodos.map((r) => r.data), ...prev]);
        toast.success("Undo successful!");
      } catch {
        toast.error("Undo failed.");
      }
    }
    setLastAction(null);
  };

  const handleLogout = () => {
    document.cookie = "access_token=; Max-Age=0; path=/;";
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-gray-100 to-blue-100 overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <ParticleBg />
      </div>

      <div className="w-full px-4 py-10 flex justify-center items-start">
        <div className="w-full max-w-4xl flex flex-col gap-6">
          <Card className="bg-white/80 shadow-lg backdrop-blur-md rounded-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold underline">
                📝 {username}'s Notes
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Welcome back, <span className="font-semibold">{username}</span>
              </p>
            </CardHeader>
            <CardContent className="text-right">
              <Button
                className="text-white bg-blue-800 hover:bg-blue-900 cursor-pointer"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </CardContent>
          </Card>

          {lastAction && (
            <div className="text-right">
              <Button
                className="text-white bg-blue-800 hover:bg-blue-900 cursor-pointer"
                onClick={undoLastAction}
              >
                Undo
              </Button>
            </div>
          )}

          <div className="flex gap-2">
            <Input
              placeholder="Anything to remember..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newTodo.trim()) handleAdd();
              }}
            />

            <div className="flex justify-between mb-4">
              <Button
                className="text-white bg-blue-800 hover:bg-blue-900 cursor-pointer"
                onClick={handleAdd}
                disabled={!newTodo.trim()}
              >
                Add
              </Button>
            </div>

            <Button
              variant="destructive"
              className="text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              onClick={handleDeleteAll}
            >
              Delete All Notes
            </Button>
          </div>

          <div className="flex justify-end">
            <Button
              className="text-white bg-blue-800 hover:bg-blue-900 cursor-pointer"
              onClick={markAllComplete}
            >
              Mark All Complete
            </Button>
          </div>

          <ScrollArea className="h-[400px] pr-2">
            <div className="flex flex-col gap-4">
              {todos.map((todo) => (
                <Card key={todo.id} className="bg-white/80 shadow-md backdrop-blur-md rounded-lg">
                  <CardContent className="py-4 flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleTodo(todo.id)}
                      />
                      <div>
                        <div
                          className={`font-medium cursor-pointer ${todo.completed ? "line-through text-muted-foreground" : ""}`}
                          onClick={() => updateTodo(todo.id)}
                        >
                          {todo.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Saved on {todo.createdAt}
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="text-white bg-red-600 hover:bg-red-700 cursor-pointer"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
