import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Row, Col, Badge } from 'react-bootstrap'
import { getFilmeById } from '../services/api.js'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'

function MovieDetailPage() {
  const { id } = useParams()
  const [filme, setFilme] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregar() {
      setLoading(true)
      setErro('')
      try {
        const dados = await getFilmeById(id)
        setFilme(dados)
      } catch (err) {
        setErro('Filme não encontrado ou JSON Server indisponível.')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [id])

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner texto="Carregando detalhes do filme..." />
      </Container>
    )
  }

  if (erro || !filme) {
    return (
      <Container className="py-5">
        <div className="cv-empty">
          {erro || 'Filme não encontrado.'}
          <div className="mt-3">
            <Link to="/filmes" className="text-danger">
              Voltar ao catálogo
            </Link>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <Row className="g-4">
        <Col md={4}>
          <img src={filme.capa} alt={filme.titulo} className="img-fluid rounded" />
        </Col>
        <Col md={8}>
          <h1 className="h2">{filme.titulo}</h1>
          <div className="mb-3">
            <Badge className="cv-badge-nota me-2">★ {filme.nota.toFixed(1)}</Badge>
            <span className="text-muted">
              {filme.genero} • {filme.ano} • {filme.duracao} min
            </span>
          </div>
          <p className="text-light">{filme.sinopse}</p>
          <FavoriteButton filmeId={filme.id} />
        </Col>
      </Row>
    </Container>
  )
}

export default MovieDetailPage
