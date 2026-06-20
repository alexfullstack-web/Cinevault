import { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { getFilmeById } from '../services/api.js'
import { useApp } from '../context/AppContext.jsx'
import MovieCard from '../components/MovieCard.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'

function FavoritesPage() {
  const { usuario, favoritos, carregandoFavoritos } = useApp()
  const [filmesFavoritos, setFilmesFavoritos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarDetalhes() {
      if (favoritos.length === 0) {
        setFilmesFavoritos([])
        setLoading(false)
        return
      }
      setLoading(true)
      try {
        const detalhes = await Promise.all(
          favoritos.map((fav) => getFilmeById(fav.filmeId))
        )
        setFilmesFavoritos(detalhes)
      } finally {
        setLoading(false)
      }
    }
    if (!carregandoFavoritos) {
      carregarDetalhes()
    }
  }, [favoritos, carregandoFavoritos])

  return (
    <Container className="py-4">
      <h1 className="h3 mb-4">Meus Favoritos</h1>

      {loading || carregandoFavoritos ? (
        <LoadingSpinner texto="Carregando seus favoritos..." />
      ) : filmesFavoritos.length === 0 ? (
        <div className="cv-empty">
          {usuario
            ? 'Você ainda não favoritou nenhum filme. Explore o catálogo e favorite seus filmes preferidos!'
            : 'Faça login para ver seus favoritos.'}
        </div>
      ) : (
        <Row className="g-4">
          {filmesFavoritos.map((filme) => (
            <Col key={filme.id} xs={12} sm={6} md={4} lg={3}>
              <MovieCard filme={filme} />
              <div className="mt-2 d-grid">
                <FavoriteButton filmeId={filme.id} />
              </div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default FavoritesPage
