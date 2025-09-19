import React, { useState } from "react";

const NoteForm = ({ dispatch }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        title,
        content,
        category,
        createdAt: new Date().toISOString(),
        pinned: false
      },
    });

    setTitle("");
    setContent("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-purple-50 p-5 rounded-xl shadow-md"
    >
      <input
        className="w-full p-3 mb-3 border border-purple-200 rounded-md focus:outline-purple-400"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full p-3 mb-3 border border-purple-200 rounded-md focus:outline-purple-400"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <input
        className="w-full p-3 mb-3 border border-purple-200 rounded-md focus:outline-purple-400"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button className="bg-[#b58900] hover:bg-[#a57c00] text-white px-5 py-2 rounded-md shadow-md transition-all">
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
