import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFloppyDisk,
  faPen,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { faThumbtack, faSlash } from "@fortawesome/free-solid-svg-icons";

const NoteCard = ({ note, dispatch }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedNote, setEditedNote] = useState(note);

  const handleEdit = () => {
    dispatch({ type: "EDIT", payload: editedNote });
    setIsEditing(false);
  };

  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 transition hover:shadow-lg">
      {isEditing ? (
        <>
          <input
            className="w-full p-2 border rounded mb-2"
            value={editedNote.title}
            onChange={(e) =>
              setEditedNote({ ...editedNote, title: e.target.value })
            }
          />
          <textarea
            className="w-full p-2 border rounded mb-2"
            value={editedNote.content}
            onChange={(e) =>
              setEditedNote({ ...editedNote, content: e.target.value })
            }
          />
          <input
            className="w-full p-2 border rounded mb-2"
            value={editedNote.category}
            onChange={(e) =>
              setEditedNote({ ...editedNote, category: e.target.value })
            }
          />
          <button
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2"
            onClick={handleEdit}
          >
            <FontAwesomeIcon icon={faFloppyDisk} />
          </button>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold text-[#4b3832]">{note.title}</h3>
          <p className="text-xs text-gray-500">
            Created: {new Date(note.createdAt).toLocaleString()}
          </p>

          <p className="text-gray-700 mt-1 mb-3">{note.content}</p>
          <span className="inline-block bg-[#4b3832] text-white text-xs px-2 py-1 rounded-full">
            #{note.category}
          </span>
          <div className="mt-3 flex gap-8">
            <button
              className="text-blue-600 hover:underline text-sm"
              onClick={() => setIsEditing(true)}
            >
              <FontAwesomeIcon icon={faPen} size="lg" />
            </button>
            <button
              className="text-red-600 hover:underline text-sm"
              onClick={() => dispatch({ type: "DELETE", payload: note.id })}
            >
              <FontAwesomeIcon icon={faTrash} size="lg" />
            </button>
            <button
              className={`${
                note.pinned ? "text-yellow-600" : "text-gray-400"
              } hover:scale-110 transition`}
              onClick={() => dispatch({ type: "TOGGLE_PIN", payload: note.id })}
              title={note.pinned ? "Unpin Note" : "Pin Note"}
            >
              {note.pinned ? <FontAwesomeIcon icon={faSlash} size="lg" /> : <FontAwesomeIcon icon={faThumbtack} size="lg" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;
