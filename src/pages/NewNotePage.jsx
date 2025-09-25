import NoteForm from '../components/NoteForm'

export default function NewNotePage({ onCreate }) {
  return (
    <div className="col">
      <h2>Nueva nota</h2>
      <NoteForm onSubmit={onCreate} />
    </div>
  )
}
