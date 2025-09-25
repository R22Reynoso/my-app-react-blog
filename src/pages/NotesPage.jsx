import NoteList from '../components/NoteList'

export default function NotesPage({ notes, query, setQuery, onDelete, onOpen, onEdit }) {
  return (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <input
          className="search"
          placeholder="Buscar por título o contenido…"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />
      </div>

      <NoteList
        notes={notes}
        onDelete={onDelete}
        onOpen={onOpen}
        onEdit={onEdit}
      />
    </>
  )
}
