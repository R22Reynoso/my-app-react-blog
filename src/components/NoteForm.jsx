import { useState } from 'react'

export default function NoteForm({ onSubmit, initial = { title: '', content: '' }, submitLabel = 'Guardar' }) {
  const [title, setTitle] = useState(initial.title)
  const [content, setContent] = useState(initial.content)

  const handleSubmit = (e) => {
    e.preventDefault()
    const t = title.trim()
    const c = content.trim()
    if (!t && !c) return
    onSubmit({ title: t, content: c })
    setTitle('')
    setContent('')
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Título (opcional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="textarea"
        placeholder="Escribe tu nota…"
        rows={5}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button className="btn primary" type="submit">{submitLabel}</button>
    </form>
  )
}
