import { Button } from 'react-bootstrap'
import { useApp } from '../context/AppContext.jsx'

function FavoriteButton({ filmeId }) {
  const { usuario, isFavorito, toggleFavorito } = useApp()
  const favoritado = isFavorito(filmeId)

  if (!usuario) {
    return (
      <Button variant="outline-secondary" disabled>
        Faça login para favoritar
      </Button>
    )
  }

  return (
    <Button
      className={favoritado ? '' : 'cv-btn-red'}
      variant={favoritado ? 'outline-light' : undefined}
      onClick={() => toggleFavorito(filmeId)}
    >
      {favoritado ? '★ Remover dos Favoritos' : '☆ Favoritar'}
    </Button>
  )
}

export default FavoriteButton
