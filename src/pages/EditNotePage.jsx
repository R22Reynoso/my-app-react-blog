import { useParams, Link } from 'react-router-dom'
import NoteForm from '../components/NoteForm'

export default function EditNotePage({ notes, onSave, onDelete }) {
  const { id } = useParams()
  const note = notes.find(n => String(n.id) === String(id))

  if (!note) {
    return (
      <div className="card">
        <p>No encontramos la nota para editar.</p>
        <Link className="btn" to="/">Volver</Link>
      </div>
    )
  }

  return (
    <>
      <h2>Editar nota</h2>
      <NoteForm
        initial={{ title: note.title, content: note.content }}
        submitLabel="Actualizar"
        onSubmit={(data) => onSave(note.id, data)}
      />
      <button className="btn danger" onClick={() => onDelete(note.id)}>
        Borrar nota
      </button>
    </>
  )
}
