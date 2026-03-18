import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote, togglePin, editNote, handleDrop }) {

  if (!notes || notes.length === 0) return null;

  return (
    <div className="note-list">
      {notes
        .filter(n => n && n.text)  // 🛑 remove broken notes
        .map(note => (
          <div
            key={note.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const draggedId = Number(e.dataTransfer.getData("id"));
              handleDrop(draggedId, note.id);
            }}
          >
            <NoteCard
              note={note}
              deleteNote={deleteNote}
              togglePin={togglePin}
              editNote={editNote}
            />
          </div>
        ))}
    </div>
  );
}

export default NoteList;