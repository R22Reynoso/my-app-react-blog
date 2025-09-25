import NoteItem from './NoteItem'

export default function NoteList({ notes, onDelete, onOpen, onEdit }) {
  if (notes.length === 0) return <p className="muted">No hay notas todavía.</p>

  return (
    <div className="list">
      {notes.map(n => (
        <NoteItem
          key={n.id}
          note={n}
          onDelete={onDelete}
          onOpen={onOpen}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}
