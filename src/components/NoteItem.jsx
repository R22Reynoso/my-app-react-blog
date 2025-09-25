export default function NoteItem({ note, onDelete, onOpen, onEdit }) {
  const date = new Date(note.updatedAt).toLocaleString()

  return (
    <div className="card">
      <div className="note-header">
        <h3 className="note-title" style={{ cursor:'pointer' }} onClick={() => onOpen(note.id)}>
          {note.title || 'Sin título'}
        </h3>
        <div className="actions">
          <button className="btn" onClick={() => onEdit(note.id)}>Editar</button>
          <button className="btn danger" onClick={() => onDelete(note.id)}>Borrar</button>
        </div>
      </div>
      <p className="note-content">{note.content}</p>
      <small className="muted">Actualizada: {date}</small>
    </div>
  )
}
