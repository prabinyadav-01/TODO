"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Todoapp() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<string | null>(null); // ✅ track editing task

  // ✅ Fetch all tasks
  useEffect(() => {
    const getData = async () => {
      const res = await fetch("/api/todo");
      const data = await res.json();
      setTasks(data.data);
    };
    getData();
  }, []);

  // ✅ Add or Update Task
  const handleSubmit = async () => {
    if (!title || !description) {
      alert("Fill all fields");
      return;
    }

    setLoading(true);

    try {
      if (editId) {
        // 🔵 UPDATE
        await fetch("/api/todo", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editId, title, description }),
        });

        setTasks((prev) =>
          prev.map((task) =>
            task._id === editId
              ? { ...task, title, description }
              : task
          )
        );

        setEditId(null); // exit edit mode
      } else {
        // 🟢 ADD
        const res = await fetch("/api/todo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description }),
        });

        const { data } = await res.json();
        setTasks((prev) => [data, ...prev]);
      }

      // Clear fields
      setTitle("");
      setDescription("");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Start Editing
  const handleEdit = (task: any) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task._id);
  };

  const handleDelete = async (id: string) => {
  const response = await fetch("/api/todo", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  if (response.ok) {
    setTasks((prev) => prev.filter((task) => task._id !== id));
  }
};


  return (
    <Card className="w-full max-w-sm mx-auto mt-10 p-4">
      <CardHeader>
        <CardTitle>To-Do List App</CardTitle>
      </CardHeader>

      <CardContent>
        <input
          type="text"
          placeholder="Add a title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />

        <input
          type="text"
          placeholder="Add Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white p-2 rounded w-full">
          {loading ? "Loading..." : editId ? "Update Button" : "Add Button"}

        </button>

        <ul className="mt-4 space-y-2">
          {tasks.map((item) => (
            <li
              key={item._id}
              className="flex justify-between items-center p-2 border rounded bg-gray-50"
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-yellow-500"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(item._id)
                  }
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
