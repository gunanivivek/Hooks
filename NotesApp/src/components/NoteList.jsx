import React from "react";
import NoteCard from "./NoteCard";

const NoteList = ({ notes, dispatch }) => {
  if (notes.length === 0)
    return <p className="text-center text-gray-500 mt-8">No notes found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      {notes.map(note => (
        <NoteCard key={note.id} note={note} dispatch={dispatch} />
      ))}
    </div>
  );
};

export default NoteList;
