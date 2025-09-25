import { useMemo, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import useLocalStorage from './hooks/useLocalStorage'
import NotesPage from './pages/NotesPage'
import NewNotePage from './pages/NewNotePage'
import EditNotePage from './pages/EditNotePage'
import ViewNotePage from './pages/ViewNotePage'
import NotFound from './pages/NotFound'

export default function App() {
  // Estado global (persistente)
  const [notes, setNotes] = useLocalStorage('notes:v1', [])
  const [query, setQuery] = useState('')

  // Helpers CRUD compartidos por páginas
  const addNote = (note) => {
    const now = Date.now()
    setNotes(prev => [
      ...prev,
      { id: crypto.randomUUID?.() ?? String(now), createdAt: now, updatedAt: now, ...note }
    ])
  }
  const updateNote = (id, patch) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n))
  }
  const deleteNote = (id) => setNotes(prev => prev.filter(n => n.id !== id))

  // Filtrado para NotesPage
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const arr = q
      ? notes.filter(n =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
        )
      : notes
    return [...arr].sort((a, b) => b.updatedAt - a.updatedAt)
  }, [notes, query])

  const navigate = useNavigate()

  return (
    <div className="container">
      {/* Navbar simple */}
      <header className="header">
        <h1><Link to="/" style={{ textDecoration:'none', color:'inherit' }}>📝 Notas</Link></h1>
        <nav className="actions" style={{ gap: 8 }}>
          <Link className="btn" to="/">Inicio</Link>
          <Link className="btn primary" to="/new">Nueva nota</Link>
        </nav>
      </header>

      <Routes>
        {/* Home: lista + búsqueda */}
        <Route
          path="/"
          element={
            <NotesPage
              notes={filtered}
              query={query}
              setQuery={setQuery}
              onDelete={deleteNote}
              // navegar al detalle al hacer click
              onOpen={(id) => navigate(`/notes/${id}`)}
              onEdit={(id) => navigate(`/notes/${id}/edit`)}
            />
          }
        />
        {/* Crear */}
        <Route
          path="/new"
          element={
            <NewNotePage
              onCreate={(note) => { addNote(note); navigate('/'); }}
            />
          }
        />
        {/* Ver */}
        <Route
          path="/notes/:id"
          element={<ViewNotePage notes={notes} />}
        />
        {/* Editar */}
        <Route
          path="/notes/:id/edit"
          element={
            <EditNotePage
              notes={notes}
              onSave={(id, patch) => { updateNote(id, patch); navigate(`/notes/${id}`); }}
              onDelete={(id)=>{ deleteNote(id); navigate('/'); }}
            />
          }
        />
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
