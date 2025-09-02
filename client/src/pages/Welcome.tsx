
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Welcome() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState<any[]>([]);
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const [user, setUser] = useState<{ name: string; email: string } | null>(null);

    useEffect(() => {
        fetchNotes();
        fetchUser();
    }, []);



    async function fetchUser() {
        try {
            const res = await api.get("/api/auth/user-detail");
            setUser(res.data);
        } catch (err: any) {
            if (err.response?.status === 401) navigate("/signup");
        }
    }

    async function fetchNotes() {
        try {
            const res = await api.get("/api/notes/read-notes");
            setNotes(Array.isArray(res.data.notes) ? res.data.notes : []);
        } catch (err: any) {
            if (err.response?.status === 401) navigate("/signup");
        }
    }

    async function handleAdd() {
        if (!text.trim()) return;
        try {
            const res = await api.post("/api/notes/create-notes", { text });
            setNotes([...notes, res.data.note]);
            setText("");
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to add note");
        }
    }

    async function handleDelete(id: string) {
        await api.delete(`/api/notes/delete-notes/${id}`);
        setNotes(notes.filter((n) => n._id !== id));
    }

    function handleLogout() {
        localStorage.removeItem("token");
        navigate("/signup");
    }

    return (
        <div className="flex flex-col items-center min-h-screen p-4 bg-gray-50">
            <div className="flex justify-between w-full max-w-md items-center mb-6">
                <h1 className="text-lg font-bold">Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="text-blue-600 hover:underline"
                >
                    Sign Out
                </button>
            </div>

            <div className="w-full max-w-md p-4 bg-white rounded-xl shadow">
                <h2 className="text-lg font-semibold">
                    Welcome, {user?.name || "User" }
                </h2>
                <p className="text-gray-600">Email: {user?.email || "xxxxx@xxxx.com"}</p>
            </div>
             <div className="w-full max-w-md flex flex-col gap-4">
    <input
      type="text"
      placeholder="New note"
      value={text}
      onChange={(e) => setText(e.target.value)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    />
    <button
      onClick={handleAdd}
      className="w-full px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-200"
    >
      Add Note
    </button>
  </div>
            {error && (
                <p className="text-red-500 mt-2 text-sm max-w-md w-full">{error}</p>
            )}

            <div className="w-full max-w-md mt-6">
                <h3 className="text-lg font-semibold mb-2">Notes</h3>
                <ul className="space-y-2">
                    {notes.map((note) => (
                        <li
                            key={note._id}
                            className="flex justify-between items-center p-3 bg-white rounded-lg shadow"
                        >
                            <span>{note.text}</span>
                            <button
                                onClick={() => handleDelete(note._id)}
                                className="text-red-500 hover:scale-110 transition"
                            >
                                🗑
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
