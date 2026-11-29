const { useState } = React;

function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  function saveNote(event) {
    event.preventDefault();
    if (!title.trim() || !text.trim()) return;

    if (editingId !== null) {
      // Update the selected note.
      setNotes(notes.map(note =>
        note.id === editingId
          ? { ...note, title: title.trim(), text: text.trim() }
          : note
      ));
      setEditingId(null);
    } else {
      // Add a new note with a unique id.
      setNotes([...notes, { id: Date.now(), title: title.trim(), text: text.trim() }]);
    }

    setTitle("");
    setText("");
  }

  function editNote(note) {
    setEditingId(note.id);
    setTitle(note.title);
    setText(note.text);
  }

  function deleteNote(id) {
    setNotes(notes.filter(note => note.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setTitle("");
      setText("");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setText("");
  }

  return (
    <div>
      <form onSubmit={saveNote}>
        <input value={title} onChange={event => setTitle(event.target.value)} placeholder="Note title" aria-label="Note title" required />
        <textarea value={text} onChange={event => setText(event.target.value)} placeholder="Write your note..." aria-label="Note text" required />
        <button type="submit">{editingId === null ? "Add Note" : "Update Note"}</button>
        {editingId !== null && <button type="button" onClick={cancelEdit}>Cancel</button>}
      </form>

      <h2>Saved Notes ({notes.length})</h2>
      {notes.length === 0 && <p>No notes yet. Add your first note above.</p>}
      {notes.map(note => (
        <article className="note" key={note.id}>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
          <div className="note-actions">
            <button onClick={() => editNote(note)}>Edit</button>
            <button className="delete" onClick={() => deleteNote(note.id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<NotesApp />);