import { Spinner } from 'react-bootstrap'

function LoadingSpinner({ texto = 'Carregando...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <Spinner animation="border" variant="danger" role="status" />
      <span className="mt-2 text-muted">{texto}</span>
    </div>
  )
}

export default LoadingSpinner
