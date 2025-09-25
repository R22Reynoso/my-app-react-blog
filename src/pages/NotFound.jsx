import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card">
      <h2>404</h2>
      <p>La página que buscas no existe.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </div>
  )
}
