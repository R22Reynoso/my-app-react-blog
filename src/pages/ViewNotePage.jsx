import { useParams, Link } from 'react-router-dom'

export default function ViewNotePage({ notes }) {
  const { id } = useParams()
  const note = notes.find(n => String(n.id) === String(id))

  if (!note) {
    return (
      <div className="card">
        <p>No encontramos la nota.</p>
        <Link className="btn" to="/">Volver</Link>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>{note.title || 'Sin título'}</h2>
      <p className="note-content">{note.content}</p>
      <small className="muted">Actualizada: {new Date(note.updatedAt).toLocaleString()}</small>
      <div style={{ marginTop: 10, display:'flex', gap:8 }}>
        <Link className="btn" to={`/notes/${note.id}/edit`}>Editar</Link>
        <Link className="btn" to="/">Volver</Link>
      </div>
    </div>
  )
}
