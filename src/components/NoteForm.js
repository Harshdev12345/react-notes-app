import { useState } from "react";

function NoteForm({ addNote }) {

  const [text, setText] = useState("");
  const colors = ["#334155", "#2563eb", "#16a34a", "#ca8a04", "#dc2626"];
  const [color, setColor] = useState(colors[0]);

  function handleAdd() {
    if (text.trim() === "") return;
    addNote(text, color);
    setText("");
  }

  return (
    <div className="form">

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
      />

      <div className="color-picker">
        {colors.map(c => (
          <div
            key={c}
            className={`color-circle ${color === c ? "selected" : ""}`}
            style={{ background: c }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>

      <button onClick={handleAdd}>Add</button>

    </div>
  );
}

export default NoteForm;