import React, { useReducer, useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import AuthForm from "./components/AuthForm";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";

const initialNotes = JSON.parse(localStorage.getItem("notes")) || [];

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DELETE":
      return state.filter((note) => note.id !== action.payload);
    case "EDIT":
      return state.map((note) =>
        note.id === action.payload.id ? action.payload : note
      );
    case "TOGGLE_PIN":
      return state.map((note) =>
        note.id === action.payload ? { ...note, pinned: !note.pinned } : note
      );
    default:
      return state;
  }
};

const App = () => {
  const [notes, dispatch] = useReducer(reducer, initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = notes
    .filter(
      (note) =>
        (note.title + note.content)
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) &&
        (categoryFilter ? note.category === categoryFilter : true)
    )
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
    });

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned === b.pinned) {
      return b.createdAt - a.createdAt; 
    }
    return a.pinned ? -1 : 1; 
  });

  const categories = [...new Set(notes.map((note) => note.category))];

  const { user } = useContext(AuthContext);

  // Logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!user) return <AuthForm />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f5dc] via-[#eae0c8] to-[#dcd0c0] p-4 flex justify-center transition-colors duration-500">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl p-6">
        <h1 className="text-4xl font-bold text-center text-[#4b3832] mb-6">
          Note Taking App
        </h1>

        <NoteForm dispatch={dispatch} />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 my-6">
          <input
            type="text"
            placeholder="Search notes..."
            className="p-3 border rounded-md shadow-sm w-full md:w-1/2 focus:outline-purple-400"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="p-3 border rounded-md shadow-sm w-full md:w-1/3 focus:outline-purple-400"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          
        </div>
        <NoteList notes={sortedNotes} dispatch={dispatch} />
        <div className="flex items-center gap-4 mt-5">
          <span className="text-[#5c4a1a] font-medium">{user.email}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
