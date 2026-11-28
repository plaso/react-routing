import { Link } from "react-router"

function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <p>Esta página no existe</p>
      <Link to="/">Volver a inicio</Link>
    </div>
  )
}

export default NotFound