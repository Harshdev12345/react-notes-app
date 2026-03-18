import { useState, useEffect } from "react";

function NoteCard({ note, deleteNote, togglePin, editNote }) {

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");

  // 🛑 ensure safe state
  useEffect(() => {
    if (note && note.text) {
      setText(note.text);
    }
  }, [note]);

  // 🛑 hard safety check
  if (!note || !note.text) return null;

  function saveEdit() {
    editNote(note.id, text);
    setEditing(false);
  }

  return (
    <div
      className="card"
      style={{ background: note.color || "#334155" }}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("id", note.id)}
    >

      {editing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
        </>
      ) : (
        <p>{note.text}</p>
      )}

      <small>
        {note.date ? new Date(note.date).toLocaleString() : ""}
      </small>

      <div className="actions">
        <button onClick={() => togglePin(note.id)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>

        <button onClick={() => setEditing(!editing)}>Edit</button>

        <button onClick={() => deleteNote(note.id)}>Delete</button>
      </div>

    </div>
  );
}

export default NoteCard;